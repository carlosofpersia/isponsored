import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PagSeguroService {

  public pagSeguro: any;

  public vlSaldoLiquido: any;

  // tslint:disable-next-line:member-ordering
  public static statusPagamento = [
    {
      id: 1,
      status: 'Completo',
      descricao: 'Significa que o pagamento já foi concluído e creditado.'
    },
    {
      id: 2,
      status: 'Aprovado',
      descricao: 'O pagamento já foi processado e aprovado..'
    },
    {
      id: 3,
      status: 'Em Análise',
      descricao: 'O pagamento foi iniciado mas está sendo analisado pelo PagSeguro.'
    },
    {
      id: 4,
      status: 'Devolvido',
      descricao: 'O pagamento foi devolvido.'
    },
    {
      id: 5,
      status: 'Cancelado',
      descricao: 'A transação foi cancelada.'
    }
  ];

  // tslint:disable-next-line:member-ordering
  public static tipoPedido = [
    {
      idTipoPedido: 1,
      isSelected: true,
      noTipoPedido: 'Compra rápida'
    },
    {
      idTipoPedido: 2,
      isSelected: false,
      noTipoPedido: 'Campanha Sponsor-ME!'
    }
  ];
}
