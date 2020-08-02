import { Component, OnInit } from '@angular/core';
import { Router, RouterEvent } from '@angular/router';
import { NavController } from '@ionic/angular';

@Component({
  templateUrl: './tabs.page.html',
})

export class TabsPage {

  public isBtnVoltar: boolean = false;

  constructor(
    private navController: NavController
  ) {

    console.log(this.navController);
  }

  public onBtnVoltar (isVisible: boolean) {
    this.isBtnVoltar = isVisible;
  }

  public onVoltar() {
    this.navController.navigateRoot('empresas-listar');
  }
}
