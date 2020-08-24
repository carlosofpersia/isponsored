import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {


  /**
   * @todo carloss, parei aqui!
   * Implementar sessao starage depois!
   */

  public storageDate: any;

  constructor() { }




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


  /*
   * Implementar com localStorage depois!
   * localStorage.removeItem('user_logado');
   * localStorage.setItem('deslogado', 'sim');
   * localStorage.clear();
   * location.reload();
   */


}
