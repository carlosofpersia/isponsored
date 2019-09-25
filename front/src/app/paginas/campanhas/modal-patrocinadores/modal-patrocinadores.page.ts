import { Component, OnInit, Input } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';

@Component({
  selector: 'modal-patrocinadores-page',
  templateUrl: './modal-patrocinadores.page.html',
  styleUrls: ['./modal-patrocinadores.page.scss'],
})
export class ModalPatrocinadoresPage implements OnInit {

  // Data passed in by componentProps -> parametros
  @Input() listPatrocinadores: string;

  constructor(private navParams: NavParams, private modalCtrl: ModalController) {
    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('listPatrocinadores'));
  }

  ngOnInit() {}

  public closeModal() {
    this.modalCtrl.dismiss();
  }
}