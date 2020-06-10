import { Injectable } from '@angular/core';
import { AlertController, LoadingController } from '@ionic/angular';
import { UrlService } from '../../provider/url.service';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class EmpresasService {

  public params: any;
  public isReturnSuccess: boolean;

  constructor(
    public urlService: UrlService,
    public http: HttpClient
  ) {}

}
