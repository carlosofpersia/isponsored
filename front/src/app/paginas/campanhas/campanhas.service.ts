import { Injectable } from '@angular/core';
import { AlertController, LoadingController } from '@ionic/angular';
import { UrlService } from '../../provider/url.service';
//import { Http, RequestOptions, Headers } from '@angular/http';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})

export class CampanhasService {

  public params: any = {};
  public isReturnSuccess: boolean;

  public validatePicoForm: any = {
    noPico: [Validators.required],
    txDescricao: [Validators.required],
    txCurrentPosition: [Validators.required],
    isAtivo: []
  }

  constructor(
    public urlService: UrlService,
    public http: HttpClient
  ) { }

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
