import { Component, OnInit } from '@angular/core';
import { NavController, ModalController } from '@ionic/angular';
import { PassIdService } from '../../../provider/pass-id.service';
import { PagSeguroService } from '../../../provider/pag-seguro.service';
import { UtilsService } from '../../../provider/utils.service';
import { CarteiraService } from '../carteira.service';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-saldo',
  templateUrl: './saldo.page.html',
  styleUrls: ['./saldo.page.scss'],
})
export class SaldoPage implements OnInit {

  vlTotalStatusLength: number;
  listVlTotalStatus: any[];

  pagSeguro: {
    vlSaldoLiquido:any
  }

  constructor(
    private navController: NavController,
    private modalController: ModalController,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService,
    private carteiraService: CarteiraService,
  ) {
    this.pagSeguro = {
      vlSaldoLiquido:  UtilsService.getEnToBr(''+this.pagSeguroService.vlSaldoLiquido)
    }
  }

  ngOnInit() {

    if (this.passIdService.isLogin() == false) {
      this.navController.navigateRoot('login');
    } else {

      this.vlTotalStatusLength = 0;
      this.listVlTotalStatus = [];
   
      this.getListVlTotalStatus();
    }
  }


  public getListVlTotalStatus() {
    console.log('getListVlTotalStatus');
    
    this.carteiraService.urlService.exibirLoading("Buscando Total do Saldo Liquido...");
    
    let cdUsuarioLogado: number = this.passIdService.getPassId().idUsuario;
    //https://luzicity.com.br/app-sponsored/wallet/pag-seguro/transaction/list/usuario/14
    const url: string = this.carteiraService.urlService.getUrl() + 'wallet/pag-seguro/transaction/list/usuario/' + cdUsuarioLogado;

    console.log(url);

    this.carteiraService.http.get(url)
      .pipe(map(res => res.json()))
      .subscribe(
        listDados => {
          this.carteiraService.urlService.fecharLoding();
          this.listVlTotalStatus = listDados.data.listStatus;
          this.vlTotalStatusLength = listDados.data.listStatus.length;

          this.pagSeguroService.vlSaldoLiquido = listDados.data.vlSaldoLiquido;
          this.pagSeguro.vlSaldoLiquido = UtilsService.getEnToBr(this.pagSeguroService.vlSaldoLiquido);

          if (this.listVlTotalStatus.length > 0) {
            //return this.carteiraService.urlService.presentAlert('Sucesso!', 'Valor total liquido: ' + this.pagSeguro.vlSaldoLiquido);
          } else {
            return this.carteiraService.urlService.presentAlert('Atenção!', 'Não existem ordens de pagamentos.');
          }
        });
        
  }

  onAddFundos() {
    this.navController.navigateRoot('carteira');
  }


}
