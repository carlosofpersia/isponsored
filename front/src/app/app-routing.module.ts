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
      loadChildren: () => import('./paginas/home/home.module').then(m => m.HomePageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./paginas/login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'logout',
    loadChildren: () => import('./paginas/login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'carteira',
    loadChildren: () => import('./paginas/carteira/pagamento/pagamento.module').then(m => m.PagamentoPageModule)
  },
  {
    path: 'carteira-saldo',
    loadChildren: () => import('./paginas/carteira/saldo/saldo.module').then(m => m.SaldoPageModule)
  },
  {
    path: 'usuario-tabs',
    loadChildren: () => import('./paginas/usuarios/perfil/tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'usuario-cadastrar',
    loadChildren: () => import('./paginas/usuarios/cadastrar/cadastrar.module').then(m => m.CadastrarPageModule)
  },
  {
    path: 'usuario-editar',
    loadChildren: () => import('./paginas/usuarios/editar/editar.module').then(m => m.EditarPageModule)
  },
  {
    path: 'esqueci-senha',
    loadChildren: () => import('./paginas/usuarios/esqueci-senha/esqueci-senha.module').then(m => m.EsqueciSenhaPageModule)
  },
  {
    path: 'lugares',
    loadChildren: () => import('./paginas/lugares/lugares.module').then(m => m.LugaresPageModule)
  },
  { path: 'empresas-listar',
    loadChildren: () => import('./paginas/empresas/listar/listar.module').then(m => m.ListarPageModule)
  },
  {
    path: 'empresa-tabs',
    loadChildren: () => import('./paginas/empresas/perfil/tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'empresa-cadastrar',
    loadChildren: () => import('./paginas/empresas/cadastrar/cadastrar.module').then( m => m.CadastrarPageModule)
  },
  {
    path: 'contato',
    loadChildren: () => import('./paginas/contato/contato.module').then(m => m.ContatoPageModule)
  },
  {
    path: 'vitrine-loja',
    loadChildren: () => import('./paginas/pedidos/cadastrar/cadastrar.module').then(m => m.CadastrarPageModule)
  },
  {
    path: 'carrinho-compras',
    loadChildren: () => import('./paginas/pedidos/listar/listar.module').then(m => m.ListarPageModule)
  },
  {
    path: 'vitrine-campanhas',
    loadChildren: () => import('./paginas/campanhas/loja/loja.module').then(m => m.LojaPageModule)
  },
  {
    path: 'campanhas-tabs',
    loadChildren: () => import('./paginas/campanhas/tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'servicos',
    loadChildren: () => import('./paginas/servicos/servicos.module').then( m => m.ServicosPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
