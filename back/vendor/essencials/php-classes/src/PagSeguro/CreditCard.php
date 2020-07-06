<?php

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

namespace Essencials\PagSeguro;

use \Essencials\PagSeguro\CreditCard\Installment;
use \Essencials\PagSeguro\CreditCard\Holder;

/**
 * Description of Sender
 *
 * @author carloss
 */
class CreditCard {
    
    private $token;
    private $installment;
    
    private $holder;
    private $billingAddress;
    
    public function __construct(     string $token
                                   , Installment $installment
                                   , Holder $holder
                                   , Address $billingAddress
            ) {

        if (!$token) {
            throw new \Exception("Informe o token do cartão de crédito.");
        }

        $this->token = $token;
        $this->installment = $installment;
        $this->holder = $holder;
        $this->billingAddress = $billingAddress;
    }

    public function getDOMElement(): \DOMElement {

        $dom = new \DOMDocument();

        $creditCard = $dom->createElement("creditCard");
        $creditCard = $dom->appendChild($creditCard);

        $token = $dom->createElement("token", $this->token);
        $token = $creditCard->appendChild($token);

        $installment = $this->installment->getDOMElement();
        $installment = $dom->importNode($installment, true);
        $installment = $creditCard->appendChild($installment);

        $holder = $this->holder->getDOMElement();
        $holder = $dom->importNode($holder, true);
        $holder = $creditCard->appendChild($holder);

        $billingAddress = $this->billingAddress->getDOMElement("billingAddress");
        $billingAddress = $dom->importNode($billingAddress, true);
        $billingAddress = $creditCard->appendChild($billingAddress);
        
        return $creditCard;
    }

    
    
    
}

/*
<creditCard>
        <token>{creditCard_token_obtido_no_passo_2.6}</token>
       <installment>
             <quantity>{quantidade_de_parcelas_escolhida}</quantity>
            <value>{installmentAmount_obtido_no_retorno_do_passo_2.5}</value>
    				<noInterestInstallmentQuantity>{valor_maxInstallmentNoInterest_incluido_no_passo_2.5}
         		</noInterestInstallmentQuantity>
        </installment>
        <holder>
            <name>Nome impresso no cartao</name>
            <documents>
                <document>
                    <type>CPF</type>
                    <value>22111944785</value>
                </document>
            </documents>
            <birthDate>20/10/1980</birthDate>
            <phone>
                <areaCode>11</areaCode>
                <number>999991111</number>
            </phone>
        </holder>
        <billingAddress>
            <street>Av. Brigadeiro Faria Lima</street>
            <number>1384</number>
            <complement>1 andar</complement>
            <district>Jardim Paulistano</district>
            <city>Sao Paulo</city>
            <state>SP</state>
            <country>BRA</country>
            <postalCode>01452002</postalCode>
        </billingAddress>
    </creditCard>
 */


