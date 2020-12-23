import { Component, OnInit, Input } from '@angular/core';
import { NavParams, ModalController, NavController } from '@ionic/angular';
import { UrlService } from 'src/app/provider/url.service';

@Component({
  selector: 'modal-andamento-frete.page',
  templateUrl: './modal-andamento-frete.page.html',
  styleUrls: ['./modal-andamento-frete.page.scss'],
})
export class ModalAndamentoFretePage implements OnInit {

  // Data passed in by componentProps -> parametros
  @Input() listAndamentoFrete: string;

  public urlImg = this.urlService.url;
  public imgSemFoto: string = '../../assets/icon/ionic.png';

  constructor(private navParams: NavParams
            , private modalCtrl: ModalController
            , private urlService: UrlService) {

    console.log(navParams.get('listAndamentoFrete'));
  }

  ngOnInit() {}

  public closeModal() {
    this.modalCtrl.dismiss();
  }
}