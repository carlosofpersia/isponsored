import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-esqueci-senha',
  templateUrl: './esqueci-senha.page.html',
  styleUrls: ['./esqueci-senha.page.scss'],
})
export class EsqueciSenhaPage implements OnInit {

  constructor(
    public navController: NavController
  ) { }

  ngOnInit() {
  }


  onVoltar() {
    console.log('onVoltar');
    this.navController.navigateRoot('login');
  }


}
