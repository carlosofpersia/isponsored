import { Injectable } from '@angular/core';
import { AlertController, LoadingController } from '@ionic/angular';
import { UrlService } from '../../provider/url.service';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { UtilsService } from '../../provider/utils.service';
import { isNumber } from 'util';
import { Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})

export class CarteiraService {

  public params: any;
  public isReturnSuccess: boolean;

  public pagSeguro: {
    sessionId: string,
    maxInstallmentNoInterest: string,
    maxInstallment: string,
    urlJs: string,
    urlImg: string,
    urlImgSmall: string
  };

  public pagSeguroVlTotalAux: number;

  constructor(
    public urlService: UrlService,
    public http: HttpClient
  ) {
    this.pagSeguroVlTotalAux = 0;
  }

  public validateValorForm: any = {
    pagSeguroVlTotal: [Validators.required],
    nuCnpjCpfNotaFiscal: []
  }

  public validateBoletoForm: any = {
    boletoDocumentoCpf: [Validators.required],
    boletoDtNascimento: [Validators.required],
    boletoTelefone: [Validators.required]
  }

  public validateCreditCardForm: any = {
    creditCardCardNumber: [Validators.required],
    creditCardNome: [Validators.required],
    creditCardDocumentoCpf: [Validators.required],
    creditCardDtMesAnoExp: [Validators.required],
    creditCardCvv: [Validators.required],
    parcela: []
  }

  public onAddRemoverFundos(isAddFundos: boolean, vlTotal: any) {
    console.log('CarteiraService.onAddRemoverFundos');
    vlTotal = (vlTotal !== 'NaN') ? vlTotal : 0;
    vlTotal = UtilsService.getBrToEn(vlTotal);
    if (isAddFundos) {
      const vlTotalAux = vlTotal ? Math.ceil(vlTotal) : 1;
      vlTotal = Math.ceil(vlTotal) + Math.ceil(this.pagSeguroVlTotalAux);
      this.pagSeguroVlTotalAux = vlTotalAux;
    } else {
      if (vlTotal > 1000) {
        vlTotal = vlTotal - 1000;
      } else if (vlTotal > 100 && vlTotal <= 1000) {
        vlTotal = vlTotal - 100;
      } else if (vlTotal > 10 && vlTotal <= 100) {
        vlTotal = (vlTotal - 10) > 10 ? vlTotal - 10 : 0;
      } else {
        vlTotal = (vlTotal > 0) ? (((vlTotal - 10) > 0) ? vlTotal - 10 : 0) : 0;
      }
      this.pagSeguroVlTotalAux = vlTotal;
    }
    const vlTotalRetorno = UtilsService.getEnToBr((vlTotal !== 'NaN') ? vlTotal : 1);
    if (isAddFundos && vlTotal < 10) {
      return this.onAddRemoverFundos(true, vlTotalRetorno);
    }
    return vlTotalRetorno;
  }
}
