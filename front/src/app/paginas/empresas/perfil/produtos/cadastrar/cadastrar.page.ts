import { Component, OnInit } from '@angular/core';
import { EmpresasService } from '../../../empresas.service';
import { PassIdService } from '../../../../../provider/pass-id.service';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
})
export class CadastrarPage implements OnInit {

  constructor(private empresasService: EmpresasService,
    public passIdService: PassIdService,
    private navController: NavController
  ) { }

  ngOnInit() {
  }



  onVoltar() {
    console.log('onVoltar');
    this.navController.navigateRoot('login');
  }

}
