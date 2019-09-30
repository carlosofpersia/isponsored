import { Component, OnInit, Input, Inject } from '@angular/core';
import { ModalController, NavParams } from '@ionic/angular';

@Component({
  selector: 'modal-produtos-page',
  templateUrl: './modal-produtos.page.html',
  styleUrls: ['./modal-produtos.page.scss'],
})
export class ModalProdutosPage implements OnInit {

  // Data passed in by componentProps -> parametros
  @Input() listProdutos: string;

  constructor(@Inject(NavParams) public navParams: NavParams, private modalCtrl: ModalController) {
    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('listProdutos'));
  }

  ngOnInit() {
    console.log(this.navParams.data);
  }

  public closeModal() {
    this.modalCtrl.dismiss();
  }
}