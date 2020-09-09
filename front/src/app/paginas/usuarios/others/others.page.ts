import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { PassIdService } from 'src/app/provider/pass-id.service';

@Component({
  selector: 'app-others',
  templateUrl: './others.page.html',
  styleUrls: ['./others.page.scss'],
})
export class OthersPage implements OnInit {

  constructor(private route: ActivatedRoute,
    private navController: NavController,
    public passIdService: PassIdService,
  ) {
    console.log('OthersPage.constructor');

  }

  ngOnInit() {
    console.log('OthersPage.ngOnInit');

    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {

      let cdUsuario = this.passIdService.getPassId().cdUsuario;
      this.navController.navigateRoot('usuario-tabs/detalhes/usuario/' + cdUsuario);
    }
  }
}
