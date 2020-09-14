import { AbstractControl, Validators } from '@angular/forms';

export class ValidacoesFormService {

  static maiorQue18Anos(controle: AbstractControl) {
    const nascimento = controle.value;
    const [ano, mes, dia] = nascimento.split('-');
    const hoje = new Date();
    const dataNascimento = new Date(ano, mes, dia, 0, 0, 0);
    const tempoParaTeste = 1000 * 60 * 60 * 24 * 365 * 18; //18 anos em mili segundos...

    if (hoje.getTime() - dataNascimento.getTime() >= tempoParaTeste)
      return null;

    return { menorDeIdade: true };
  }

  static senhasCombinam(controle: AbstractControl) {
    let senha = controle.get('txSenha').value;
    let confirmarSenha = controle.get('txResenha').value;
    if (senha === confirmarSenha) return null;
    controle.get('txResenha').setErrors({ inputSenhasNaoCoincidem: true });
  }

  static validEmail(controle: AbstractControl) {
    const txEmail = controle.get('txEmail').value;
    if ((/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/).test(txEmail) === false) {
      controle.get('txResenha').setErrors({ inputEmailInvalido: true });
    }
  }

  static validCpf(controle: AbstractControl) {
    let cpf = controle.get('nuCpf').value;
    cpf = cpf.replace(/[^0-9]*/g, '');

    if( cpf === '' ) {
      return null;
    }

    let soma: number = 0;
    let resto: number;
    let valido: boolean;

    const regex = new RegExp('[0-9]{11}');

    if (
      cpf === '00000000000' ||
      cpf === '11111111111' ||
      cpf === '22222222222' ||
      cpf === '33333333333' ||
      cpf === '44444444444' ||
      cpf === '55555555555' ||
      cpf === '66666666666' ||
      cpf === '77777777777' ||
      cpf === '88888888888' ||
      cpf === '99999999999' ||
      !regex.test(cpf)
    ) {
      valido = false;
    } else {
      for (let i = 1; i <= 9; i++)
        soma = soma + parseInt(cpf.substring(i - 1, i)) * (11 - i);
      resto = (soma * 10) % 11;

      if (resto === 10 || resto === 11) resto = 0;
      if (resto != parseInt(cpf.substring(9, 10))) valido = false;

      soma = 0;
      for (let i = 1; i <= 10; i++)
        soma = soma + parseInt(cpf.substring(i - 1, i)) * (12 - i);
      resto = (soma * 10) % 11;

      if (resto === 10 || resto === 11) resto = 0;
      if (resto != parseInt(cpf.substring(10, 11))) valido = false;
      valido = true;
    }

    if (valido) return null;

    console.warn( cpf + ' -> ' + valido + ' * ' + regex.test(cpf));
    return controle.get('nuCpf').setErrors({ cpfInvalido: true });
  }

}
