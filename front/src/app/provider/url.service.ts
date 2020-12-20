import { Injectable } from '@angular/core';
import { AlertController, LoadingController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})

export class UrlService {

  public url = 'https://luzicity.com.br/app-sponsored/';
  public loading = false;

  constructor(
    public alertController: AlertController,
    public loadingController: LoadingController
  ) { }

  getUrl() {
    return this.url;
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
    const alertconfirm = await this.alertController.create({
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


  async exibirLoading(message: any) {
    if (this.loading === true) {
      return false;
    }
    this.loading = true;
    return await this.loadingController.create({
      message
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
    return await this.loadingController.dismiss().then(() => {
      console.log('fecharLoding.then');
    }).catch(() => {
      console.log('fecharLoding.catch');
    });
  }
}
