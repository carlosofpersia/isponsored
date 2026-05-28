import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';
import { environment } from '../../environments/environment';

declare const google: any;

export interface GoogleLoginResult {
  email: string;
  userId: string;
  displayName?: string;
  givenName?: string;
  familyName?: string;
  imageUrl?: string;
  idToken?: string;
  accessToken?: string;
  serverAuthCode?: string;
}

@Injectable({
  providedIn: 'root'
})
export class GoogleAuthService {

  private initialized = false;
  private gsiReady?: Promise<void>;

  async login(): Promise<GoogleLoginResult> {
    if (Capacitor.getPlatform() === 'web') {
      return this.loginWeb();
    }

    await this.ensureNativeInitialized();
    const user = await GoogleAuth.signIn();
    return this.toLoginResult(user);
  }

  async logout(): Promise<void> {
    if (Capacitor.getPlatform() === 'web') {
      return;
    }

    try {
      await this.ensureNativeInitialized();
      await GoogleAuth.signOut();
    } catch (err) {
      console.warn('GoogleAuthService.logout:', err);
    }
  }

  private async ensureNativeInitialized(): Promise<void> {
    if (this.initialized) {
      return;
    }

    await GoogleAuth.initialize({
      clientId: environment.googleWebClientId,
      scopes: ['profile', 'email'],
      grantOfflineAccess: true
    });

    this.initialized = true;
  }

  private async loginWeb(): Promise<GoogleLoginResult> {
    await this.ensureGsiReady();

    return new Promise((resolve, reject) => {
      try {
        const client = google.accounts.oauth2.initTokenClient({
          client_id: environment.googleWebClientId,
          scope: 'openid email profile',
          callback: async (tokenResponse: any) => {
            if (tokenResponse?.error) {
              reject(new Error(tokenResponse.error));
              return;
            }

            try {
              const profile = await this.fetchGoogleProfile(tokenResponse.access_token);
              resolve(this.toLoginResult({
                email: profile.email,
                id: profile.sub,
                name: profile.name,
                givenName: profile.given_name,
                familyName: profile.family_name,
                imageUrl: profile.picture,
                authentication: {
                  accessToken: tokenResponse.access_token,
                  idToken: tokenResponse.access_token
                }
              }));
            } catch (err) {
              reject(err);
            }
          }
        });

        client.requestAccessToken({ prompt: 'select_account' });
      } catch (err) {
        reject(err);
      }
    });
  }

  private async fetchGoogleProfile(accessToken: string): Promise<any> {
    const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    if (!response.ok) {
      throw new Error('Não foi possível obter o perfil do Google.');
    }

    return response.json();
  }

  private ensureGsiReady(): Promise<void> {
    if (!this.gsiReady) {
      this.gsiReady = new Promise((resolve, reject) => {
        if (typeof google !== 'undefined' && google?.accounts?.oauth2) {
          resolve();
          return;
        }

        const existing = document.getElementById('google-gsi-client') as HTMLScriptElement | null;
        if (existing) {
          existing.addEventListener('load', () => resolve());
          existing.addEventListener('error', () => reject(new Error('Falha ao carregar Google Identity Services.')));
          return;
        }

        const script = document.createElement('script');
        script.id = 'google-gsi-client';
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Falha ao carregar Google Identity Services.'));
        document.head.appendChild(script);
      });
    }

    return this.gsiReady;
  }

  private toLoginResult(user: any): GoogleLoginResult {
    const userId = user?.id || user?.userId || user?.sub || '';

    if (!user?.email || !userId) {
      throw new Error('Resposta do Google incompleta (email ou userId ausente).');
    }

    return {
      email: user.email,
      userId,
      displayName: user.name || user.displayName,
      givenName: user.givenName || user.given_name,
      familyName: user.familyName || user.family_name,
      imageUrl: user.imageUrl || user.picture,
      idToken: user.authentication?.idToken || user.idToken,
      accessToken: user.authentication?.accessToken || user.accessToken,
      serverAuthCode: user.serverAuthCode || user.authentication?.serverAuthCode
    };
  }
}
