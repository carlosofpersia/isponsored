<?php

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

namespace Essencials\PagSeguro;

use \Essencials\PagSeguro\Address;

/**
 * Description of Sender
 *
 * @author carloss
 */
class Shipping {

    /**
     * 1 Encomenda normal (PAC)
     * 2 SEDEX
     * 3 Tipo de frete não especificado
     */
    const PAC = 1;
    const SEDEX = 2;
    const OTHER = 3;

    private $address;
    private $type;
    private $cost;
    private $addressRequired;

    public function __construct(Address $address
    , int $type
    , float $cost
    , bool $addressRequired = true
    ) {

        if ($type < 1 || $type > 3) {
            throw new \Exception("Informe um tipo de frete válido.");
        }

        $this->address = $address;
        $this->type = $type;
        $this->cost = $cost;
        $this->addressRequired = $addressRequired;
    }

    public function getDOMElement(): \DOMElement {

        $dom = new \DOMDocument();

        $shipping = $dom->createElement("shipping");
        $shipping = $dom->appendChild($shipping);

        $address = $this->address->getDOMElement();
        $address = $dom->importNode($address, true);
        $address = $shipping->appendChild($address);

        $cost = $dom->createElement("cost", number_format($this->cost, 2, ".", ""));
        $cost = $shipping->appendChild($cost);

        $type = $dom->createElement("type", $this->type);
        $type = $shipping->appendChild($type);

        $addressRequired = $dom->createElement("addressRequired", ($this->addressRequired) ? "true" : "false");
        $addressRequired = $shipping->appendChild($addressRequired);

        return $shipping;
    }

}

/*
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
 */


