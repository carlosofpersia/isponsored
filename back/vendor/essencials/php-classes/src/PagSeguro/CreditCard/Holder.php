<?php

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

namespace Essencials\PagSeguro\CreditCard;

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


