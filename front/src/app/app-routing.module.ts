import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: './paginas/home/home.module#HomePageModule'
  },
  {
    path: 'list',
    loadChildren: './paginas/list/list.module#ListPageModule'
  },
  { path: 'pedidos-cadastrar', loadChildren: './paginas/pedidos/cadastrar/cadastrar.module#CadastrarPageModule' },
  { path: 'login', loadChildren: './paginas/login/login.module#LoginPageModule' },
  { path: 'logout', loadChildren: './paginas/login/login.module#LoginPageModule' },
  { path: 'pedidos', loadChildren: './paginas/pedidos/pedidos.module#PedidosPageModule' },
  { path: 'pedidos-listar', loadChildren: './paginas/pedidos/listar/listar.module#ListarPageModule' },
  { path: 'usuario-cadastrar', loadChildren: './paginas/usuarios/cadastrar/cadastrar.module#CadastrarPageModule' },
  { path: 'esqueci-senha', loadChildren: './paginas/usuarios/esqueci-senha/esqueci-senha.module#EsqueciSenhaPageModule' },

  { path: 'empresas-listar', loadChildren: './paginas/empresas/listar/listar.module#ListarPageModule' },
  { path: 'empresa-tabs', loadChildren: './paginas/empresas/perfil/tabs/tabs.module#TabsPageModule' },
  
  { path: 'pagamento', loadChildren: './paginas/carteira/pagamento/pagamento.module#PagamentoPageModule' },
  { path: 'saldo', loadChildren: './paginas/carteira/saldo/saldo.module#SaldoPageModule' }

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
