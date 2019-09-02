import { Injectable } from '@angular/core';
import { AlertController, LoadingController } from '@ionic/angular';
import { UrlService } from '../../provider/url.service';
import { Http, RequestOptions, Headers } from '@angular/http';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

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

  constructor(
    public urlService: UrlService,
    public http: Http
  ) {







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
