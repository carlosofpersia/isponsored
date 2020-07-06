<?php

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

namespace Essencials\PagSeguro;

/*
use \Exception;
use \DOMDocument;
use \DOMElement;
*/


/**
 * Description of Sender
 *
 * @author carloss
 */
class Address {

    private $street;
    private $number;
    private $complement;
    private $district;
    private $city;
    private $state;
    private $country;
    private $postalCode;

    public function __construct( string $street
                                , string $number
                                , string $complement
                                , string $district
                                , string $city
                                , string $state
                                , string $country
                                , string $postalCode
    ) {

        if (!$street) {
            throw new \Exception("Informe o logradouro do endereço.");
        }

        if (!$number) {
            throw new \Exception("Informe o número do endereço.");
        }

//        if (!$complement) {
//            throw new Exception("Informe o logradouro do endereço.");
//        }

        if (!$district) {
            throw new \Exception("Informe o bairro do endereço.");
        }

        if (!$city) {
            throw new \Exception("Informe a cidade do endereço.");
        }

        if (!$state) {
            throw new \Exception("Informe o estado do endereço.");
        }

        if (!$country) {
            throw new \Exception("Informe o país do endereço.");
        }

        if (!$postalCode) {
            throw new \Exception("Informe o CEP do endereço.");
        }

        $this->street     = $street;
        $this->number     = $number;
        $this->complement = $complement;
        $this->district   = $district;
        $this->city       = $city;
        $this->state      = $state;
        $this->country    = $country;
        $this->postalCode = $postalCode;

    }

    public function getDOMElement($node = "address"): \DOMElement {

        $dom = new \DOMDocument();

        $address = $dom->createElement($node);
        $address = $dom->appendChild($address);

        $street = $dom->createElement("street", $this->street);
        $street = $address->appendChild($street);

        $number = $dom->createElement("number", $this->number);
        $number = $address->appendChild($number);

        $complement = $dom->createElement("complement", $this->complement);
        $complement = $address->appendChild($complement);

        $district = $dom->createElement("district", $this->district);
        $district = $address->appendChild($district);

        $city = $dom->createElement("city", $this->city);
        $city = $address->appendChild($city);

        $state = $dom->createElement("state", $this->state);
        $state = $address->appendChild($state);

        $country = $dom->createElement("country", $this->country);
        $country = $address->appendChild($country);

        $postalCode = $dom->createElement("postalCode", $this->postalCode);
        $postalCode = $address->appendChild($postalCode);

        return $address;
    }

}

/*
 * 
 * Endereço do usuário.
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
 * 
 * Endereço do cartão de credito.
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
 * 
 */


