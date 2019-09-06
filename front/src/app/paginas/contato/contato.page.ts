import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-contato',
  templateUrl: './contato.page.html',
  styleUrls: ['./contato.page.scss'],
})
export class ContatoPage implements OnInit {


  constructor(
    public navController: NavController
  ) { }

  ngOnInit() {
  }

/*
  onVoltar() {
    console.log('onVoltar');
    this.navController.navigateRoot('home');
  }
*/
}
