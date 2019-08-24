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
      url: '/pedidos-cadastrar',
      icon: 'cash'
    },
    {
      title: 'Vitrine',
      url: '/pedidos-cadastrar',
      icon: 'appstore'
    },
    {
      title: 'Salva Nóix',
      url: '/pedidos-listar',
      icon: 'contacts'
    },
    {
      title: 'Me Salva',
      url: '/empresas-listar',
      icon: 'contact'
    },
    {
      title: 'Picos',
      url: '/empresas-listar',
      icon: 'pin'
    },
    {
      title: 'Perfil',
      url: '/empresas-listar',
      icon: 'person'
    },
    {
      title: 'Empresas',
      url: '/empresas-listar',
      icon: 'trending-up'
    },
    {
      title: 'Contato',
      url: '/empresas-listar',
      icon: 'people'
    },
    /*
    {
      title: 'Vendedores',
      url: '/empresa-tabs/vendedores',
      icon: 'paper-plane'
    },
    {
      title: 'Clientes',
      url: '/empresa-tabs/clientes',
      icon: 'person'
    },
    {
      title: 'Perfil',
      url: '/usuario-cadastrar',
      icon: 'contact'
    },
    */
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
