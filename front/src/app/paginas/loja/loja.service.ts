import { Injectable } from '@angular/core';
import { UrlService } from 'src/app/provider/url.service';
import { HttpClient } from '@angular/common/http';
import { MapCoordinate, mapCoordinate } from 'src/app/provider/map.types';

@Injectable({
  providedIn: 'root'
})

export class LojaService {


  public params: {
    txCurrentPosition: MapCoordinate,
    empresa: {
      cdEmpresa: number,
      noEmpresa: string,
      imagem: {
        txPath: string
      }
    },
    produto: any,
    cliente: {
      cdUsuario: number
    },
    carteira: {
      vlSaldo: any
    }
    pedido: {
      idTipoPedido: number,
      vlTotalProduto: number,
      vlTotalFrete: number,
      qtde: number,
      hasPedido: boolean,
      formComprar: any[]
    },
    categoria: {
      cdCategoria: number
    },
    isPico: boolean
  };


  constructor(
    public urlService: UrlService,
    public http: HttpClient
  ) { }


  public paramsLojaInit() {

    return this.params = {
      txCurrentPosition: mapCoordinate(0, 0),
      empresa: {
        cdEmpresa: 0,
        noEmpresa: '',
        imagem: {
          txPath: ''
        }
      },
      produto: {},
      cliente: {
        cdUsuario: 0,
      },
      carteira: {
        vlSaldo: 0,
      },
      pedido: {
        idTipoPedido: 2,
        vlTotalProduto: 0,
        vlTotalFrete: 0,
        qtde: 0,
        hasPedido: false,
        formComprar: []
      },
      categoria: {
        cdCategoria: 0,
      },
      isPico: false
    };

  }

}
