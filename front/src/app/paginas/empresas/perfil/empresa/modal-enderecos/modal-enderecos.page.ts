import { Component, OnInit, Input } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';

@Component({
  selector: 'modal-enderecos-page',
  templateUrl: './modal-enderecos.page.html',
  styleUrls: ['./modal-enderecos.page.scss'],
})
export class ModalEnderecosPage implements OnInit {
    s

  // Data passed in by componentProps -> parametros
  @Input() listEnderecos: string;

  constructor(private navParams: NavParams, private modalCtrl: ModalController) {
    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('listEnderecos'));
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