import { Component, OnInit, Input } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';
import { PedidosService } from '../pedidos.service';
import { CarteiraService } from '../../carteira/carteira.service';
import { UtilsService } from '../../../provider/utils.service';

@Component({
  selector: 'modal-add-fundos-page',
  templateUrl: './modal-add-fundos.page.html',
  styleUrls: ['./modal-add-fundos.page.scss'],
})
export class ModalAddFundosPage implements OnInit {

  // Data passed in by componentProps -> parametros
  @Input() addFundos: any;

  constructor(
    private navParams: NavParams,
    private modalCtrl: ModalController,
    private pedidosService: PedidosService,
    private carteiraService: CarteiraService
  ) {
    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('fundos'));
  }

  ngOnInit() { }

  public onAddRemoverFundos(isAddFundos) {
    console.log('onAddRemoverFundos');
    console.log(this.addFundos.vlPatrocinar);
    this.addFundos.vlPatrocinar = this.carteiraService.onAddRemoverFundos(isAddFundos, this.addFundos.vlPatrocinar);
  }

  async onSalvarFundos() {

    let alertResult = await this.pedidosService.urlService.presentAlertConfirm('Tem certeza que deseja transferir o valor?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {
      if (data.data === true) {

        this.carteiraService.pagSeguroVlTotalAux = 0;
        this.addFundos.vlPatrocinar = UtilsService.getEnToBr(0);

        this.pedidosService.urlService.presentAlert('Sucesso!', 'Patrocinado com sucesso.');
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
    this.addFundos.vlPatrocinar = UtilsService.getEnToBr(0);

    this.modalCtrl.dismiss();
  }
}