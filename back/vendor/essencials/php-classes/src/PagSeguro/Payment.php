<?php

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

namespace Essencials\PagSeguro;

use \DOMDocument;

use \Essencials\PagSeguro\Item;
use \Essencials\PagSeguro\Shipping;
use \Essencials\PagSeguro\Sender;
use \Essencials\PagSeguro\CreditCard;
use \Essencials\PagSeguro\Payment\Method;
use \Essencials\PagSeguro\Bank;

use \Essencials\PagSeguro\Config;

class Payment {

    private $mode = "default";
    private $currency = "BRL";
    private $extraAmount = "0.00";
    private $reference = "";
    
    private $items = [];
    
    private $sender;
    private $shipping;
    private $method;
    
    private $creditCard;
    private $bank;
    
    private $shippingAddressRequired = false;

    function __construct(string $reference, Sender $sender, Shipping $shipping, float $extraAmount = 0.0) {
        

        $this->reference = $reference;
        $this->sender = $sender;
        $this->shipping = $shipping;
        $this->extraAmount = number_format($extraAmount, 2, ".", ",");
    }

    function setCreditCard(CreditCard $creditCard) {
        $this->creditCard = $creditCard;
        $this->method = Method::CREDIT_CARD;
    }
    

    function setBoleto() {
        $this->method = Method::BOLETO;
    }

    function setBank(Bank $bank) {
        $this->bank = $bank;
        $this->method = Method::DEBIT;
    }
    
    public function addItem(Item $item) {

        array_push($this->items, $item);
    }
    
    public function getDOMDocument(): DOMDocument
    {
        $dom = new DOMDocument("1.0", "ISO-8859-1");
        
        $payment = $dom->createElement("payment");
        $payment = $dom->appendChild($payment);
        
        $mode = $dom->createElement("mode", $this->mode);
        $mode = $payment->appendChild($mode);

        $currency = $dom->createElement("currency", $this->currency);
        $currency = $payment->appendChild($currency);        

        $notificationURL = $dom->createElement("notificationURL", Config::NOTIFICATION_URL);
        $notificationURL = $payment->appendChild($notificationURL);

        $email = Config::getAuthentication();
        $receiverEmail = $dom->createElement("receiverEmail", $email['email']);
        $receiverEmail = $payment->appendChild($receiverEmail);

        $sender = $this->sender->getDOMElement();
        $sender = $dom->importNode($sender, true);
        $sender = $payment->appendChild($sender);

        $items = $dom->createElement("items");
        $items = $payment->appendChild($items);

        foreach( $this->items as $_item ) {
            $item = $_item->getDOMElement();
            $item = $dom->importNode($item, true);
            $item = $items->appendChild($item);
        }

        $reference = $dom->createElement("reference", $this->reference);
        $reference = $payment->appendChild($reference);

        $shipping = $this->shipping->getDOMElement();
        $shipping = $dom->importNode($shipping, true);
        $shipping = $payment->appendChild($shipping);

        $extraAmount = $dom->createElement("extraAmount", $this->extraAmount);
        $extraAmount = $payment->appendChild($extraAmount);
        
        $method = $dom->createElement("method", $this->method);
        $method = $payment->appendChild($method);

        switch ($this->method) {
            case Method::CREDIT_CARD: 
                $creditCard = $this->creditCard->getDOMElement();
                $creditCard = $dom->importNode($creditCard, true);
                $creditCard = $payment->appendChild($creditCard);
                break;
            case Method::DEBIT: 
                /*
        $bank = $this->bank->getDOMDocument();
        $bank = $dom->importNode($bank, true);
        $bank = $payment->appendChild($bank);
                 */
                break;
            default: 

                break;
        };



        
        
        
        
        
        return $dom;
    }
    


}

/*

<payment>
    <mode>default</mode>
    <method>creditCard</method>
 * 
    <sender>
        <name>Fulano Silva</name>
        <email>fulano.silva@uol.com.br</email>
        <phone>
            <areaCode>11</areaCode>
            <number>30380000</number>
        </phone>
        <documents>
            <document>
                <type>CPF</type>
                <value>22111944785</value>
            </document>
        </documents>
        <hash>{hash_obtido_no_passo_2.3}</hash>
    </sender>
 * 
    <currency>BRL</currency>
    <notificationURL>https://sualoja.com.br/notificacao</notificationURL>
 * 
    <items>
        <item>
            <id>1</id>
            <description>Descricao do item a ser vendido</description>
            <quantity>1</quantity>
            <amount>10.00</amount>
        </item>
    </items>
 * 
<extraAmount>0.00</extraAmount>
<reference>R123456</reference>
<shippingAddressRequired>true</shippingAddressRequired>
 * 
    <shipping>
        <address>
            <street>Av. Brigadeiro Faria Lima</street>
            <number>1384</number>
            <complement>1 andar</complement>
            <district>Jardim Paulistano</district>
            <city>Sao Paulo</city>
            <state>SP</state>
            <country>BRA</country>
            <postalCode>01452002</postalCode>
        </address>
        <type>3</type>
        <cost>0.00</cost>
    </shipping>
 * 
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
</payment>

 */