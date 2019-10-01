import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { PassIdService } from '../../provider/pass-id.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  public usuario: {
    noNome: string,
    txSobremim: string
  }

  constructor(
    public navController: NavController,
    private passIdService: PassIdService
  ) {
    this.usuario = {
      noNome: '',
      txSobremim: ''
    };
  }

  ngOnInit() {
    if (this.passIdService.isLogin() == false) {
      this.navController.navigateRoot('login');
    } else {
      this.usuario.noNome = this.passIdService.getPassId().noNome;
      this.usuario.txSobremim = this.passIdService.getPassId().txSobremim;
    }
  }

  onAddFundos() {
    this.navController.navigateRoot('carteira');
  }

  onVitrineLoja() {
    this.navController.navigateRoot('vitrine-loja');
  }


  onCarrinhoCompras() {
    this.navController.navigateRoot('carrinho-compras');
  }

  onVitrineCampanhas() {
    this.navController.navigateRoot('vitrine-campanhas');
  }

  onSalvaNoix() {
    this.navController.navigateRoot('campanhas-tabs/salva-noix');
  }

  onMeSalva() {
    this.navController.navigateRoot('campanhas-tabs/me-salva');
  }

}
