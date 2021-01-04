import { Component, OnInit, Input, Inject } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-modal-imagens',
  templateUrl: './modal-imagens.component.html',
  styleUrls: ['./modal-imagens.component.scss'],
})
export class ModalImagensComponent implements OnInit {

  // Data passed in by componentProps -> parametros
  @Input() produto: any;
  @Input() img: any;
  @Input() urlImagemProduto: string;

  public imageTime: string;
  public static forceSrcImage: string;

  constructor(@Inject(NavParams) public navParams: NavParams, private modalCtrl: ModalController) {

    console.log('constructor');
    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('produto'));
    console.log(navParams.get('img'));
    console.log(navParams.get('urlImagemProduto'));
    this.imageTime = '';
  }

  ngOnInit() {
    console.log('ngOnInit');
    console.log(this.img.txPath);
    this.imageTime = this.urlImagemProduto + this.img.txPath;
    console.log(this.imageTime);
    console.log(this.navParams);
  }

  ngAfterViewInit() {
    console.log('ngAfterViewInit');
    ModalImagensComponent.forceSrcImage = this.imageTime;
    let objInterval = setInterval(function () {
      let imgProduto: any = document.getElementsByClassName("imagem_produto");
      if (!!document.getElementsByClassName('img_ok') === true) {
        clearInterval(objInterval);
      }
      for (let e of imgProduto) {
        let dateNow = new Date();
        e.setAttribute('class', 'img_ok imagem_produto md hydrated');
        e.src = ModalImagensComponent.forceSrcImage + '?time=' + dateNow.getTime();
        console.log(e.src);
      }
    }, 500);
    setTimeout(function () {
      clearInterval(objInterval);
    }, 3000);
  }

  ngOnDestroy() {
    console.log('ngOnDestroy');
  }

  public closeModal() {
    this.modalCtrl.dismiss();
  }

}
