import { Component, OnInit } from '@angular/core';
import { NavController, LoadingController } from '@ionic/angular';
import { UrlService } from '../../provider/url.service';
import { map } from 'rxjs/operators';
import { Http } from '@angular/http';
import { PassIdService } from '../../provider/pass-id.service';
import { Router } from '@angular/router';
import { PagSeguroService } from '../../provider/pag-seguro.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  email: string;
  password: string;
  href: string;

  constructor(public http: Http,
              public urlService: UrlService,
              public navController: NavController,
              public loading: LoadingController,
              private passIdService: PassIdService,
              private pagSeguroService: PagSeguroService,
              private router: Router) {
    this.email = 'c26377573866200400986@sandbox.pagseguro.com.br';
    this.password = 'skater';

    this.href = this.router.url;
    const noRota = (this.router.url).substr(1, (this.router.url).length);
    console.log(noRota);
    if (noRota === 'logout') {
      this.onLogout();
    }
  }

  ngOnInit() {
  }

  async onLogin() {

    let isSuccess = true;
    if ((this.email == undefined || this.email == '')
      || (this.password == undefined || this.password == '')
    ) {
      isSuccess = false;
      return this.urlService.presentAlert('Atenção!', 'Preencha todos os campos.');
    }

    if ((/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/).test(this.email) === false) {
      isSuccess = false;
      return this.urlService.presentAlert('Atenção!', 'E-mail inválido.');
    }

    if (isSuccess) {
      this.urlService.exibirLoading("Verificando Login...");
      const url: string = this.urlService.getUrl() + '/auth/usuario/login';
      // url = url + '?email=' + this.email;
      // url = url + '&password=' + this.password;

    const params = {email: this.email, password: this.password};

      this.http.post(url, params)
        .pipe(map(res => res.json()))
        .subscribe(
          data => {
            this.urlService.fecharLoding();
            if (data.success === true) {
              console.log(data.data.isAtivo);
              console.log(data);
              if (data.data.isAtivo) {
                this.passIdService.setPassId(data.data);

                this.pagSeguroService.vlSaldoLiquido = data.data.vlSaldo.vlSaldoLiquido;
                console.log(this.pagSeguroService.vlSaldoLiquido);

                this.navController.navigateBack('home');
              } else {
                this.urlService.presentAlert('Atenção!', 'Usuário Bloqueado.');
              }
            } else {
              this.urlService.presentAlert('Atenção!', data.result.message + '.');
            }
          });
    }

  }

  public onLogout() {
    this.passIdService.setPassId(null);
    this.navController.navigateRoot('login');
  }

  public onCriarConta() {
    this.navController.navigateRoot('usuario-cadastrar');
  }

  public onEsqueciSenha() {
    this.navController.navigateRoot('esqueci-senha');
  }
}
