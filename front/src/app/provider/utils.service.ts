import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class UtilsService {

  constructor() {}

  public static getBrToEn(valor) {
    
    valor = (valor != 0) ? ((valor).replace('.', '')).replace(',', '.') : 0;
    return parseFloat(valor);
    //return valor.toLocaleString('en-US', { style: 'currency', currency: 'USD', timeZone: 'UTC', minimumFractionDigits: 2 });
  }

  public static getEnToBr(valor) {
    console.log('getEnToBr: ' + valor);
    return valor.toLocaleString('pt-BR', { currency: 'BRL', timeZone: 'UTC', minimumFractionDigits: 2 });
    //return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', timeZone: 'UTC', minimumFractionDigits: 2 });
  }
}
