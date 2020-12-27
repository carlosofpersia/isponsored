import { Component, OnInit } from '@angular/core';
import { NavController, ModalController } from '@ionic/angular';

import { ModalTransfereFundosPage } from '../modal-transfere-fundos/modal-transfere-fundos.page';
import { ModalPatrocinadoresPage } from '../modal-patrocinadores/modal-patrocinadores.page';
import { ModalAndamentoFretePage } from '../modal-andamento-frete/modal-andamento-frete.page';

import { CampanhasService } from '../campanhas.service';
import { PassIdService } from '../../../provider/pass-id.service';

import { OverlayEventDetail } from '@ionic/core';
import { map } from 'rxjs/operators';
import { PagSeguroService } from '../../../provider/pag-seguro.service';
import { UtilsService } from '../../../provider/utils.service';
import { UrlService } from 'src/app/provider/url.service';
import { ConditionalExpr } from '@angular/compiler';

@Component({
  selector: 'app-me-salva',
  templateUrl: './me-salva.page.html',
  styleUrls: ['./me-salva.page.scss'],
})
export class MeSalvaPage implements OnInit {

  pedido: any = {};
  listPedidos: any[];
  pedidosLength: number;
  listProdutos: any[];
  produtosLength: number;
  listPatrocinadores: any[];
  patrocinadoresLength: number;

  public urlImg = this.urlService.url;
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
    private pagSeguroService: PagSeguroService,
    private urlService: UrlService
  ) {

    console.log('MeSalvaPage.constructor.andamento.pedido');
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

    /*
    if (this.campanhasService.isReturnSuccess) {
      const params: any[] = this.setParams(this.campanhasService.params.listPedidos);
      this.listPedidos = params;
      this.pedidosLength = params.length;
    } else {
      */

    this.campanhasService.urlService.exibirLoading('Buscando Pedidos...');
    const cdUsuario = this.passIdService.getPassId().cdUsuario;
    const url: string = this.campanhasService.urlService.getUrl() + 'api-pedidos/me-salva/cd-usuario/' + cdUsuario;
    console.info(url);
    this.campanhasService.http.get(url).subscribe((data: any) => {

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
    // }
  }

  public onListPatrocinadores(cdPedido: any, listPatrocinadores: any) {

    if (listPatrocinadores != undefined && listPatrocinadores.length > 0) {
      this.presentModalPatrocinadores(listPatrocinadores);
    } else {
      return this.campanhasService.urlService.presentAlert('Atenção!',
        'Não existe nenhum valor relacionado ao pedido: ' + cdPedido.padStart(6, 0) + '!');
    }
  }

  public onListAndamentoFrete(cdPedido: any, listAndamentoFrete: any) {
    if (listAndamentoFrete != undefined && listAndamentoFrete.length > 0) {
      this.presentModalAndamentoFrete(listAndamentoFrete);
    } else {
      return this.campanhasService.urlService.presentAlert('Atenção!'
        , 'Não existe andamento do frete relativo ao seu pedido: ' + cdPedido.padStart(6, 0) + '!');
    }
  }

  async onDelete(cdPedido: any) {
    console.log('onDelete: ' + cdPedido);

    const alertResult = await this.campanhasService.urlService.presentAlertConfirm('Deseja realmente remover o pedido?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {

      if (data.data === true) {
        this.campanhasService.urlService.exibirLoading('Removendo Pedido...');
        const url: string = this.campanhasService.urlService.getUrl() + 'api-pedidos/delete/cd-pedido/' + cdPedido;
        this.campanhasService.http.delete(url).subscribe((result: any) => {
          this.campanhasService.urlService.fecharLoding();
          return new Promise((resolve, reject) => {
            this.campanhasService.isReturnSuccess = false;
            this.getPedidos();
          }).then(() => {
            this.campanhasService.urlService.presentAlert('Sucesso!', result.message);
          });
        },
          (error) => {
            console.log('error!');
            console.log(error);
            this.campanhasService.urlService.presentAlert('Error!', error.message);
          });
      }
    });
  }

  async onRecebido(index: number, cdPedido: number) {
    console.log('onRecebido - ' + index + ' - cdPedido:' + cdPedido);
    const isRecebido = !(this.listPedidos[index].pedidos.isRecebido);
    const cdUsuario = this.passIdService.getPassId().cdUsuario;
    const url: string = this.campanhasService.urlService.getUrl() + 'api-pedidos/receber-pedido/cd-pedido/' + cdPedido;

    this.campanhasService.urlService.exibirLoading('Recebendo Pedido...');

    let data: any = {};
    data.txJustificativa = null;
    data.cdPedido = cdPedido;
    data.cdUsuario = isRecebido ? cdUsuario : null;
    this.campanhasService.http.put(url, data).subscribe((result: any) => {
      console.log(result);
      if (result.success == true) {
        this.listPedidos[index].pedidos.isRecebido = isRecebido;
        if (result.data.cdUsuario) {
          this.campanhasService.urlService.presentAlert('Sucesso!', result.message);
        }
      } else {
        this.listPedidos[index].pedidos.isRecebido = !isRecebido;
        this.campanhasService.urlService.presentAlert('Atenção!', result.message);
      }

      this.campanhasService.urlService.fecharLoding();
    },
      (error: any) => {
        this.listPedidos[index].pedidos.isRecebido = !isRecebido;
        console.log('error!');
        console.log(error);
        this.campanhasService.urlService.presentAlert('Error!', error.message);
        this.campanhasService.urlService.fecharLoding();
      });

  }

  public onGerarPedido() {
    return this.navController.navigateRoot('vitrine-loja/empresa/all');
  }

  public onTransfereFundos(index: number, cdPedido: number) {
    this.presentModalTransfereFundos(index, cdPedido);
  }

  public onViewPerfil(cdUsuario: number) {
    this.navController.navigateForward('usuario-tabs/detalhes/usuario/' + cdUsuario);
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
          this.listPedidos[index].patrocinadores.push(detail.data.data.patrocinador);
        }
      }
    });
    return await modal.present();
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

  async presentModalAndamentoFrete(listAndamentoFrete: any) {
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalAndamentoFretePage,
      componentProps: {
        listAndamentoFrete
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
