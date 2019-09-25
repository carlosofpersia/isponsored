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
  
  { path: 'vitrine-loja', loadChildren: './paginas/pedidos/cadastrar/cadastrar.module#CadastrarPageModule' },
  { path: 'vitrine-campanhas', loadChildren: './paginas/pedidos/cadastrar/cadastrar.module#CadastrarPageModule' },
  { path: 'vitrine-sponsored', loadChildren: './paginas/pedidos/listar/listar.module#ListarPageModule' },
  { path: 'vitrine-sponsorme', loadChildren: './paginas/pedidos/listar/listar.module#ListarPageModule' },
  
  { path: 'usuario-tabs', loadChildren: './paginas/usuarios/perfil/tabs/tabs.module#TabsPageModule' },
  { path: 'usuario-cadastrar', loadChildren: './paginas/usuarios/cadastrar/cadastrar.module#CadastrarPageModule' },
  { path: 'usuario-editar', loadChildren: './paginas/usuarios/editar/editar.module#EditarPageModule' },
  { path: 'esqueci-senha', loadChildren: './paginas/usuarios/esqueci-senha/esqueci-senha.module#EsqueciSenhaPageModule' },

  { path: 'lugares', loadChildren: './paginas/lugares/lugares.module#LugaresPageModule' },

  { path: 'empresas-listar', loadChildren: './paginas/empresas/listar/listar.module#ListarPageModule' },
  { path: 'empresa-tabs', loadChildren: './paginas/empresas/perfil/tabs/tabs.module#TabsPageModule' },
    
  { path: 'contato', loadChildren: './paginas/contato/contato.module#ContatoPageModule' },  { path: 'campanhas', loadChildren: './paginas/campanhas/campanhas.module#CampanhasPageModule' },
  { path: 'tabs', loadChildren: './paginas/campanhas/tabs/tabs.module#TabsPageModule' },
  { path: 'salva-noix', loadChildren: './paginas/campanhas/salva-noix/salva-noix.module#SalvaNoixPageModule' },
  { path: 'me-salva', loadChildren: './paginas/campanhas/me-salva/me-salva.module#MeSalvaPageModule' },


];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
