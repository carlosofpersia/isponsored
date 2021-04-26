import { Component, OnInit } from '@angular/core';
import { PagSeguroService } from 'src/app/provider/pag-seguro.service';
import { PassIdService } from 'src/app/provider/pass-id.service';
import { CarteiraService } from '../carteira.service';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-nota-fiscal',
  templateUrl: './nota-fiscal.page.html',
  styleUrls: ['./nota-fiscal.page.scss'],
})
export class NotaFiscalPage implements OnInit {

  constructor(
    private navController: NavController,
    private carteiraService: CarteiraService,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService
  ) { }

  ngOnInit() {
  }

  async onGerarNotaFiscal() {

    this.carteiraService.urlService.presentAlert('Atenção!', 'Pagina em desenvolvimento.');
  }

}
