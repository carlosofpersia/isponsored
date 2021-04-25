import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class UtilsService {

  constructor() {}

  public static getBrToEn(valor: any): number {
    valor = (valor !== 0) ? ((valor).replace('.', '')).replace(',', '.') : 0;
    return parseFloat(valor);
    // return valor.toLocaleString('en-US', { style: 'currency', currency: 'USD', timeZone: 'UTC', minimumFractionDigits: 2 });
  }

  public static getEnToBr(valor: any): any {
    try {
      // return valor.toLocaleString('pt-BR', { currency: 'BRL', timeZone: 'UTC', minimumFractionDigits: 2 });
      const rsValor: any = (parseFloat(valor)).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });
      return ((rsValor.trim()).substring(3));

    } catch (e) {
      return e​.name === 'RangeError';
    }
  }

  /**
   * https://gist.github.com/joaohcrangel/8bd48bcc40b9db63bef7201143303937
   */
  public static isValidCPF( valor: any ):Boolean {
    let sum: number;
    let rest: number;
    sum = 0;
    if (valor === '00000000000') {
      return false;
    }

    for (let i = 1; i <= 9; i++) {
      sum = sum + parseInt ( valor.substring( i - 1, i), 0) * (11 - i);
    }
    rest = (sum * 10) % 11;

    if ((rest === 10) || (rest === 11))  {
      rest = 0;
    }
    if (rest !== parseInt(valor.substring(9, 10), 0) ) {
      return false;
    }
    sum = 0;
    for (let i = 1; i <= 10; i++) {
      sum = sum + parseInt(valor.substring( i - 1, i), 0) * (12 - i);
    }
    rest = (sum * 10) % 11;

    if ((rest === 10) || (rest === 11))  {
      rest = 0;
    }
    if (rest !== parseInt(valor.substring(10, 11), 0) ) {
      return false;
    }
    return true;
  }
}
