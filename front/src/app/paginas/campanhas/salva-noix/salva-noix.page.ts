import { Component, OnInit } from '@angular/core';
import { ModalController, NavController } from '@ionic/angular';
import { PagSeguroService } from '../../../provider/pag-seguro.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { UtilsService } from '../../../provider/utils.service';
import { CampanhasService } from '../campanhas.service';
import { ModalTransfereFundosPage } from '../modal-transfere-fundos/modal-transfere-fundos.page';

import { OverlayEventDetail } from '@ionic/core';
import { ModalPatrocinadoresPage } from '../modal-patrocinadores/modal-patrocinadores.page';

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

  public pedido: any;

  public listProdutos: any;
  public produtosLength: number;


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

      this.pedido = {
        cdPedido: '000095',
        cdEmpresa: 2
      };
    }
  }

  public onViewPerfil() {
    console.log('onViewPerfil');
  }

  public onTransfereFundos() {
    this.presentModalTransfereFundos();
  }

  async presentModalTransfereFundos() {
    const valores = 0;
    const transfereFundos = this.transfereFundos;
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalTransfereFundosPage,
      componentProps: {
        transfereFundos
      }
    });
    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      if (detail !== null) {
        console.log('The result:', detail);
      }
    });
    return await modal.present();
  }



  public onListProdutos(pedido) {
    this.campanhasService.urlService.exibirLoading('Buscando Pedidos...');
    const cdPedido = pedido.cdPedido;
    const cdEmpresa = pedido.cdEmpresa;
    const url: string = this.campanhasService.urlService.getUrl() +
    'pedidos/list-produtos.php?cdEmpresa=' +
    cdEmpresa + '&cdPedido=' + cdPedido;

    this.campanhasService.http.get(url).subscribe((listDados: any) => {

          this.campanhasService.urlService.fecharLoding();
          this.listProdutos = listDados;
          this.produtosLength = listDados.length;
          if (listDados.length > 0) {
            this.presentModalProdutos(listDados);
          } else {
            return this.campanhasService.urlService.presentAlert('Atenção!',
            'Não existe produto relacionado ao pedido ' + cdPedido.padStart(6, 0) + '!');
          }
        });
  }

  async presentModalProdutos(listProdutos) {
    const listPatrocinadores = listProdutos;
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalPatrocinadoresPage,
      componentProps: {
        listPatrocinadores
      }
    });
    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      if (detail !== null) {
        console.log('The result:', detail);
      }
    });
    return await modal.present();
  }


}
