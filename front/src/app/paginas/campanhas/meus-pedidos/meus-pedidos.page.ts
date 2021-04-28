import { Component, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { map } from 'rxjs/operators';

import { ModalController, NavParams, NavController } from '@ionic/angular';
import { ModalProdutosPage } from '../modal-produtos/modal-produtos.page';
import { OverlayEventDetail } from '@ionic/core';
import { PassIdService } from '../../../provider/pass-id.service';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { CampanhasService } from '../campanhas.service';
import { PagSeguroService } from 'src/app/provider/pag-seguro.service';
import { UtilsService } from 'src/app/provider/utils.service';
import { ModalAndamentoFretePage } from '../modal-andamento-frete/modal-andamento-frete.page';
import { GoogleMapsService } from 'src/app/provider/google.maps.service';
import { ModalGoogleMapsPage } from '../modal-googlemaps/modal-google-maps.page';
import { ModalManterPicoPage } from '../modal-manter-pico/modal-manter-pico.page';

@Component({
  selector: 'app-meus-pedidos',
  templateUrl: './meus-pedidos.page.html',
  styleUrls: ['./meus-pedidos.page.scss'],
})
export class MeusPedidosPage implements OnInit {

  listPedidos: any[];
  pedidosLength: number;
  listProdutos: any[];
  produtosLength: number;

  public cdTipoProdutoPico: number = 2;

  public urlImg = this.campanhasService.urlService.url;
  public imgSemFoto: string = '../../assets/icon/ionic.png';

  transfereFundos: {
    vlCaixa: any,
    vlPatrocinar: any,
    vlSaldoLiquido: any
  };

  constructor(
    private navController: NavController,
    private campanhasService: CampanhasService,
    private modalController: ModalController,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService
  ) {
    console.log('MeusPedidosPage.constructor.andamento.pedido' + this.pagSeguroService.vlSaldoLiquido);
    this.transfereFundos = {
      vlCaixa: '0,00',
      vlPatrocinar: '0,00',
      vlSaldoLiquido: UtilsService.getEnToBr(this.pagSeguroService.vlSaldoLiquido)
    };
    console.log(this.campanhasService.params);
    this.listPedidos = [];
  }

  ngOnInit() {
    console.log('ngOnInit');
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {
      let promise = this.getPedidos();
    }
  }

  async getPedidos() {
    let promise = await new Promise((resolve, reject) => {
      this.campanhasService.urlService.exibirLoading('Buscando Pedidos...');
      const cdUsuario = this.passIdService.getPassId().cdUsuario;
      const url: string = this.campanhasService.urlService.getUrl() + 'api-pedidos/meus-pedidos/cd-usuario/' + cdUsuario;
      console.info(url);
      this.campanhasService.http.get(url).subscribe((data: any) => {
        console.log(data);
        if (data.success == true) {
          this.listPedidos = data.data;
          resolve(this.listPedidos);
        } else {
          
          this.campanhasService.urlService.presentAlert('Atenção!', data.message);
          reject(data);
        }
        this.campanhasService.urlService.fecharLoding();
      }, (error: any) => {
        this.campanhasService.urlService.fecharLoding();
        this.campanhasService.urlService.presentAlert('Error!', error.message);
        console.error(error);
        reject(error);
      }, () => {
        console.info('fim!');
      });
    });
    return promise;
  }


  async onDelete(index: number, cdPedido: any) {
    console.log('onDelete: ' + cdPedido);

    const alertResult = await this.campanhasService.urlService.presentAlertConfirm('Deseja realmente remover o pedido?');
    alertResult.present();
    alertResult.onDidDismiss().then((data: any) => {

      if (data.data === true) {
        this.campanhasService.urlService.exibirLoading('Removendo Pedido...');
        const url: string = this.campanhasService.urlService.getUrl() + 'api-pedidos/delete/cd-pedido/' + cdPedido;
        this.campanhasService.http.delete(url).subscribe((result: any) => {
          console.log(result);
          this.campanhasService.urlService.fecharLoding();

          if (result.success == true) {
            this.campanhasService.urlService.presentAlert('Sucesso!', result.message);
            this.campanhasService.isReturnSuccess = false;

            this.listPedidos.splice(index, 1);
          } else {
            this.campanhasService.urlService.presentAlert('Atenção!', result.message);
          }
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
        console.error('error!');
        console.error(error);
        this.campanhasService.urlService.presentAlert('Error!', error.message);
        this.campanhasService.urlService.fecharLoding();
      });

  }


  public onLancarPedido() {
    return this.navController.navigateRoot('vitrine-loja/empresa/all');
  }


  public onListProdutos(cdPedido: any, produtos: any) {
    console.log('onListProdutos: ' + cdPedido);
    console.log(produtos);

    if (produtos != undefined && produtos.length > 0) {
      this.presentModalProdutos(produtos);
    } else {
      return this.campanhasService.urlService.presentAlert('Atenção!', 'Não existe produto relacionado ao pedido ' + cdPedido.padStart(6, 0) + "!");
    }
  }


  async presentModalProdutos(listProdutos: any) {
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalProdutosPage,
      componentProps: {
        'listProdutos': listProdutos
      }
    });
    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      if (detail !== null) {
        console.log('The result:', detail.data);
      }
    });
    return await modal.present();
  }


  public onListAndamentoFrete(cdPedido: any, listAndamentoFrete: any) {
    if (listAndamentoFrete != undefined && listAndamentoFrete.length > 0) {
      this.presentModalAndamentoFrete(listAndamentoFrete);
    } else {
      return this.campanhasService.urlService.presentAlert('Atenção!'
        , 'Não existe andamento do frete relativo ao seu pedido: ' + cdPedido.padStart(6, 0) + '!');
    }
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

  public onManterEmpresa(empresa: any) {
    if( empresa.isAtivo == true ) {
      this.navController.navigateRoot('vitrine-loja/empresa/' + empresa.cdEmpresa);
    } else {
      return this.campanhasService.urlService.presentAlert('Atenção!', 'No menu Empresa, forneça as informações de sua nova empresa  e ative-a');
    }
  }

  public onManterPico(index: number, indexPico: number, cdPedido: any, pico: any) {
    console.log('MeusPedidosPage.onManterPico');

    if (pico != undefined && pico.cdPico > 0) {
      pico.cdPedido = cdPedido;
      this.presentModalManterPico(index, indexPico, pico);
    } else {
      return this.campanhasService.urlService.presentAlert('Atenção!'
        , 'Não existe Pico para seu pedido: ' + cdPedido.padStart(6, 0) + '!');
    }
  }

  async presentModalManterPico(index: number, indexPico: number, objPico: any) {
    console.log('MeusPedidosPage.presentModalManterPico');
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalManterPicoPage,
      componentProps: {
        objPico: objPico
      }
    });
    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      if (detail !== null) {
        console.log('The result:', detail.data);
        this.listPedidos[index].picos[indexPico] = detail.data;
      }
    });
    return await modal.present();
  }

}
