import { Component, OnInit, Input } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';

import { CarteiraService } from '../../carteira/carteira.service';
import { UtilsService } from '../../../provider/utils.service';
import { CampanhasService } from '../campanhas.service';

@Component({
  selector: 'modal-transfere-fundos-page',
  templateUrl: './modal-transfere-fundos.page.html',
  styleUrls: ['./modal-transfere-fundos.page.scss'],
})
export class ModalTransfereFundosPage implements OnInit {

  // Data passed in by componentProps -> parametros
  @Input() transfereFundos: any;

  constructor(
    private navParams: NavParams,
    private modalCtrl: ModalController,
    private campanhasService: CampanhasService,
    private carteiraService: CarteiraService
  ) {
    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('transfereFundos'));
  }

  ngOnInit() { }

  public onAddRemoverFundos(isTransfereFundos) {
    console.log('onAddRemoverFundos');
    console.log(this.transfereFundos.vlPatrocinar);
    this.transfereFundos.vlPatrocinar = this.carteiraService.onAddRemoverFundos(isTransfereFundos, this.transfereFundos.vlPatrocinar);
  }

  async onSalvarFundos() {

    let alertResult = await this.campanhasService.urlService.presentAlertConfirm('Tem certeza que deseja transferir o valor?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {
      if (data.data === true) {

        this.carteiraService.pagSeguroVlTotalAux = 0;
        this.transfereFundos.vlPatrocinar = UtilsService.getEnToBr(0);

        this.campanhasService.urlService.presentAlert('Sucesso!', 'Patrocinado com sucesso.');
        this.modalCtrl.dismiss();
      }
    });

    /*
      console.log('onSalvarFundos');
      return await new Promise((resolve, reject) => {
      resolve(true);
      }).then((obj) => {
      console.log(obj);
      });
    */
  }

  public closeModal() {
    console.log('closeModal');

    this.carteiraService.pagSeguroVlTotalAux = 0;
    this.transfereFundos.vlPatrocinar = UtilsService.getEnToBr(0);

    this.modalCtrl.dismiss();
  }
}