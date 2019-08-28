import { Component, OnInit } from '@angular/core';
import { NavController, ModalController } from '@ionic/angular';
import { CarteiraService } from '../carteira.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { map } from 'rxjs/operators';

import { Http, RequestOptions, Headers } from '@angular/http';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

declare var PagSeguroDirectPayment: any;

@Component({
  selector: 'app-pagamento',
  templateUrl: './pagamento.page.html',
  styleUrls: ['./pagamento.page.scss'],
})

export class PagamentoPage implements OnInit {

  SessionId: any;
  hashCode: any;

  creditCard = {
    num: '',
    cvv: '',
    monthExp: '',
    yearExp: '',
    brand: '',
    token: ''
  };

  constructor(
    private navController: NavController,
    private carteiraService: CarteiraService,
    private passIdService: PassIdService
  ) {







  }

  ngOnInit() {
    if (this.passIdService.isLogin() == false) {
      this.navController.navigateRoot('login');
    } else {
      //this.loadScript(this.carteiraService.urlService.getUrlPagSeguro());
      this.initSession();
    }
  }

  async ngAfterViewInit() {
    await this.loadScript(this.carteiraService.urlService.getUrlPagSeguro());
  }

  private loadScript(scriptUrl: string) {
    return new Promise((resolve, reject) => {
      const scriptElement = document.createElement('script');
      scriptElement.src = scriptUrl;
      scriptElement.onload = resolve;
      document.body.appendChild(scriptElement);
    })
  }

  initSession() {


    let header: Headers = new Headers();
    let auth = 'carloss';
    header.set('Authorization', ('Token ' + auth));
    header.append('Access-Control-Allow-Origin', '*');




    let reqOpts = {
      headers: header,
      params: new HttpParams()
    };
    let requestOptions = new RequestOptions(reqOpts);
    //this.http.put(url, JSON.stringify(data), requestOptions).subscribe((result: any) => {


    this.carteiraService.urlService.exibirLoading("Aguarde...");
    let cdUsuario = this.passIdService.getPassId().idUsuario;
    const url: string = this.carteiraService.urlService.getUrl() + '/wallet/pagseguro';

    this.carteiraService.http.get(url, requestOptions)
      .pipe(map(res => res.json()))
      .subscribe(
        listDados => {
          this.carteiraService.urlService.fecharLoding();
          console.log(listDados.id);

          PagSeguroDirectPayment.setSessionId(listDados.id);

          function showError(error: string): void {

          }

          PagSeguroDirectPayment.getPaymentMethods({
            amount: parseFloat("5.23"),
            success: function (response) {

              console.log('success');
              console.log(response);

              //definir cada meio de pagamento aqui!

            },
            error: function (response) {
              console.log('error');
              console.log(response.errors);
              var errors = [];
              for (let code in response.errors) {
                errors.push(response.errors[code]);
              }
              console.log('showError');
              console.log(errors);
              console.log(errors.toString());
            },
            complete: function (response) {

              //console.log('complete');
              //console.log(response);
            }
          });


        });




    //botao confirmar
    //console.log(PagSeguroDirectPayment.getSenderHash());
  }

  






}
