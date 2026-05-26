import { Component } from '@angular/core';
import { Platform, NavController } from '@ionic/angular';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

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
    private navController: NavController
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(async () => {
      if (this.platform.is('capacitor')) {
        await StatusBar.setStyle({ style: Style.Default });
        await SplashScreen.hide();
      }
    });
  }
}
