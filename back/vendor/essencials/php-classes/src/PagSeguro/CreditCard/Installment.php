<?php

namespace Essencials\PagSeguro\CreditCard;

/**
 * Description of Sender
 *
 * @author carloss
 */
class Installment {

    private $quantity;
    private $value;
    //private $noInterestInstallmentQuantity;
}

/*
<installment>
    <quantity>{quantidade_de_parcelas_escolhida}</quantity>
    <value>{installmentAmount_obtido_no_retorno_do_passo_2.5}</value>
    <noInterestInstallmentQuantity>{valor_maxInstallmentNoInterest_incluido_no_passo_2.5}</noInterestInstallmentQuantity>
</installment>
 */


