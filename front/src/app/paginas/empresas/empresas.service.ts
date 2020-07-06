import { Injectable } from '@angular/core';
import { AlertController, LoadingController } from '@ionic/angular';
import { UrlService } from '../../provider/url.service';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

import {Validators} from '@angular/forms';

@Injectable({
  providedIn: 'root'
})

export class EmpresasService {

  public params: any;
  public isReturnSuccess: boolean;


  public listProdutos: any; 
  public produto: any = {
    cdProduto: '',
    noProduto: '',
    vlProduto: '',
    vlPromo: '',
    vlFrete: '',
    txResumo: '',
    txDescricao: '',
    nuEstoque: '',
    isDestaque: false,
    isAtivo: false,
    arrCategorias: [],
    arrImagem: [],
    cdPedidoFormaCompra: '',
    noPedidoFormaCompra: ''
  };

  public validateProdutoForm: any = {
    cdProduto: [Validators.required],
    noProduto: ['', Validators.compose([Validators.required
                  , Validators.minLength(3)
                  , Validators.maxLength(80)
                  , Validators.pattern('[a-zA-Z0-9-+! ]*')])],
    vlProduto: ['', Validators.required],
    vlPromo: [],
    vlFrete: [],
    txResumo: ['', Validators.compose([Validators.required
                 , Validators.minLength(3)
                 , Validators.maxLength(140)
                 , Validators.pattern('[a-zA-Z0-9-+! ]*')])],
    txDescricao: ['', Validators.compose([Validators.minLength(3)
                    , Validators.maxLength(255)
                    , Validators.pattern('[a-zA-Z0-9-+! ]*')])],
    nuEstoque: [Validators.required],
    isDestaque: [],
    isAtivo: [],
    arrCategorias: [],
    arrImagem: [],
    cdPedidoFormaCompra: [Validators.required],
  }

  constructor(
    public urlService: UrlService,
    public http: HttpClient
  ) {}


  public initProduto() {
      this.produto = {};
      this.produto.cdProduto = '';
      this.produto.noProduto = '';
      this.produto.vlProduto = '';
      this.produto.vlPromo = '';
      this.produto.vlFrete = '';
      this.produto.txResumo = '';
      this.produto.txDescricao = '';
      this.produto.nuEstoque = '';
      this.produto.isDestaque = false;
      this.produto.isAtivo = false;
      this.produto.arrCategorias = [];
      this.produto.arrImagem = [];
      this.produto.cdPedidoFormaCompra = '';
      this.produto.noPedidoFormaCompra = '';
      return this.produto;
  }
}
