import { Component, OnInit } from '@angular/core';
import { NavController, ModalController } from '@ionic/angular';

import { ModalTransfereFundosPage } from '../modal-transfere-fundos/modal-transfere-fundos.page';
import { ModalPatrocinadoresPage } from '../modal-patrocinadores/modal-patrocinadores.page';
import { CampanhasService } from '../campanhas.service';
import { PassIdService } from '../../../provider/pass-id.service';

import { OverlayEventDetail } from '@ionic/core';
import { map } from 'rxjs/operators';
import { PagSeguroService } from '../../../provider/pag-seguro.service';
import { UtilsService } from '../../../provider/utils.service';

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

    console.log('MeSalvaPage.constructor.andamento.pedido');
    console.log(this.pagSeguroService);
    this.transfereFundos = {
      vlCaixa: '0,00',
      vlPatrocinar: '0,00',
      vlSaldoLiquido: UtilsService.getEnToBr(this.pagSeguroService.vlSaldoLiquido)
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

      if(data.success == true) {

      } else {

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

  public onListProdutos(pedido) {
    console.log('onListProdutos');
    console.log(pedido);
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

  async onDelete(cdPedido) {
    const alertResult = await this.campanhasService.urlService.presentAlertConfirm('Deseja realmente remover o pedido?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {
      if (data.data === true) {
        this.campanhasService.urlService.exibirLoading('Removendo Pedido...');
        const url: string = this.campanhasService.urlService.getUrl() + 'pedidos/delete.php?cdPedido=' + cdPedido;
        this.campanhasService.http.delete(url).subscribe((result: any) => {
          this.campanhasService.urlService.fecharLoding();
          const success = result.json();

          return new Promise((resolve, reject) => {
            this.campanhasService.isReturnSuccess = false;
            this.getPedidos();
          }).then(() => {
            this.campanhasService.urlService.presentAlert('Sucesso!', success.message);
          });
        },
          (error) => {
            console.log('error!');
            console.log(error.json());
            const success = error.json();
            this.campanhasService.urlService.presentAlert('Error!', success.message);
          });
      }
    });
  }


  async onRecebido(pedido) {
    const alertResult = await this.campanhasService.urlService.presentAlertConfirm('Deseja receber o pedido?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {
      if (data.data === true) {
        this.campanhasService.urlService.exibirLoading('Recebendo Pedido...');
        const cdUsuario = this.passIdService.getPassId().cdUsuario;
        const url: string = this.campanhasService.urlService.getUrl() + 'pedidos/recebido.php?cdUsuario=' + cdUsuario;
        this.campanhasService.http.put(url, JSON.stringify({ cdPedido: pedido.cdPedido, isRecebido: pedido.isRecebido }))
          .subscribe((result: any) => {
            this.campanhasService.urlService.fecharLoding();
            const success = result.json();
            this.campanhasService.isReturnSuccess = false;
            this.getPedidos();
            this.campanhasService.urlService.presentAlert('Sucesso!', success.message);
          },
            (error) => {
              console.log('error!');
              console.log(error.json());
              const success = error.json();
              this.campanhasService.urlService.presentAlert('Error!', success.message);
            });
      } else {
        pedido.isRecebido = false;
      }
    });
  }

  public onLancarPedido() {
    return this.navController.navigateRoot('vitrine-loja/empresa/all');
  }

  public onTransfereFundos() {
    this.presentModalTransfereFundos();
  }

  public onViewPerfil() {
    return this.navController.navigateRoot('usuario-tabs');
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

  private setParams(params: any[]) {
    params.map(
      (obj: any) => {
        obj.cdPedido = (obj.cdPedido).padStart(6, 0);
        obj.isRecebido = obj.isRecebido > 0 ? true : false;
      }
    );
    return params;
  }
}
