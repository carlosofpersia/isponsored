import { Injectable } from '@angular/core';
import { UrlService } from '../../provider/url.service';
import { HttpClient } from '@angular/common/http';

import { Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})

export class EmpresasService {

  public params: any = {};
  public isReturnSuccess: boolean;

  public objEmpresa = {
    cdEmpresa: 0,
    noRazaoSocial: '',
    noFantasia: '',
    nuCnpjCpf: '',
    cdUsuario: 0,
    noUsuario: '',
    nuPrazoMaximo: 0,
    vlMinimo: 0.0,
    txResumo: '',
    txDescricao: '',
    isDiretor: false,
    nuOrdem: '',
    isAtivo: false,
    txCurrentPosition: '',
    nuTelefoneCompleto: ''
  };

  public listProdutos: any[] = [];

  public objProduto: any = {
    cdProduto: '',
    nuCodigo: '',
    noProduto: '',
    nuNcm: '',
    nuCodigoBarras: '',
    vlProduto: '',
    vlPromocional: '',
    vlFrete: '',
    vlEntradaMinima: '',
    txResumo: '',
    txDescricao: '',
    nuEstoque: '',
    isDestaque: false,
    txEmailOnlyUser: '',
    isAtivo: false,
    arrCategorias: [],
    arrImagem: [],
    cdPedidoFormaCompra: 0,
    noPedidoFormaCompra: '',
    cdTipoProduto: 0,
    noTipoProduto: ''
  };

  public validateProdutoForm: any = {
    cdProduto: [Validators.required],
    nuCodigo: [Validators.required],
    noProduto: ['', Validators.compose([Validators.required
      , Validators.minLength(3)
      , Validators.maxLength(80)
      , Validators.pattern('.+')])],
    nuNcm: [],
    nuCodigoBarras: [],
    vlProduto: ['', Validators.required],
    vlPromocional: [],
    vlFrete: [],
    vlEntradaMinima: [],
    txResumo: ['', Validators.compose([Validators.required
      , Validators.minLength(3)
      , Validators.maxLength(140)
      , Validators.pattern('.+')])],
    txDescricao: ['', Validators.compose([Validators.minLength(3)
      , Validators.maxLength(255)
      , Validators.pattern('.+')])],
    nuEstoque: [Validators.required],
    isDestaque: [],
    txEmailOnlyUser: [],
    isAtivo: [],
    arrCategorias: [],
    arrImagem: [],
    cdPedidoFormaCompra: [Validators.required],
    cdTipoProduto: [Validators.required],
  }

  public validateEmpresaForm: any = {
    noFantasia: [Validators.required],
    noRazaoSocial: [Validators.required],
    nuCnpjCpf: [Validators.required],
    txResumo: [],
    txDescricao: [],
    isAtivo: []
  }

  constructor(
    public urlService: UrlService,
    public http: HttpClient
  ) { }

  createTelefoneFormGroup(data: any, formBuilder: any) {
    console.log('createTelefoneFormGroup');
    console.log(data);
    if (data == undefined || data == null) {
      data = {
        cdTelefone: '',
        txDdd: '',
        txTelefone: '',
        txTelefoneFull: '',
        isNew: true
      }
    }
    console.log(data);
    return formBuilder.group({
      cdTelefone: [data.cdTelefone],
      txDdd: [data.txDdd],
      txTelefone: [data.txTelefone],
      txTelefoneFull: [data.txDdd + data.txTelefone, Validators.required],
      isNew: data.isNew
    });
  }

  createEnderecoFormGroup(data: any, formBuilder: any) {
    console.log('createEnderecoFormGroup');
    console.log(data);
    if (data == undefined || data == null) {
      data = {
        cdEndereco: '',
        txCurrentPosition: '',
        enderecoPostalCode: '',
        enderecoStreet: '',
        enderecoNumber: '',
        enderecoComplement: '',
        enderecoDistrict: '',
        enderecoCity: '',
        enderecoState: '',
        enderecoCountry: '',
        isNew: true
      }
    }
    return formBuilder.group({
      cdEndereco: [data.cdEndereco],
      txCurrentPosition: [data.txCurrentPosition, Validators.required],
      enderecoPostalCode: [data.nuCep, Validators.required],
      enderecoStreet: [data.txEndereco, Validators.required],
      enderecoNumber: [data.txNumero, Validators.required],
      enderecoComplement: [data.txComplemento],
      enderecoDistrict: [data.txBairro, Validators.required],
      enderecoCity: [data.txCidade, Validators.required],
      enderecoState: [data.txUf, Validators.required],
      enderecoCountry: [data.txPais, Validators.required],
      enderecoSmallStreet: [data.txEnderecoResumido],
      isEnvioCorreios: [data.isEnvioCorreios],
      isNew: [data.isNew]
    });
  }

  public initProduto() {
    this.objProduto.cdProduto = '';
    this.objProduto.nuCodigo = '';
    this.objProduto.noProduto = '';
    this.objProduto.nuNcm = '';
    this.objProduto.nuCodigoBarras = '';
    this.objProduto.vlProduto = '';
    this.objProduto.vlPromocional = '';
    this.objProduto.vlFrete = '';
    this.objProduto.vlEntradaMinima = '';
    this.objProduto.txResumo = '';
    this.objProduto.txDescricao = '';
    this.objProduto.nuEstoque = '';
    this.objProduto.isDestaque = false;
    this.objProduto.txEmailOnlyUser = '';
    this.objProduto.isAtivo = false;
    this.objProduto.arrCategorias = [];
    this.objProduto.arrImagem = [];
    this.objProduto.cdPedidoFormaCompra = 0;
    this.objProduto.noPedidoFormaCompra = '';
    this.objProduto.cdTipoProduto = 0;
    this.objProduto.noTipoProduto = '';
    return this.objProduto;
  }
}
