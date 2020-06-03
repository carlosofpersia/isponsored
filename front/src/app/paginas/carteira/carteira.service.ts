import { Injectable } from '@angular/core';
import { AlertController, LoadingController } from '@ionic/angular';
import { UrlService } from '../../provider/url.service';
//import { Http, RequestOptions, Headers } from '@angular/http';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { UtilsService } from '../../provider/utils.service';
import { isNumber } from 'util';

@Injectable({
  providedIn: 'root'
})

export class CarteiraService {

  public params: any;
  public isReturnSuccess: boolean;

  public pagSeguro: {
    sessionId: string,
    maxInstallmentNoInterest: string,
    maxInstallment: string,
    urlJs: string,
    urlImg: string,
    urlImgSmall: string
  };

  public pagSeguroVlTotalAux: number;

  constructor(
    public urlService: UrlService,
    public http: HttpClient
  ) {
    this.pagSeguroVlTotalAux = 0;
  }

  public onAddRemoverFundos(isAddFundos: boolean, vlTotal: any) {
    console.log('CarteiraService.onAddRemoverFundos');
    vlTotal = (vlTotal !== 'NaN') ? vlTotal : 0;
    vlTotal = UtilsService.getBrToEn(vlTotal);
    if (isAddFundos) {
      let vlTotalAux = vlTotal ? Math.ceil(vlTotal) : 1;
      vlTotal = Math.ceil(vlTotal) + Math.ceil(this.pagSeguroVlTotalAux);
      this.pagSeguroVlTotalAux = vlTotalAux;
    } else {
      if (vlTotal > 1000) {
        vlTotal = vlTotal - 1000;
      } else if (vlTotal > 100 && vlTotal <= 1000) {
        vlTotal = vlTotal - 100;
      } else if (vlTotal > 10 && vlTotal <= 100) {
        vlTotal = (vlTotal - 10) > 10 ? vlTotal - 10 : 0;
      } else {
        vlTotal = (vlTotal > 0) ? (((vlTotal - 10) > 0) ? vlTotal - 10 : 0) : 0;
      }
      this.pagSeguroVlTotalAux = vlTotal;
    }
    const vlTotalRetorno = UtilsService.getEnToBr((vlTotal !== 'NaN') ? vlTotal : 1);
    if (isAddFundos && vlTotal < 10) {
      return this.onAddRemoverFundos(true, vlTotalRetorno);
    }
    return vlTotalRetorno;
  }

  /*
  
      let header: Headers = new Headers();
      let auth = 'carloss';
  header.set('Authorization', ('Token ' + auth));
  header.append('Access-Control-Allow-Origin' , '*');
  header.append('Access-Control-Allow-Methods', 'PUT, GET, POST, OPTIONS, PATCH,DELETE');
  header.append('Access-Control-Allow-Headers', '"Origin, X-Requested-With, Content-Type, Accept"');
  header.append('Accept', 'application/json');
  header.append("Content-Type", "application/json");
  
  let reqOpts = {
    headers: header,
    params: new HttpParams()
  };
  let requestOptions = new RequestOptions(reqOpts);
    this.http.put(url, JSON.stringify(data), requestOptions).subscribe((result: any) => {
  */

}
