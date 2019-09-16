import { Component } from '@angular/core';

import { Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html'
})
export class AppComponent {
  public appPages = [
    {
      title: 'Home',
      url: '/home',
      icon: 'home'
    },
    {
      title: 'Carteira',
      url: '/carteira',
      icon: 'cash'
    },
    {
      title: 'Vitrine',
      url: '/vitrine-loja',
      icon: 'appstore'
    },
    {
      title: 'Salva Nóix',
      url: '/vitrine-sponsored',
      icon: 'contacts'
    },
    {
      title: 'Me Salva',
      url: '/vitrine-sponsorme',
      icon: 'contact'
    },
    {
      title: 'Minhas Compras',
      url: '/vitrine-sponsorme',
      icon: 'contact'
    },
    {
      title: 'Picos',
      url: '/lugares',
      icon: 'pin'
    },
    {
      title: 'Perfil',
      url: '/usuario-tabs',
      icon: 'person'
    },
    {
      title: 'Empresas',
      url: '/empresas-listar',
      icon: 'trending-up'
    },
    {
      title: 'Contato',
      url: '/contato',
      icon: 'people'
    },
    {
      title: 'Sair',
      url: '/logout',
      icon: 'log-out'
    }
  ];

  constructor(
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splashScreen.hide();
    });
  }
}
