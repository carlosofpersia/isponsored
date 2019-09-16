import { Component, OnInit } from '@angular/core';
import { PedidosService } from '../pedidos.service';
import { map } from 'rxjs/operators';

import { ModalController, NavController } from '@ionic/angular';
import { ModalAddFundosPage } from '../modal-add-fundos/modal-add-fundos.page';
import { ModalProdutosPage } from '../modal-produtos/modal-produtos.page';
import { OverlayEventDetail } from '@ionic/core';
import { PassIdService } from '../../../provider/pass-id.service';

@Component({
  selector: 'app-listar',
  templateUrl: './listar.page.html',
  styleUrls: ['./listar.page.scss'],
})
export class ListarPage implements OnInit {

  listPedidos: any[];
  pedidosLength: number;
  listProdutos: any[];
  produtosLength: number;

  addFundos: {
    vlCaixa:any,
    vlPatrocinar:any
  }

  constructor(
    private navController: NavController,
    private pedidosService: PedidosService,
    private modalController: ModalController,
    private passIdService: PassIdService
  ) {
    this.addFundos = {
      vlCaixa: '12,00',
      vlPatrocinar: '0,00'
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

    if (this.pedidosService.isReturnSuccess) {
      const params: any[] = this.setParams(this.pedidosService.params.listPedidos);
      this.listPedidos = params;
      this.pedidosLength = params.length;
    } else {
      this.pedidosService.urlService.exibirLoading("Buscando Pedidos...");
      let cdUsuario = this.passIdService.getPassId().idUsuario;
      const url: string = this.pedidosService.urlService.getUrl() + 'pedidos/list-pedidos.php?cdUsuario=' + cdUsuario;
      this.pedidosService.http.get(url)
        .pipe(map(res => res.json()))
        .subscribe(
          listDados => {
            this.pedidosService.urlService.fecharLoding();
            console.log(listDados);
            this.listPedidos = this.setParams(listDados);
            this.pedidosLength = listDados.length;
          });
    }
  }

  public onListProdutos(pedido) {
    this.pedidosService.urlService.exibirLoading("Buscando Pedidos...");
    const cdPedido = pedido.idPedido;
    const cdEmpresa = pedido.idEmpresa;
    const url: string = this.pedidosService.urlService.getUrl() + 'pedidos/list-produtos.php?cdEmpresa=' + cdEmpresa + '&cdPedido=' + cdPedido;
    this.pedidosService.http.get(url)
      .pipe(map(res => res.json()))
      .subscribe(
        listDados => {
          this.pedidosService.urlService.fecharLoding();
          this.listProdutos = listDados;
          this.produtosLength = listDados.length;
          if (listDados.length > 0) {
            this.presentModalProdutos(listDados);
          } else {
            return this.pedidosService.urlService.presentAlert('Atenção!', 'Não existe produto relacionado ao pedido ' + cdPedido.padStart(6, 0) + "!");
          }
        });
  }

  async onDelete(cdPedido) {
    let alertResult = await this.pedidosService.urlService.presentAlertConfirm('Deseja realmente remover o pedido?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {
      if (data.data === true) {
        this.pedidosService.urlService.exibirLoading("Removendo Pedido...");
        const url: string = this.pedidosService.urlService.getUrl() + 'pedidos/delete.php?cdPedido=' + cdPedido;
        this.pedidosService.http.delete(url).subscribe((result: any) => {
          this.pedidosService.urlService.fecharLoding();
          const success = result.json();

          return new Promise((resolve, reject) => {
            this.pedidosService.isReturnSuccess = false;
            this.getPedidos();
          }).then(function () {

            this.pedidosService.urlService.presentAlert('Sucesso!', success.message);
          });
        },
          (error) => {
            console.log('error!');
            console.log(error.json());
            const success = error.json();
            this.pedidosService.urlService.presentAlert('Error!', success.message);
          });
      }
    });
  }

  async onRecebido(pedido) {
    let alertResult = await this.pedidosService.urlService.presentAlertConfirm('Deseja receber o pedido?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {
      if (data.data === true) {
        this.pedidosService.urlService.exibirLoading("Recebendo Pedido...");
        let cdUsuario = this.passIdService.getPassId().idUsuario;
        const url: string = this.pedidosService.urlService.getUrl() + 'pedidos/recebido.php?cdUsuario=' + cdUsuario;
        this.pedidosService.http.put(url, JSON.stringify({ idPedido: pedido.idPedido, isRecebido: pedido.isRecebido }))
          .subscribe((result: any) => {
            this.pedidosService.urlService.fecharLoding();
            const success = result.json();
            this.pedidosService.isReturnSuccess = false;
            this.getPedidos();
            this.pedidosService.urlService.presentAlert('Sucesso!', success.message);
          },
            (error) => {
              console.log('error!');
              console.log(error.json());
              const success = error.json();
              this.pedidosService.urlService.presentAlert('Error!', success.message);
            });
      } else {
        pedido.isRecebido = false;
      }
    });
  }

  public onLancarPedido() {
    return this.navController.navigateRoot('vitrine-loja');
  }

  public onAddFundos() {
    this.presentModalAddFundos();
  }

  public onViewPerfil() {
    return this.navController.navigateRoot('usuario-tabs');
  }

  async presentModalAddFundos() {
    const valores = 0;
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalAddFundosPage,
      componentProps: {
        'addFundos': this.addFundos
      }
    });
    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      if (detail !== null) {
        console.log('The result:', detail.data);
      }
    });
    return await modal.present();
  }


  async presentModalProdutos(listProdutos) {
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
