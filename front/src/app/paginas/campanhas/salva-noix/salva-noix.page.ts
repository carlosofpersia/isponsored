import { Component, OnInit } from '@angular/core';
import { PagSeguroService } from '../../../provider/pag-seguro.service';
import { ModalController, NavController } from '@ionic/angular';
import { CampanhasService } from '../campanhas.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { UtilsService } from '../../../provider/utils.service';

@Component({
  selector: 'app-salva-noix',
  templateUrl: './salva-noix.page.html',
  styleUrls: ['./salva-noix.page.scss'],
})
export class SalvaNoixPage implements OnInit {

  public transfereFundos: {
    vlCaixa:any,
    vlPatrocinar:any,
    vlSaldoLiquido:any
  }


  constructor(
    private navController: NavController,
    private campanhasService: CampanhasService,
    private modalController: ModalController,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService
  ) {

    console.log('SalvaNoixPage.constructor.andamento.pedido.galera' + this.pagSeguroService.vlSaldoLiquido);
    this.transfereFundos = {
      vlCaixa: '0,00',
      vlPatrocinar: '0,00',
      vlSaldoLiquido: UtilsService.getEnToBr(this.pagSeguroService.vlSaldoLiquido)
    }
  }

  ngOnInit() {
    if (this.passIdService.isLogin() == false) {
      this.navController.navigateRoot('login');
    } else {

    }
  }

}
