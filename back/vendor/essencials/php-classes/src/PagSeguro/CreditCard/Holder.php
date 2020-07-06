<?php

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

namespace Essencials\PagSeguro\CreditCard;


/*
use \Exception;
use \DOMDocument;
use \DOMElement;
*/

use \Essencials\PagSeguro\Document;
use \Essencials\PagSeguro\Phone;

/**
 * Description of Sender
 *
 * @author carloss
 */
class Holder {
    
    private $name;
    private $cpf;
    private $birthDate;
    private $phone;

    public function __construct(  string $name
                                , Document $cpf
                                , \DateTime $birthDate
                                , Phone $phone
    ) {

        if (!$name) {
            throw new \Exception("Informe o nome do comprador.");
        }

        $this->name      = $name;
        $this->cpf       = $cpf;
        $this->birthDate = $birthDate;
        $this->phone     = $phone;
    }

    public function getDOMElement(): \DOMElement {

        $dom = new \DOMDocument();

        $holder = $dom->createElement("holder");
        $holder = $dom->appendChild($holder);

        $name = $dom->createElement("name", $this->name);
        $name = $holder->appendChild($name);
        
        $birthDate = $dom->createElement("birthDate", $this->birthDate->format("d/m/Y"));
        $birthDate = $holder->appendChild($birthDate);

        $documents = $dom->createElement("documents");
        $documents = $holder->appendChild($documents);

        $cpf = $this->cpf->getDOMElement();
        $cpf = $dom->importNode($cpf, true);
        $cpf = $documents->appendChild($cpf);

        $phone = $this->phone->getDOMElement();
        $phone = $dom->importNode($phone, true);
        $phone = $holder->appendChild($phone);
        
        return $holder;
    }
    
}

/*      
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
 */


