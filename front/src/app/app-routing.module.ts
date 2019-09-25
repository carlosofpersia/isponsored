import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  { path: 'home', loadChildren: './paginas/home/home.module#HomePageModule'},
  { path: 'login', loadChildren: './paginas/login/login.module#LoginPageModule' },
  { path: 'logout', loadChildren: './paginas/login/login.module#LoginPageModule' },

  { path: 'carteira', loadChildren: './paginas/carteira/pagamento/pagamento.module#PagamentoPageModule' },
  { path: 'saldo', loadChildren: './paginas/carteira/saldo/saldo.module#SaldoPageModule' },
    
  { path: 'usuario-tabs', loadChildren: './paginas/usuarios/perfil/tabs/tabs.module#TabsPageModule' },
  { path: 'usuario-cadastrar', loadChildren: './paginas/usuarios/cadastrar/cadastrar.module#CadastrarPageModule' },
  { path: 'usuario-editar', loadChildren: './paginas/usuarios/editar/editar.module#EditarPageModule' },
  { path: 'esqueci-senha', loadChildren: './paginas/usuarios/esqueci-senha/esqueci-senha.module#EsqueciSenhaPageModule' },

  { path: 'lugares', loadChildren: './paginas/lugares/lugares.module#LugaresPageModule' },

  { path: 'empresas-listar', loadChildren: './paginas/empresas/listar/listar.module#ListarPageModule' },
  { path: 'empresa-tabs', loadChildren: './paginas/empresas/perfil/tabs/tabs.module#TabsPageModule' },
    
  { path: 'contato', loadChildren: './paginas/contato/contato.module#ContatoPageModule' },

  { path: 'vitrine-loja', loadChildren: './paginas/pedidos/cadastrar/cadastrar.module#CadastrarPageModule' },
  { path: 'carrinho-compras', loadChildren: './paginas/pedidos/listar/listar.module#ListarPageModule' },
  
  { path: 'vitrine-campanhas', loadChildren: './paginas/pedidos/cadastrar/cadastrar.module#CadastrarPageModule' },
  { path: 'campanhas-tabs', loadChildren: './paginas/campanhas/tabs/tabs.module#TabsPageModule' },

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
