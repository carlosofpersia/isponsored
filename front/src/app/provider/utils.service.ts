import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class UtilsService {

  constructor() { }

  getBrToEn(valor) {
    return parseFloat(((valor).replace('.', '')).replace(',', '.'));
  }

  getEnToBr(valor) {

  }
}
