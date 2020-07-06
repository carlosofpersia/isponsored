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
class Phone {

    private $areaCode;
    private $number;

    public function __construct(string $areaCode, string $number) {

        if (!$areaCode || $areaCode < 11 || $areaCode > 99) {
            throw new \Exception("Informe o DDD do telefone.");
        }
        
        if (!$number || strlen($number) < 8 || strlen($number) > 9) {
            throw new \Exception("Informe um número de telefone válido.");
        }
        
        $this->areaCode = $areaCode;
        $this->number = $number;
    }

    public function getDOMElement(): \DOMElement {

        $dom = new \DOMDocument();

        $phone = $dom->createElement("phone");
        $phone = $dom->appendChild($phone);

        $areaCode = $dom->createElement("areaCode", $this->areaCode);
        $areaCode = $phone->appendChild($areaCode);

        $number = $dom->createElement("number", $this->number);
        $number = $phone->appendChild($number);

        return $phone;
    }

}

/*
        <phone>
            <areaCode>11</areaCode>
            <number>30380000</number>
        </phone>
 */


