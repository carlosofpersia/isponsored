import { Component, OnInit, Input, Inject } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-modal-imagens',
  templateUrl: './modal-imagens.component.html',
  styleUrls: ['./modal-imagens.component.scss'],
})
export class ModalImagensComponent implements OnInit {

  // Data passed in by componentProps -> parametros
  @Input() produto: string;
  @Input() urlImagemProduto: string;

  constructor(@Inject(NavParams) public navParams: NavParams, private modalCtrl: ModalController) {
    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('produto'));
    console.log(navParams.get('urlImagemProduto'));
  }

  ngOnInit() {
    console.log(this.navParams);
  }

  public closeModal() {
    this.modalCtrl.dismiss();
  }

}
