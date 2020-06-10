import { Component, OnInit, Input } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-modal-telefones',
  templateUrl: './modal-telefones.page.html',
  styleUrls: ['./modal-telefones.page.scss'],
})
export class ModalTelefonesPage implements OnInit {

  // Data passed in by componentProps -> parametros
  @Input() listTelefones: string;

  constructor(private navParams: NavParams, private modalCtrl: ModalController) {
    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('listTelefones'));
  }

  ngOnInit() {
  }

  public onAddTelefone() {
    console.log('onAddTelefone');
  }

  public closeModal() {
    this.modalCtrl.dismiss();
  }
}
