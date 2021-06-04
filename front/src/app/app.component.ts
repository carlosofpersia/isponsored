import { Component } from '@angular/core';
import { Platform, NavController } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { Environment } from '@ionic-native/google-maps/ngx';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html'
})
export class AppComponent {

  private flag = false;

  public appPages = [
    {
      title: 'Home',
      url: '/home',
      icon: 'home'
    },
    {
      title: 'Carteira',
      url: '/carteira',
      icon: 'wallet'
    },
    {
      title: 'FX - Conveniências',
      url: 'loja/barcode',
      icon: 'barcode-outline'
    },
    {
      title: 'Lojas / Ofertas',
      url: '/vitrine-loja/empresa/all',
      icon: 'gift'
    },
    {
      title: 'Carrinho / Pedidos',
      url: '/campanhas-tabs',
      icon: 'cart'
    },
    {
      title: 'Picos',
      url: '/picos',
      icon: 'pin'
    },
    {
      title: 'Perfil',
      url: '/usuario-others',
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
    private statusBar: StatusBar,
    private navController: NavController
  ) {
    this.initializeApp();

    /* localStorage
     * Implementar para sessao local. Colocar para inicar no login.
     * com localStorage
     *
    if ( this.flag !== true) {
      if ( localStorage.getItem('intro') === 'sim' ) {
        if ( localStorage.getItem('user_logado') !== null ) {
          this.navController.navigateForward('home');
          console.log('AppComponent::constructor -> usuario_logado');
        } else {
          this.navController.navigateForward('login');
        }
      }
    }
    */

  }

  initializeApp() {
    this.platform.ready().then(() => {

      Environment.setEnv({

        "API_KEY_FOR_ANDROID": "AIzaSyCNagjEcJmmHrbOw2c2A9POW6PK7ssC7zM",

        // Api key for your server
        // (Make sure the api key should have Website restrictions for your website domain only)
        'API_KEY_FOR_BROWSER_RELEASE': 'AIzaSyBV4FTdZCAUe9Q6qwZNidn_Z4hWEbO0uF4',

        // Api key for local development
        // (Make sure the api key should have Website restrictions for 'http://localhost' only)
        'API_KEY_FOR_BROWSER_DEBUG': 'AIzaSyBV4FTdZCAUe9Q6qwZNidn_Z4hWEbO0uF4'
      });
      this.statusBar.styleDefault();
      this.splashScreen.hide();
    });
  }
}
