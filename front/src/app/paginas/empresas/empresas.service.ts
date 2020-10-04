import { Injectable } from '@angular/core';
import { UrlService } from '../../provider/url.service';
import { HttpClient } from '@angular/common/http';

import {Validators} from '@angular/forms';

@Injectable({
  providedIn: 'root'
})

export class EmpresasService {

  public params: any;
  public isReturnSuccess: boolean;

  public objEmpresa: any = {
    cdEmpresa: '',
    cdUsuario: '',
    noFantasia: '',
    noRazaoSocial: '',
    nuCnpjCpf: '',
    txInscricao: '',
    dsEmailXml: '',
    isDiretor: false,
    txCurrentPosition: '',
    nuTelefone: '',
    endereco: {
      postalCode: '',
      street: '',
      number: '',
      complement: '',
      district: '',
      city: '',
      state: '',
      country: '',
    }
  };

  public listProdutos: any[] = []; 

  public objProduto: any = {
    cdProduto: '',
    nuCodigo: '',
    noProduto: '',
    vlProduto: '',
    vlPromocional: '',
    vlFrete: '',
    txResumo: '',
    txDescricao: '',
    nuEstoque: '',
    isDestaque: false,
    isAtivo: false,
    arrCategorias: [],
    arrImagem: [],
    cdPedidoFormaCompra: 0,
    noPedidoFormaCompra: ''
  };

  public validateProdutoForm: any = {
    cdProduto: [Validators.required],
    nuCodigo: [Validators.required],
    noProduto: ['', Validators.compose([Validators.required
                  , Validators.minLength(3)
                  , Validators.maxLength(80)
                  , Validators.pattern('.+')])],
    vlProduto: ['', Validators.required],
    vlPromocional: [],
    vlFrete: [],
    txResumo: ['', Validators.compose([Validators.required
                 , Validators.minLength(3)
                 , Validators.maxLength(140)
                 , Validators.pattern('.+')])],
    txDescricao: ['', Validators.compose([Validators.minLength(3)
                    , Validators.maxLength(255)
                    , Validators.pattern('.+')])],
    nuEstoque: [Validators.required],
    isDestaque: [],
    isAtivo: [],
    arrCategorias: [],
    arrImagem: [],
    cdPedidoFormaCompra: [Validators.required],
  }

  public validateEmpresaForm: any = {
    noFantasia: [Validators.required],
    noRazaoSocial: [Validators.required],
    nuCnpjCpf: [Validators.required],
    nuTelefone: [Validators.required],
    txInscricao: [],
    dsEmailXml: [],
    isDiretor: [],
    txCurrentPosition: [Validators.required],
    enderecoPostalCode: [Validators.required],
    enderecoStreet: [Validators.required],
    enderecoNumber: [Validators.required],
    enderecoComplement: [Validators.required],
    enderecoDistrict: [Validators.required],
    enderecoCity: [Validators.required],
    enderecoState: [Validators.required],
    enderecoCountry: [Validators.required]
  }

  constructor(
    public urlService: UrlService,
    public http: HttpClient
  ) {}

  public initProduto() {
      this.objProduto.cdProduto = '';
      this.objProduto.nuCodigo = '';
      this.objProduto.noProduto = '';
      this.objProduto.vlProduto = '';
      this.objProduto.vlPromocional = '';
      this.objProduto.vlFrete = '';
      this.objProduto.txResumo = '';
      this.objProduto.txDescricao = '';
      this.objProduto.nuEstoque = '';
      this.objProduto.isDestaque = false;
      this.objProduto.isAtivo = false;
      this.objProduto.arrCategorias = [];
      this.objProduto.arrImagem = [];
      this.objProduto.cdPedidoFormaCompra = 0;
      this.objProduto.noPedidoFormaCompra = '';
      return this.objProduto;
  }
}
