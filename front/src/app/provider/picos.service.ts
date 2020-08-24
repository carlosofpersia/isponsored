import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import {Validators} from '@angular/forms';
import { NavController } from '@ionic/angular';
import { PassIdService } from './pass-id.service';
import { UrlService } from './url.service';
import { LatLng } from '@ionic-native/google-maps/ngx';

@Injectable({
  providedIn: 'root'
})

export class PicosService {

  public params: any;
  public isReturnSuccess: boolean;

  public objPico = {
    cdPico: null,
    cdPicoTipo: null,
    noNome: '',
    txDescricao: '',
    txLatitude: 0,
    txLongitude: 0,
    coordinate: LatLng,
    isVisibilidade: false
  };

  constructor(
    public urlService: UrlService,
    public passIdService: PassIdService,
    public navController: NavController,
    public http: HttpClient
    
  ) {}

}
