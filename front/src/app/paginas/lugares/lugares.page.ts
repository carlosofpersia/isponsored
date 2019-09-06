import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-lugares',
  templateUrl: './lugares.page.html',
  styleUrls: ['./lugares.page.scss'],
})
export class LugaresPage implements OnInit {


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
