<?php

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

namespace Essencials\PagSeguro;

/**
 * Description of Sender
 *
 * @author carloss
 */
class Item {
    
    private $id;
    private $description;
    private $quantity;
    private $amount;
    
    public function __construct(        int $id
                                   , string $description
                                      , int $quantity
                                    , float $amount
            ) {

        if (!$id || !($id > 0)) {
            throw new \Exception("Informe o ID do item.");
        }

        if (!$description) {
            throw new \Exception("Informe a descrição do item.");
        }

        if (!$quantity || !($quantity > 0)) {
            throw new \Exception("Informe a quantidade de itens.");
        }

        if (!$amount || !($amount > 0)) {
            throw new \Exception("Informe o valor total do item.");
        }

        $this->id          = $id;
        $this->description = $description;
        $this->quantity    = $quantity;
        $this->amount      = $amount;
    }

    public function getDOMElement(): \DOMElement {

        $dom = new \DOMDocument();

        $item = $dom->createElement("item");
        $item = $dom->appendChild($item);

        $id = $dom->createElement("id", $this->id);
        $id = $item->appendChild($id);

        $description = $dom->createElement("description", $this->description);
        $description = $item->appendChild($description);

        $quantity = $dom->createElement("quantity", $this->quantity);
        $quantity = $item->appendChild($quantity);

        $amount = $dom->createElement("amount", number_format($this->amount, 2, ".", ""));
        $amount = $item->appendChild($amount);
        
        return $item;
    }

    
}

/*
    <items>
        <item>
            <id>1</id>
            <description>Descricao do item a ser vendido</description>
            <quantity>1</quantity>
            <amount>10.00</amount>
        </item>
    </items>
 */


