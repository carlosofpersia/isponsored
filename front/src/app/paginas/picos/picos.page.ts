import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';

import { GoogleMaps, GoogleMap, CameraPosition, LatLng, GoogleMapsEvent, MarkerOptions, Marker, GoogleMapOptions, GoogleMapsAnimation } from '@ionic-native/google-maps/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { stringify } from 'querystring';
import { NavController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { PicosService } from 'src/app/provider/picos.service';
import { rejects } from 'assert';
import { resolve } from 'path';
import { cordovaInstance } from '@ionic-native/core';
import { finalize } from 'rxjs/operators';
import { count } from 'console';
import { GoogleMapsService } from 'src/app/provider/google.maps.service';

@Component({
  selector: 'app-picos',
  templateUrl: './picos.page.html',
  styleUrls: ['./picos.page.scss'],
})
export class PicosPage implements OnInit {

  @ViewChild('map') mapElement: ElementRef;
  public map: GoogleMap;

  public myMarker: any;
  private cdUsuario: number;

  public objPico = {
    cdPico: null,
    cdPicoTipo: '',
    noNome: '',
    txDescricao: '',
    txLatitude: 0,
    txLongitude: 0,
    coordinate: LatLng,
    isVisibilidade: false
  };

  constructor(private geoLoc: Geolocation,
    private googleMapsService: GoogleMapsService,
    private picosService: PicosService) {

  }

  ngOnInit() {
    if (this.picosService.passIdService.isLogin() === false) {
      this.picosService.navController.navigateRoot('login');
    } else {
      this.cdUsuario = this.picosService.passIdService.getPassId().cdUsuario;
    }
  }

  initMap() {
    console.log('initMap');
    const element = this.mapElement.nativeElement;
    this.map = GoogleMaps.create(element);
  }

  async getLocation() {
    return this.geoLoc.getCurrentPosition();
  }

  private moveCamera(coordinates: LatLng, zoom: number = 15 ) {
    const options: CameraPosition<any> = {
      target: coordinates,
      zoom: zoom,
      tilt: 10
    };
    // this.map.moveCamera(options);
    this.map.animateCamera(options);
  }

  ionViewDidEnter() {
    console.log('ionViewDidEnter');
    this.initMap();

    this.map.one(GoogleMapsEvent.MAP_READY).then((data: any) => {
      this.getLocation().then(res => {

        console.log(res.coords);

        const url: string = this.picosService.urlService.getUrl()
          + 'picos/cd-usuario/' + this.cdUsuario
          + '/tx-latitude/' + res.coords.latitude
          + '/tx-longitude/' + res.coords.longitude
          + '/pagina/0';
        let arrCoordinates: LatLng[] = [];
        this.picosService.urlService.exibirLoading('Buscando picos...');
        let promise = new Promise((resolve, reject) => {
          this.picosService.http.get(url).subscribe((listDados: any) => {
            this.picosService.urlService.fecharLoding();
            resolve(listDados);
          }, (error: any) => {
            reject(error);
          });
        });
        promise.then((result: any) => {
          let isUsuarioLocal: any = true;
          let isVisibilidadeLocal: false;
          result.forEach((element: any) => {
            if (this.hasUsuarioLocal(element.cdPicoTipo, element.cdPico) === true) {
              isUsuarioLocal = false;
              isVisibilidadeLocal = element.isVisibilidade;
            }
            let objPico: any = {};
            objPico.cdPico = element.cdPico;
            objPico.cdPicoTipo = element.cdPicoTipo;
            objPico.coordinate = new LatLng(element.txLatitude, element.txLongitude);
            objPico.noNome = element.noPico;
            objPico.txDescricao = element.txDescricao;
            objPico.isVisibilidade = element.isVisibilidade;
            objPico.noUsuario = element.noUsuario;
            arrCoordinates.push(objPico);
          });
          if (isUsuarioLocal === true) {
            isVisibilidadeLocal = false;
            let objEu: any = {
              cdPico: this.cdUsuario,
              cdPicoTipo: 3,
              coordinate: new LatLng(res.coords.latitude, res.coords.longitude),
              noNome: 'Eu! - ' + this.picosService.passIdService.getPassId().noNome,
              txDescricao: 'LOCAL!',
              isVisibilidade: false,
              noUsuario: ''
            }
            arrCoordinates.push(objEu);
          }
          this.objPico.isVisibilidade = isVisibilidadeLocal;
          let countAux = 1;
          arrCoordinates.forEach((coordinates: any) => {
            this.onPinMultiplePicos(coordinates, countAux === arrCoordinates.length? true:false );
            countAux++;
          });
        }).catch((error: any) => {
          console.log("Error:" + error);
        }).finally(() => {
          console.log("finally");
        });
      }).catch(err => {
        console.log(err);
      });
    }).catch((objError: any) => {
      this.picosService.urlService.presentAlert('Atencao!', objError);
    }).finally(() => {});
  }

  private onPinMultiplePicos(coordinates: any, isUltimo: boolean): void {
    console.log('onPinMultiplePicos');
    let urlImagem: string = '';
    /* 1 => empresa, 2 => picos , 3 => usuarios, 4 => EU */
    switch (coordinates.cdPicoTipo) {
      case 1: urlImagem = "./../../assets/pin-google-maps/32x32/MapMarker_PushPin2__Azure.png";
        break;
      case 2: urlImagem = "./../../assets/pin-google-maps/32x32/MapMarker_Flag4_Left_Pink.png";
        break;
      case 3: urlImagem = "./../../assets/pin-google-maps/32x32/MapMarker_Flag2_Left_Chartreuse.png";
        break;
      default: urlImagem = "";
        break;
    }

    let picoDescricao = coordinates.txDescricao;
    if( coordinates.cdPicoTipo == 1 ||  coordinates.cdPicoTipo == 2 ) {
      picoDescricao = picoDescricao + '<hr/>' + coordinates.noUsuario;
    }
    const markerOptions: MarkerOptions = {
      cdPico: coordinates.cdPico,
      cdPicoTipo: coordinates.cdPicoTipo,
      position: coordinates.coordinate,
      icon: { url: urlImagem },
      title: coordinates.noNome,
      snippet: picoDescricao,
      draggable: false
    };
    this.map.addMarker(markerOptions).then((markerAux: Marker) => {
      if (this.hasUsuarioLocal(coordinates.cdPicoTipo, coordinates.cdPico) === true) {
        this.myMarker = markerAux;
      }
      const navCtlr = this.picosService.navController;
      let contAux = 1;
      markerAux.on(GoogleMapsEvent.MARKER_CLICK).subscribe((e: any) => {
        console.log('Clicou no icon');
        console.log(JSON.stringify(e));
        // markerAux.setVisible(false);
        if (contAux % 2 === 0) {
          markerAux.hideInfoWindow();
        } else {
          markerAux.showInfoWindow();
        }
        contAux++;
      });
      markerAux.on(GoogleMapsEvent.INFO_CLICK).subscribe((e: any) => {
        console.log('Clicou no info do icon');
        // console.log(JSON.stringify(e));
        let cdPico = markerAux.get('cdPico');
        switch (markerAux.get('cdPicoTipo')) {
          case 1: navCtlr.navigateForward('vitrine-loja/empresa/' + cdPico);
            break;
          case 2: this.picosService.urlService.presentAlert(markerAux.get('title'), markerAux.get('snippet'));
            break;
          case 3: navCtlr.navigateForward('usuario-tabs/detalhes/usuario/' + cdPico);
            break;
          case 4: this.picosService.urlService.presentAlert('Opa!', 'Sou eu !');
            break;
        }
      });
      if( isUltimo === true ) {
        this.moveCamera(coordinates.coordinate);
      }
      // markerAux.showInfoWindow();
    });
  }

  public onPinCurrentPosition() {
    console.log('onPinCurrentPosition');

    if( this.myMarker != undefined ) {
      this.myMarker.hideInfoWindow();
      this.myMarker.setVisible(false);
    }

    this.getLocation().then((res: any) => {
      // this.map.clear();

      const params: any = {
        isVisibilidade: this.objPico.isVisibilidade,
        cdUsuario: this.cdUsuario,
        txLatitude: res.coords.latitude,
        txLongitude: res.coords.longitude
      };
      let promise = new Promise((resolve, reject) => {
        const url: string = this.picosService.urlService.getUrl() + 'picos/salvar/cd-usuario/' + this.cdUsuario;
        this.picosService.http.post(url, params).subscribe((listDados: any) => {
          resolve(listDados);
        }, (error: any) => {
          reject(error);
        });
      });
      promise.then((result: any) => {
        // this.picosService.urlService.presentAlert("Sucesso!", result.message);
        const coordinates: LatLng = new LatLng(res.coords.latitude, res.coords.longitude);
        this.moveCamera(coordinates, 20);
        const markerOptions: MarkerOptions = {
          position: coordinates,
          title: this.picosService.passIdService.getPassId().noNome,
          snippet: 'PIN: ' + res.coords.latitude + ', ' + res.coords.longitude,
          cdPico: this.cdUsuario,
          cdPicoTipo: 4,
        };
        this.map.addMarker(markerOptions).then((markerAux: Marker) => {
          this.myMarker = markerAux;
          const navCtlr = this.picosService.navController;
          const picosService = this.picosService;
          let contAux = 1;
          markerAux.on(GoogleMapsEvent.MARKER_CLICK).subscribe((e) => {
            console.log('Localizacao atual');
            console.log(JSON.stringify(e));
            // markerAux.setVisible(false);
            if (contAux % 2 === 0) {
              markerAux.hideInfoWindow();
            } else {
              markerAux.showInfoWindow();
            }
            contAux++;
          });
          markerAux.on(GoogleMapsEvent.INFO_CLICK).subscribe((e) => {
            console.log('Clicou no info do icon');
            console.log(JSON.stringify(e));
            picosService.urlService.presentAlert('Opa!', 'Sou eu !');
          });
        });
      }).catch((error: any) => {
        this.picosService.urlService.presentAlert("Problema!", error.message);
      }).finally(() => {
        console.log('finally');
      });
    });
  }

  public onCoordinatesCurrentPosition() {
    console.log('onCoordinatesCurrentPosition');
    let promise = new Promise((resolve, reject) => {
      this.getLocation().then((res: any) => {
        let coordinates: LatLng = new LatLng(res.coords.latitude, res.coords.longitude);
        resolve(coordinates);
      });
    });
    return promise;
  }

  async onChangeVisibilityRemote() {
    console.log('onChangeVisibilityRemote');
    const params: any = {
      isVisibilidade: !this.objPico.isVisibilidade,
      cdUsuario: this.cdUsuario
    };
    const url: string = this.picosService.urlService.getUrl() + 'picos/cd-usuario/' + this.cdUsuario;
    this.picosService.http.put(url, params).subscribe((listDados: any) => {
      // this.picosService.urlService.presentAlert("Sucesso!", listDados.message);
    }, (error: any) => {
      this.picosService.urlService.presentAlert("Problema!", error.message);
    });
  }

  private hasUsuarioLocal(cdPicoTipo: any, cdPico: any): boolean {
    console.log('hasUsuarioLocal');
    let isUsuarioLocal: boolean = false;
    if (cdPicoTipo === 4 && cdPico === this.cdUsuario) {
      isUsuarioLocal = true;
    }
    return isUsuarioLocal;
  }


}
