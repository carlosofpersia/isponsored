<?php

namespace Essencials\PagSeguro\CreditCard;

use Essencials\PagSeguro\Config;

/**
 * Description of Sender
 *
 * @author carloss
 */
class Installment {

    private $quantity;
    private $value;//float depois de tratar somente
    //private $noInterestInstallmentQuantity;

    public function __construct(    int $quantity, string $value) {

        if ($quantity < 1 || $quantity > Config::MAX_INSTALLMENT) {
            throw new \Exception("Número de parcelas inválida.");
        }
        $value = (float) preg_replace("/[,]/", ".", $value);
        if ($value <= 0) {
            throw new \Exception("Valor total inválido.");
        }
        $this->quantity = $quantity;
        $this->value = $value;
    }

    public function getDOMElement(): \DOMElement {

        $dom = new \DOMDocument();

        $installment = $dom->createElement("installment");
        $installment = $dom->appendChild($installment);

        $value = $dom->createElement("value", number_format($this->value, 2, ".", ""));
        $value = $installment->appendChild($value);

        $quantity = $dom->createElement("quantity", $this->quantity);
        $quantity = $installment->appendChild($quantity);

        $noInterestInstallmentQuantity = $dom->createElement("noInterestInstallmentQuantity", Config::MAX_INSTALLMENT_NO_INTEREST);
        $noInterestInstallmentQuantity = $installment->appendChild($noInterestInstallmentQuantity);

        return $installment;
    }

}

/*
<installment>
    <quantity>{quantidade_de_parcelas_escolhida}</quantity>
    <value>{installmentAmount_obtido_no_retorno_do_passo_2.5}</value>
    <noInterestInstallmentQuantity>{valor_maxInstallmentNoInterest_incluido_no_passo_2.5}</noInterestInstallmentQuantity>
</installment>
 */


