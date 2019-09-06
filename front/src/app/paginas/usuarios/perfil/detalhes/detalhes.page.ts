import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { UrlService } from '../../../../provider/url.service';
import { Http } from '@angular/http';

@Component({
  selector: 'app-detalhes',
  templateUrl: './detalhes.page.html',
  styleUrls: ['./detalhes.page.scss'],
})
export class DetalhesPage implements OnInit {

  constructor(
    public navController: NavController,
    public urlService: UrlService,
    public http: Http
  ) { }

  ngOnInit() {
  }

  public onEdit() {
    console.log('onEdit');
    this.navController.navigateForward('usuario-editar');
  }

}
