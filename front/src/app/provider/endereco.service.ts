import { Injectable } from '@angular/core';
import { AlertController, LoadingController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { UrlService } from './url.service';

@Injectable({
  providedIn: 'root'
})

export class EnderecoService {

    public objEndereco: {
        postalCode: '',
        street: '',
        number: '',
        complement: '',
        district: '',
        city: '',
        state: '',
        country: '',
      }

    constructor(
        private urlService: UrlService, 
        private http: HttpClient) {}

    public onChangePostalCode(numPostalCode: string): any {
        let promise = new Promise((resolve, reject) => {
            let objEndereco: any = {};
            const postalCode = (numPostalCode).replace(/[^0-9]/g, '').substr(0, 8);

            if( postalCode.length < 8) {
                return reject('Valor indevido!');
            }
            let url: string = "https://viacep.com.br/ws/" + postalCode + "/json/";
            this.http.get(url, {}).subscribe((listDados: any) => {
                objEndereco = {
                    postalCode: numPostalCode.substr(0, 10),
                    street: listDados.logradouro,
                    number: '',
                    complement: listDados.complemento,
                    district: listDados.bairro,
                    city: listDados.localidade,
                    state: listDados.uf,
                    country: (listDados.uf != '' ? 'Brasil' : '')
                };
                resolve(objEndereco);
            });
        });
        return promise;
    }
}
