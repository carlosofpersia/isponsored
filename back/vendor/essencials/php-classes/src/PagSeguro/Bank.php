<?php

namespace Essencials\PagSeguro;

/**
 * Description of Sender
 *
 * @author carloss
 */
class Bank {

    private $name;

    function __construct() {
        
    }

    public function getDOMDocument(): \DOMElement
    {
        $dom = new \DOMDocument();

        $bank = $dom->createElement("bank");
        $bank = $dom->appendChild($bank);

        return $bank;
    }
}