import { Component } from '@angular/core';
import { Platform } from '@ionic/angular';
import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';
import { CapacitorGoogleMaps } from '@capacitor-community/capacitor-googlemaps-native';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html'
})
export class AppComponent {

  public appPages = [
    { title: 'Home', url: '/home', icon: 'home' },
    { title: 'Carteira', url: '/carteira', icon: 'wallet' },
    { title: 'FX - Conveniências', url: 'loja/barcode', icon: 'barcode-outline' },
    { title: 'Lojas / Ofertas', url: '/vitrine-loja/empresa/all', icon: 'gift' },
    { title: 'Carrinho / Pedidos', url: '/campanhas-tabs', icon: 'cart' },
    { title: 'Picos', url: '/picos', icon: 'pin' },
    { title: 'Perfil', url: '/usuario-others', icon: 'person' },
    { title: 'Empresas', url: '/empresas-listar', icon: 'trending-up' },
    { title: 'Contato', url: '/contato', icon: 'people' },
    { title: 'Sair', url: '/logout', icon: 'log-out' }
  ];

  constructor(private platform: Platform) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(async () => {
      if (Capacitor.isNativePlatform()) {
        try {
          await CapacitorGoogleMaps.initialize({ key: environment.mapsKey });
        } catch (err) {
          console.warn('CapacitorGoogleMaps.initialize:', err);
        }
        await StatusBar.setStyle({ style: Style.Default });
        await SplashScreen.hide();
      }
    });
  }
}
