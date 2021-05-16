import { Component, OnInit } from '@angular/core';
import { NavController, LoadingController } from '@ionic/angular';
import { UrlService } from '../../provider/url.service';
import { HttpClient, HttpParams } from '@angular/common/http';
import { PassIdService } from '../../provider/pass-id.service';
import { Router } from '@angular/router';
import { PagSeguroService } from '../../provider/pag-seguro.service';
import { FormGroup, FormBuilder } from '@angular/forms';
import { UsuariosService } from 'src/app/provider/usuarios.service';
import { DataService } from 'src/app/provider/data.service';

import { GooglePlus } from '@ionic-native/google-plus/ngx';
import { Facebook, FacebookLoginResponse } from '@ionic-native/facebook/ngx';


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  public urlFull: any = this.urlService.getUrl();

  private href: string;
  public usuario: {
    txEmail: string,
    txSenha: string
  } = {
      txEmail: '',
      txSenha: ''
    };

  public submitted = false;
  public usuarioForm: any;
  public registerForm: FormGroup;

  constructor(public http: HttpClient,
    private googlePlus: GooglePlus,
    private fb: Facebook,
    private urlService: UrlService,
    private navController: NavController,
    private loading: LoadingController,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService,
    private router: Router,
    private usuarioService: UsuariosService,
    private formBuilder: FormBuilder,
    private dataService: DataService) {

    /*
this.usuario.txEmail = 'c26377573866200400986@sandbox.pagseguro.com.br';
this.usuario.txSenha = 'skater';
*/

    this.href = this.router.url;
    const noRota = (this.router.url).substr(1, (this.router.url).length);
    if (noRota === 'logout') {
      this.onLogout();
    }
  }

  ngOnInit() {
    this.registerForm = this.formBuilder.group(this.usuarioService.validateLoginForm);
  }

  async onLogin($event: any) {
    console.log('onLogin');
    this.submitted = true;
    this.usuarioForm = this.registerForm.controls;
    if (!this.registerForm.valid) {
      return this.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }

    this.urlService.exibirLoading('Verificando Login...');
    const url: string = this.urlService.getUrl() + 'api-login/usuario/login';
    const params: any = { email: this.usuarioForm.txEmail.value, password: this.usuarioForm.txSenha.value };
    this.http.post(url, params).subscribe(
      (data: any) => {
        if (data.success === true) {
          this.submitted = false;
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
        this.urlService.presentAlert('Erro FATAL!', error.message);
        this.urlService.fecharLoding();
      }, () => {
        this.urlService.fecharLoding();
      });
  }

  /* Implementar depois a localStorage para um melhor manuseamento do tempo da sessao
  hasSessaoAtiva() {
    this.passIdService.setPassId(localStorage.getItem('userData'));
  }
  */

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


  async doGoogleLogin() {

    this.urlService.exibirLoading('Verificando Login...');

    this.googlePlus.login({

      'scopes': '', // optional, space-separated list of scopes, If not included or empty, defaults to `profile` and `email`.
      'webClientId': '893382642963-muc5ntam3qiihoncqvmq7clg7k0hubs2.apps.googleusercontent.com', // optional clientId of your Web application from Credentials settings of your project - On Android, this MUST be included to get an idToken. On iOS, it is not required.
      'offline': true // Optional, but requires the webClientId - if set to true the plugin will also return a serverAuthCode, which can be used to grant offline access to a non-Google server

    }).then((params: any) => {

      console.log(params);
      const url: string = this.urlService.getUrl() + 'api-login/usuario/google';
      this.http.post(url, params).subscribe(
        (data: any) => {
          if (data.success === true) {
            this.submitted = false;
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
          this.urlService.presentAlert('Erro FATAL!', error.message);
          this.urlService.fecharLoding();
        }, () => {
          this.urlService.fecharLoding();
        });

    }).catch((error: any) => {
      console.log('catch');
      this.urlService.presentAlert('Catch!', error.message);
      this.urlService.fecharLoding();;
    }).finally(() => {
      console.log('finally');
      this.urlService.fecharLoding();;
    });
  }

  doFacebookLogin() {
    // this.urlService.presentAlert('Atenção!', "Em construção!");

    let permissions = new Array<string>();

    //the permissions your facebook app needs from the user
    permissions = ["public_profile", "email"];

    this.fb.login(permissions)
      .then((response: any) => {
        let userId = response.authResponse.userID;

        //Getting name and gender properties
        this.fb.api("/me?fields=name,email", permissions)
          .then((user: any) => {
            user.picture = "https://graph.facebook.com/" + userId + "/picture?type=large";

            console.log(user);

            const url: string = this.urlService.getUrl() + 'api-login/usuario/facebook';
            this.http.post(url, user).subscribe(
              (data: any) => {

                console.log(data);
                this.urlService.presentAlert('Atenção', 'Bora porra - facebook!');
              });


            //now we have the users info, let's save it in the NativeStorage
            /*
            this.nativeStorage.setItem('facebook_user', {
                name: user.name,
                email: user.email,
                picture: user.picture
              })
              .then(() => {
                // this.router.navigate(["/user"]);
                this.urlService.fecharLoding();
              }, error => {
                console.log(error);
                this.urlService.fecharLoding();
              });
              */
            this.urlService.fecharLoding();
          });
      }, (error: any) => {
        this.urlService.presentAlert('Error!', 'Fudeu - facebook!');
        this.urlService.presentAlert('Error!', error);
        this.urlService.fecharLoding();
      }).catch((error: any) => {
        console.log('catch');
        this.urlService.presentAlert('Catch!', 'Fudeu - facebook!');
        this.urlService.presentAlert('Catch!', error);
        this.urlService.fecharLoding();;
      }).finally(() => {
        console.log('finally');
        this.urlService.fecharLoding();;
      });

  }



  public onLogout() {

    /*
     * Implementar com localStorage depois!
     * localStorage.removeItem('user_logado');
     * localStorage.setItem('deslogado', 'sim');
     * localStorage.clear();
     * location.reload();
     */

    this.initDefault();

    this.googlePlus.logout().then((res: any) => {
      //user logged out so we will remove him from the NativeStorage

      // this.nativeStorage.remove('google_user');
      // this.router.navigate(["/login"]);


    }, (err: any) => {
      console.log(err);
    });

    this.fb.logout()
      .then(res => {
        //user logged out so we will remove him from the NativeStorage
        // this.nativeStorage.remove('facebook_user');
        // this.router.navigate(["/login"]);
      }, error => {
        console.log(error);
      });


    this.navController.navigateRoot('login');
    // location.reload();
  }

}
