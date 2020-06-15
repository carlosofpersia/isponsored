import { Component } from '@angular/core';
import { Platform, NavController } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';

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
      title: 'Comprar nas Lojas',
      url: '/vitrine-loja',
      icon: 'wallet-outline'
    },
    {
      title: 'Ver carrinho compras',
      url: '/carrinho-compras',
      icon: 'cart'
    },
    {
      title: 'Criar nova campanha',
      url: '/vitrine-campanhas',
      icon: 'wallet-outline'
    },
    {
      title: 'Me Salva - Salva Nóix',
      url: '/campanhas-tabs',
      icon: 'gift'
    },
    {
      title: 'Perfil',
      url: '/usuario-tabs',
      icon: 'person'
    },
    {
      title: 'Picos',
      url: '/lugares',
      icon: 'pin'
    },
    {
      title: 'Empresas',
      url: '/empresas-listar',
      icon: 'trending-up'
    },
    {
      title: 'Contatos',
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
      this.statusBar.styleDefault();
      this.splashScreen.hide();
    });
  }
}
