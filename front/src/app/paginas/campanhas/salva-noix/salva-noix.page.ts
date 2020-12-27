import { Component, OnInit } from '@angular/core';
import { ModalController, NavController } from '@ionic/angular';
import { PagSeguroService } from '../../../provider/pag-seguro.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { UtilsService } from '../../../provider/utils.service';
import { CampanhasService } from '../campanhas.service';
import { ModalTransfereFundosPage } from '../modal-transfere-fundos/modal-transfere-fundos.page';

import { OverlayEventDetail } from '@ionic/core';
import { ModalPatrocinadoresPage } from '../modal-patrocinadores/modal-patrocinadores.page';
import { UrlService } from 'src/app/provider/url.service';

@Component({
  selector: 'app-salva-noix',
  templateUrl: './salva-noix.page.html',
  styleUrls: ['./salva-noix.page.scss'],
})
export class SalvaNoixPage implements OnInit {

  pedido: any = {};
  listPedidos: any[];
  pedidosLength: number;
  listProdutos: any[];
  produtosLength: number;
  listPatrocinadores: any[];
  patrocinadoresLength: number;

  public urlImg = this.campanhasService.urlService.url;
  public imgSemFoto: string = '../../assets/icon/ionic.png';

  transfereFundos: {
    vlCaixa: any,
    vlPatrocinar: any,
    vlSaldoLiquido: any,
    cdPedido: number,
    cdUsuario: number
  };

  constructor(
    private navController: NavController,
    private campanhasService: CampanhasService,
    private modalController: ModalController,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService
  ) {

    console.log('SalvaNoix.constructor.andamento.pedido');
    console.log(this.pagSeguroService);
    this.transfereFundos = {
      vlCaixa: '0,00',
      vlPatrocinar: '0,00',
      vlSaldoLiquido: UtilsService.getEnToBr(this.pagSeguroService.vlSaldoLiquido),
      cdPedido: null,
      cdUsuario: null
    };
  }


  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {
      this.listPedidos = [];
      this.getPedidos();
    }
  }

  public getPedidos() {
    console.log('getPedidos');

    this.campanhasService.urlService.exibirLoading('Buscando Pedidos...');
    const cdUsuario = this.passIdService.getPassId().cdUsuario;
    const url: string = this.campanhasService.urlService.getUrl() + 'api-pedidos/salva-noix/cd-usuario/' + cdUsuario;
    console.info(url);

    let data: any = {};
    let txEndereco: any = this.passIdService.getPassId().txEndereco;
    data.cdUsuario = cdUsuario;
    data.txEnderecoLatitude = txEndereco.txLatitude;
    data.txEnderecoLongitude = txEndereco.txLongitude;

    this.campanhasService.http.post(url, data).subscribe((data: any) => {

      console.log(data);

      if (data.success == true) {

        this.listPedidos = data.data;
      } else {
        this.campanhasService.urlService.presentAlert('Error!', data.message);
      }
      this.campanhasService.urlService.fecharLoding();
    }, (error: any) => {
      this.campanhasService.urlService.fecharLoding();
      this.campanhasService.urlService.presentAlert('Error!', error.message);
      console.error(error);
    }, () => {
      console.error('fim!');
    });
  }

  public onListPatrocinadores(cdPedido: any, listPatrocinadores: any) {

    if (listPatrocinadores != undefined && listPatrocinadores.length > 0) {
      this.presentModalPatrocinadores(listPatrocinadores);
    } else {
      return this.campanhasService.urlService.presentAlert('Atenção!',
        'Não existe nenhum valor relacionado ao pedido: ' + cdPedido.padStart(6, 0) + '!');
    }
  }

  async presentModalPatrocinadores(listPatrocinadores: any) {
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

  public onTransfereFundos(index: number, cdPedido: number) {
    this.presentModalTransfereFundos(index, cdPedido);
  }

  async presentModalTransfereFundos(index: number, cdPedido: number) {
    const valores = 0;
    this.transfereFundos.cdPedido = cdPedido;
    this.transfereFundos.cdUsuario = this.passIdService.getPassId().cdUsuario;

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
        if (detail.data != undefined && detail.data != null) {
          this.listPedidos[index].pedidos.vlTotalPatrocinado = detail.data.data.pedido.vlTotalPatrocinado;
          this.listPedidos[index].pedidos.nuPercenteTotalPatrocinado = detail.data.data.pedido.nuPercenteTotalPatrocinado;
          if (this.listPedidos[index].patrocinadores == undefined) {
            this.listPedidos[index].patrocinadores = [detail.data.data.patrocinador];
          } else {
            this.listPedidos[index].patrocinadores.push(detail.data.data.patrocinador);
          }

        }
      }
    });
    return await modal.present();
  }

}
