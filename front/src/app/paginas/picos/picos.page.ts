import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import { PicosService } from 'src/app/provider/picos.service';
import { CapacitorMapService } from 'src/app/provider/capacitor-map.service';
import { mapCoordinate, MapCoordinate, MapMarkerMeta } from 'src/app/provider/map.types';

@Component({
  selector: 'app-picos',
  templateUrl: './picos.page.html',
  styleUrls: ['./picos.page.scss'],
})
export class PicosPage implements OnInit {

  @ViewChild('map') mapElement: ElementRef<HTMLElement>;

  private myMarkerId: string | null = null;
  public cdUsuario: number;

  public objPico = {
    cdPico: null,
    cdPicoTipo: '',
    noNome: '',
    txDescricao: '',
    txLatitude: 0,
    txLongitude: 0,
    isVisibilidade: false
  };

  constructor(
    private picosService: PicosService,
    private mapService: CapacitorMapService
  ) {}

  ngOnInit() {
    if (this.picosService.passIdService.isLogin() === false) {
      this.picosService.navController.navigateRoot('login');
    } else {
      this.cdUsuario = this.picosService.passIdService.getPassId().cdUsuario;
    }
  }

  private async getLocation() {
    try {
      await Geolocation.requestPermissions();
    } catch (err) {
      console.warn('Geolocation.requestPermissions:', err);
    }
    return Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 10000 });
  }

  async ionViewDidEnter() {
    try {
      const fallback = mapCoordinate(-23.5505, -46.6333);
      await this.mapService.createFromElement(this.mapElement, fallback, 12);
      await this.mapService.onMapReady();
      await this.mapService.setMapType('normal');
    } catch (err) {
      console.error('[PicosPage] erro ao criar mapa:', err);
      this.picosService.urlService.presentAlert('Erro no mapa', (err as any)?.message || String(err));
      return;
    }

    await this.mapService.enableMarkerClick((event) => {
      const meta = event.meta;
      if (!meta?.cdPicoTipo) return;
      const navCtlr = this.picosService.navController;
      const tipo = Number(meta.cdPicoTipo);
      const id = meta.cdPico;
      switch (tipo) {
        case 1: navCtlr.navigateForward('vitrine-loja/empresa/' + id); break;
        case 2: this.picosService.urlService.presentAlert(meta.title || '', meta.snippet || ''); break;
        case 3: navCtlr.navigateForward('usuario-tabs/detalhes/usuario/' + id); break;
        case 4: this.picosService.urlService.presentAlert('Opa!', 'Sou eu !'); break;
      }
    });

    try {
      const res = await this.getLocation();
      const url: string = this.picosService.urlService.getUrl()
        + 'picos/cd-usuario/' + this.cdUsuario
        + '/tx-latitude/' + res.coords.latitude
        + '/tx-longitude/' + res.coords.longitude
        + '/pagina/0';

      this.picosService.urlService.exibirLoading('Buscando picos...');
      const result: any = await new Promise((resolve, reject) => {
        this.picosService.http.get(url).subscribe((listDados: any) => {
          this.picosService.urlService.fecharLoding();
          resolve(listDados);
        }, (error: any) => reject(error));
      });

      let isUsuarioLocal = true;
      let isVisibilidadeLocal = false;
      const arrCoordinates: any[] = [];

      result.forEach((element: any) => {
        if (this.hasUsuarioLocal(element.cdPicoTipo, element.cdPico) === true) {
          isUsuarioLocal = false;
          isVisibilidadeLocal = element.isVisibilidade;
        }
        try {
          arrCoordinates.push({
            cdPico: element.cdPico,
            cdPicoTipo: element.cdPicoTipo,
            coordinate: mapCoordinate(element.txLatitude, element.txLongitude),
            noNome: element.noPico,
            txDescricao: element.txDescricao,
            isVisibilidade: element.isVisibilidade,
            noUsuario: element.noUsuario
          });
        } catch (err) {
          console.warn('[PicosPage] pico ignorado por coordenada invalida', element, err);
        }
      });

      if (isUsuarioLocal === true) {
        isVisibilidadeLocal = false;
        arrCoordinates.push({
          cdPico: this.cdUsuario,
          cdPicoTipo: 4,
          coordinate: mapCoordinate(res.coords.latitude, res.coords.longitude),
          noNome: 'Eu! - ' + this.picosService.passIdService.getPassId().noNome,
          txDescricao: 'LOCAL!',
          isVisibilidade: false,
          noUsuario: ''
        });
      }

      this.objPico.isVisibilidade = isVisibilidadeLocal;

      for (let i = 0; i < arrCoordinates.length; i++) {
        await this.onPinMultiplePicos(arrCoordinates[i], i === arrCoordinates.length - 1);
      }
    } catch (objError: any) {
      this.picosService.urlService.presentAlert('Atencao!', objError?.message || objError);
    }
  }

  async ionViewWillLeave() {
    await this.mapService.close();
    this.myMarkerId = null;
  }

  private async onPinMultiplePicos(coordinates: any, isUltimo: boolean): Promise<void> {
    let urlImagem = '';
    switch (coordinates.cdPicoTipo) {
      case 1: urlImagem = './../../assets/pin-google-maps/32x32/MapMarker_PushPin2__Azure.png'; break;
      case 2: urlImagem = './../../assets/pin-google-maps/32x32/MapMarker_Flag4_Left_Pink.png'; break;
      case 3: urlImagem = './../../assets/pin-google-maps/32x32/MapMarker_Flag2_Left_Chartreuse.png'; break;
    }

    let picoDescricao = coordinates.txDescricao;
    if (coordinates.cdPicoTipo === 1 || coordinates.cdPicoTipo === 2) {
      picoDescricao = picoDescricao + ' - ' + coordinates.noUsuario;
    }

    const meta: MapMarkerMeta = {
      cdPico: coordinates.cdPico,
      cdPicoTipo: coordinates.cdPicoTipo,
      title: coordinates.noNome,
      snippet: picoDescricao
    };

    const markerId = await this.mapService.addMarker(coordinates.coordinate, {
      iconUrl: urlImagem || undefined,
      title: coordinates.noNome,
      snippet: picoDescricao,
      meta
    });

    if (this.hasUsuarioLocal(coordinates.cdPicoTipo, coordinates.cdPico) === true) {
      this.myMarkerId = markerId;
    }

    if (isUltimo === true) {
      await this.mapService.setCamera(coordinates.coordinate, 15);
    }
  }

  public async onPinCurrentPosition() {
    if (this.myMarkerId) {
      await this.mapService.removeMarker(this.myMarkerId);
      this.myMarkerId = null;
    }

    try {
      const res = await this.getLocation();
      const params: any = {
        isVisibilidade: this.objPico.isVisibilidade,
        cdUsuario: this.cdUsuario,
        txLatitude: res.coords.latitude,
        txLongitude: res.coords.longitude
      };

      const url: string = this.picosService.urlService.getUrl() + 'picos/salvar/cd-usuario/' + this.cdUsuario;
      await new Promise((resolve, reject) => {
        this.picosService.http.post(url, params).subscribe((listDados: any) => resolve(listDados), (error: any) => reject(error));
      });

      const coordinates = mapCoordinate(res.coords.latitude, res.coords.longitude);
      await this.mapService.setCamera(coordinates, 18);

      this.myMarkerId = await this.mapService.addMarker(coordinates, {
        title: this.picosService.passIdService.getPassId().noNome,
        snippet: 'PIN: ' + res.coords.latitude + ', ' + res.coords.longitude,
        meta: {
          cdPico: this.cdUsuario,
          cdPicoTipo: 4,
          title: this.picosService.passIdService.getPassId().noNome,
          snippet: 'PIN: ' + res.coords.latitude + ', ' + res.coords.longitude
        }
      });
    } catch (error: any) {
      this.picosService.urlService.presentAlert('Problema!', error?.message || error);
    }
  }

  public onCoordinatesCurrentPosition(): Promise<MapCoordinate> {
    return new Promise((resolve, reject) => {
      this.getLocation().then((res) => {
        resolve(mapCoordinate(res.coords.latitude, res.coords.longitude));
      }).catch(reject);
    });
  }

  async onChangeVisibilityRemote() {
    const params: any = {
      isVisibilidade: !this.objPico.isVisibilidade,
      cdUsuario: this.cdUsuario
    };
    const url: string = this.picosService.urlService.getUrl() + 'picos/cd-usuario/' + this.cdUsuario;
    this.picosService.http.put(url, params).subscribe(() => {}, (error: any) => {
      this.picosService.urlService.presentAlert('Problema!', error.message);
    });
  }

  private hasUsuarioLocal(cdPicoTipo: any, cdPico: any): boolean {
    return cdPicoTipo === 4 && cdPico === this.cdUsuario;
  }
}
