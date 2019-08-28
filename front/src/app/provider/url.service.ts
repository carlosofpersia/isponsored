import { Injectable } from '@angular/core';
import { AlertController, LoadingController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})

export class UrlService {

  urlPagSeguro: string = 'https://stc.sandbox.pagseguro.uol.com.br/pagseguro/api/v2/checkout/pagseguro.directpayment.js';

  url: string = 'http://i-sponsored.luzicity.com.br/';
  loading = false;

  constructor(
    public alertController: AlertController,
    public loadingController: LoadingController
  ) { }

  getUrl() {
    return this.url;
  }

  getUrlPagSeguro() {
    return this.urlPagSeguro;
  }

  async presentAlert(tipo: string, msg: string) {
    const alert = await this.alertController.create({
      header: tipo,
      subHeader: '----------------',
      message: msg,
      buttons: ['OK']
    });
    return await alert.present();
  }

  async presentAlertConfirm(msg: string) {
    let alertconfirm = await this.alertController.create({
      header: 'Atenção!',
      message: '<strong>' + msg + '</strong>',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          cssClass: 'secondary',
          handler: (blah) => {
            alertconfirm.dismiss('false');
            console.log('Confirm Cancel: blah' + blah);
            return false;
          }
        }, {
          text: 'Confirmar',
          role: 'success',
          handler: () => {
            alertconfirm.dismiss(true);
            console.log('Confirm Okay');
            return false;
          }
        }
      ]
    });
    return await alertconfirm;
  }


  async exibirLoading(message) {
    this.loading = true
    return await this.loadingController.create({
      message: message
    }).then(a => {
      a.present().then(() => {
        if (!this.loading) {
          a.dismiss().then(() => { });
        }
      });
    });
  }

  async fecharLoding() {
    this.loading = false;
    return await this.loadingController.dismiss().then(() => { });
  }

}
