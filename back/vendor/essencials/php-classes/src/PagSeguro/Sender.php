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
class Sender {
    
    private $name;
    private $cpf;
    private $bornDate;
    private $phone;
    private $email;
    private $hash;

    private $ip;

    
    
    
}

/*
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
 */


