import { Component, OnInit } from '@angular/core';
import { NavController, LoadingController } from '@ionic/angular';
import { UrlService } from '../../provider/url.service';
import { HttpClient, HttpParams } from '@angular/common/http';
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

  constructor(public http: HttpClient,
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
    if (noRota === 'logout') {
      this.onLogout();
    }
  }

  ngOnInit() {}

  async onLogin() {

    let isSuccess = true;
    if ((this.email === undefined || this.email === '')
      || (this.password === undefined || this.password === '')
    ) {
      isSuccess = false;
      return this.urlService.presentAlert('Atenção!', 'Preencha todos os campos.');
    }

    if ( this.password.length < 6 ) {
      isSuccess = false;
      return this.urlService.presentAlert('Atenção!', 'Senha com problemas!');
    }

    if ((/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/).test(this.email) === false) {
      isSuccess = false;
      return this.urlService.presentAlert('Atenção!', 'E-mail inválido.');
    }

    if (isSuccess) {
      this.urlService.exibirLoading('Verificando Login...');
      const url: string = this.urlService.getUrl() + 'auth/usuario/login';
      const params = {email: this.email, password: this.password};
      this.http.post(url, params).subscribe(
        (data: any) => {
          this.urlService.fecharLoding();
          if (data.success === true) {
            if (data.data.isAtivo) {

              console.log(data);

              /*
               * User localStorage
               * Implementar depois. e colocar a questao no
               * AppComponents app.componentes para ele resolver no inicio, como se fosse um bootstrap.
               * Fazendo a sessao o usuario nao precisa ficar autenticando todo tempo.
               *
               * if( localStorage.getItem('deslogado') === 'sim' ) {
               * localStorage.setItem('deslogado', 'nao');
               * location.reload();
               * }
               * if( localStorage.getItem('user_logado') != null) {
               * console.log('autenticacao');
               // this.autenticar();
               * this.navController.navigateForward('home');
               * }
               *
               *
               localStorage.setItem('userData', data.data);
               this.hasSessaoAtiva();
               */

              this.passIdService.setPassId(data.data);
              this.pagSeguroService.vlSaldoLiquido = data.data.vlSaldo.vlSaldoLiquido;
              this.navController.navigateBack('home');
            } else {
              this.initDefault();
              this.urlService.presentAlert('Atenção!', 'Usuário Bloqueado. Resete a senha para voltar em \"Esqueci senha\"!');
            }
          } else {
            this.initDefault();
            this.urlService.presentAlert('Atenção!', data.message + '.');
          }
        }, (error: any) => {
          this.initDefault();
          this.urlService.presentAlert('Erro FATAL!', error);
        }, () => {});
    }
  }

  /* Implementar depois a localStorage para um melhor manuseamento do tempo da sessao
  hasSessaoAtiva() {
    this.passIdService.setPassId(localStorage.getItem('userData'));
  }
  */

  public onLogout() {

    /*
     * Implementar com localStorage depois!
     * localStorage.removeItem('user_logado');
     * localStorage.setItem('deslogado', 'sim');
     * localStorage.clear();
     * location.reload();
     */

    this.initDefault();
    this.navController.navigateRoot('login');
    // location.reload();
  }

  public onCriarConta() {
    this.navController.navigateRoot('usuario-cadastrar');
  }

  public onEsqueciSenha() {
    this.navController.navigateRoot('esqueci-senha');
  }

  private initDefault() {
    this.passIdService.setPassId(null);
    this.pagSeguroService.vlSaldoLiquido = 0;
  }
}
