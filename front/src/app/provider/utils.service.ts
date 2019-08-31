import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class UtilsService {

  constructor() {}

  public static getBrToEn(valor) {
    valor = (valor != 0) ? ((valor).replace('.', '')).replace(',', '.') : 0;
    return parseFloat(valor);
  }

  getEnToBr(valor) {

  }
}
