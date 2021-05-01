import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PagSeguroService {

  public pagSeguro: any = {
    cdEmpresa: 0,
    servico: {
      isBarcode: false,
      isLoja: false,
      isCarteira: true,
    },
    vlSaldoLiquidoBr: 0,
    isActive: false,
    vlTotal: 0,
    vlTotalAux: 0,
    vlTotalFrete: 0,
    vlTotalSaldoFundos: 0,
    listProdutos: [],
    listProdutosBarcode: [],
    debito: {},
    boleto: {
      isActive: false,
      code: '',
      documentoCpf: '',
      dtNascimento: '',
      telefone: ''
    },
    creditCard: {
      cdUsuarioLogado: 0,
      isActive: true,
      cardNumber: '',
      nome: '',
      documentoCpf: '',
      dtMesAnoExp: '',
      cvv: '',
      token: '',
      hash: '',
      parcelas: {
        installmentAmount: 0,
        interestFree: false,
        quantity: 0,
        totalAmount: 0
      },
      configs: {
        bandeirasAceitas: [],
        installments: [],
        brand: {
          isActive: false,
          name: 'Cartão',
          image: '',
          bin: '',
          cvvSize: 0,
          expirable: false,
          validationAlgorithm: ''
        }
      }
    }
  };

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

  public cleanAndInit(isResume: boolean) {
    console.log('pag-seguro.service.cleanAndInit');

    if (isResume) {
      this.pagSeguro.creditCard.configs.installments = [];
      this.pagSeguro.creditCard.configs.brand.isActive = false;
      this.pagSeguro.creditCard.configs.brand.name = 'Cartão';
      return;
    }
    const vlTotal = this.pagSeguro.vlTotal;
    const date: Date = new Date(Date.now());

    this.pagSeguro.debito = {};

    this.pagSeguro.boleto = {
      isActive: false,
      code: '',
      documentoCpf: '',
      dtNascimento: date.toISOString(),
      telefone: ''
    };

    this.pagSeguro.creditCard = {
      cdUsuarioLogado: 0,
      isActive: false,
      cardNumber: '',
      nome: '',
      documentoCpf: '',
      dtMesAnoExp: date.toISOString(),
      cvv: '',
      token: '',
      hash: '',
    };

    this.pagSeguro.creditCard.parcelas = {
      installmentAmount: 0,
      interestFree: false,
      quantity: 0,
      totalAmount: 0
    };

    this.pagSeguro.creditCard.configs = {}
    this.pagSeguro.creditCard.configs.installments = [];
    this.pagSeguro.creditCard.configs.bandeirasAceitas = [];
    this.pagSeguro.creditCard.configs.brand = {
      isActive: false,
      name: 'Cartão',
      image: '',
      bin: '',
      cvvSize: 0,
      expirable: false,
      validationAlgorithm: ''
    }
  }
}
