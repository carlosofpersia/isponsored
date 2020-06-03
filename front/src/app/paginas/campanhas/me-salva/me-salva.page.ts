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

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-me-salva',
  templateUrl: './me-salva.page.html',
  styleUrls: ['./me-salva.page.scss'],
})
export class MeSalvaPage implements OnInit {

  listPedidos: any[];
  pedidosLength: number;
  listProdutos: any[];
  produtosLength: number;

  transfereFundos: {
    vlCaixa:any,
    vlPatrocinar:any,
    vlSaldoLiquido:any
  }

  constructor(
    private http: HttpClient,
    private navController: NavController,
    private campanhasService: CampanhasService,
    private modalController: ModalController,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService
  ) {

    console.log('MeSalvaPage.constructor.andamento.pedido' + this.pagSeguroService.vlSaldoLiquido);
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
      this.listPedidos = [];
      this.getPedidos();
    }
  }

  public getPedidos() {

    if (this.campanhasService.isReturnSuccess) {
      const params: any[] = this.setParams(this.campanhasService.params.listPedidos);
      this.listPedidos = params;
      this.pedidosLength = params.length;
    } else {
      this.campanhasService.urlService.exibirLoading("Buscando Pedidos...");
      let cdUsuario = this.passIdService.getPassId().idUsuario;
      const url: string = this.campanhasService.urlService.getUrl() + 'pedidos/list-pedidos.php?cdUsuario=' + cdUsuario;
      this.campanhasService.http.get(url)
        /*.pipe(map(res => res.json()))*/
        .subscribe(
          listDados => {
            /*
            this.campanhasService.urlService.fecharLoding();
            console.log(listDados);
            this.listPedidos = this.setParams(listDados);
            this.pedidosLength = listDados.length;
            */
          });
    }
  }

  public onListProdutos(pedido) {
    this.campanhasService.urlService.exibirLoading("Buscando Pedidos...");
    const cdPedido = pedido.idPedido;
    const cdEmpresa = pedido.idEmpresa;
    const url: string = this.campanhasService.urlService.getUrl() + 'pedidos/list-produtos.php?cdEmpresa=' + cdEmpresa + '&cdPedido=' + cdPedido;
    this.campanhasService.http.get(url)
      /*.pipe(map(res => res.json()))*/
      .subscribe(
        listDados => {
/*
          this.campanhasService.urlService.fecharLoding();
          this.listProdutos = listDados;
          this.produtosLength = listDados.length;
          if (listDados.length > 0) {
            this.presentModalProdutos(listDados);
          } else {
            return this.campanhasService.urlService.presentAlert('Atenção!', 'Não existe produto relacionado ao pedido ' + cdPedido.padStart(6, 0) + "!");
          }
*/
        });
  }

  async onDelete(cdPedido) {
    let alertResult = await this.campanhasService.urlService.presentAlertConfirm('Deseja realmente remover o pedido?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {
      if (data.data === true) {
        this.campanhasService.urlService.exibirLoading("Removendo Pedido...");
        const url: string = this.campanhasService.urlService.getUrl() + 'pedidos/delete.php?cdPedido=' + cdPedido;
        this.campanhasService.http.delete(url).subscribe((result: any) => {
          this.campanhasService.urlService.fecharLoding();
          const success = result.json();

          return new Promise((resolve, reject) => {
            this.campanhasService.isReturnSuccess = false;
            this.getPedidos();
          }).then(function () {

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
    let alertResult = await this.campanhasService.urlService.presentAlertConfirm('Deseja receber o pedido?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {
      if (data.data === true) {
        this.campanhasService.urlService.exibirLoading("Recebendo Pedido...");
        let cdUsuario = this.passIdService.getPassId().idUsuario;
        const url: string = this.campanhasService.urlService.getUrl() + 'pedidos/recebido.php?cdUsuario=' + cdUsuario;
        this.campanhasService.http.put(url, JSON.stringify({ idPedido: pedido.idPedido, isRecebido: pedido.isRecebido }))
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
    return this.navController.navigateRoot('vitrine-loja');
  }

  public onTransfereFundos() {
    this.presentModalTransfereFundos();
  }

  public onViewPerfil() {
    return this.navController.navigateRoot('usuario-tabs');
  }

  async presentModalTransfereFundos() {
    const valores = 0;
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalTransfereFundosPage,
      componentProps: {
        'transfereFundos': this.transfereFundos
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
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalPatrocinadoresPage,
      componentProps: {
        'listPatrocinadores': listProdutos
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
      obj => {
        obj.idPedido = (obj.idPedido).padStart(6, 0);
        obj.isRecebido = obj.isRecebido > 0 ? true : false;
      }
    );
    return params;
  }
}





