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
    private $shippingAddressRequired;
    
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


