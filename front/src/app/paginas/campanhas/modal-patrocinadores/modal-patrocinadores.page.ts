import { Component, OnInit, Input } from '@angular/core';
import { NavParams, ModalController, NavController } from '@ionic/angular';
import { UrlService } from 'src/app/provider/url.service';

@Component({
  selector: 'modal-patrocinadores-page',
  templateUrl: './modal-patrocinadores.page.html',
  styleUrls: ['./modal-patrocinadores.page.scss'],
})
export class ModalPatrocinadoresPage implements OnInit {

  // Data passed in by componentProps -> parametros
  @Input() listPatrocinadores: string;

  public urlImg = this.urlService.url;
  public imgSemFoto: string = '../../assets/icon/ionic.png';

  constructor(private navParams: NavParams
            , private modalCtrl: ModalController
            , private navController: NavController
            , private urlService: UrlService) {

    console.log(navParams.get('listPatrocinadores'));
  }

  ngOnInit() {}

  public onViewPerfil(cdUsuario: number) {
    this.navController.navigateForward('usuario-tabs/detalhes/usuario/' + cdUsuario);
    this.modalCtrl.dismiss();
  }

  public closeModal() {
    this.modalCtrl.dismiss();
  }
}