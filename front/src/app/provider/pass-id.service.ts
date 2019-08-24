import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PassIdService {

  private passId: any;

  constructor() {}

  public setPassId(data): void {
    this.passId = data;
  }

  public getPassId() {
    return this.passId;
  }
  public isLogin() {
    return (this.passId == undefined) ? false : true;
  }
}
