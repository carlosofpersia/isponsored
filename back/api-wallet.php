<?php

/**
 * /pages/api-wallet.php
 * https://luzicity.com.br/app-sponsored/wallet/pag-seguro
 */
use \Essencials\PagSeguro\Config;
use \GuzzleHttp\Client;

$app->get('/wallet/pag-seguro', function($request, $response, $arguments) {
    try {

        $client = new Client();
        $response = $client->request('POST', Config::getUrlSessions() . "?" .
                http_build_query(Config::getAuthentication()), ["verify" => false]);

        //echo $response->getStatusCode(); # 200
        //echo $response->getHeaderLine('content-type'); # 'application/json; charset=utf8'
        //echo $response->getBody(); # '{"id": 1420053, "name": "guzzle", ...}'
        //echo $response->getBody()->getContents();
        $response->withAddedHeader('Access-Control-Allow-Origin', '*');
        $response->withAddedHeader('Access-Control-Allow-Methods', 'POST, GET, PUT, DELETE, OPTIONS');
        $response->withAddedHeader('Access-Control-Allow-Headers', 'X-Requested-With');

        $xmlString = $response->getBody()->getContents();
        $xml = simplexml_load_string($xmlString);

        $xml->maxInstallmentNoInterest = Config::getMaxInstallmentNoInterest();
        $xml->maxInstallment = Config::getMaxInstallment();

        $xml->urlJs = Config::getUrlJs();
        $xml->urlImg = Config::getUrlImg();
        $xml->urlImgSmall = Config::getUrlImgSmall();

        echo $json = json_encode($xml);
        //$array = json_decode($json,TRUE);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});

$app->post('/wallet/pag-seguro/checkout', function($request, $response, $arguments) {
    try {
 
        
        
        
        
          $client = new Client();
        $response = $client->request('POST', Config::getUrlTransactions() . "?" .
                http_build_query(Config::getAuthentication()), ["verify" => false]);
        
        //POST https://ws.pagseguro.uol.com.br/v2/transactions?{{credenciais}}

        
        
/*
        

{nome: "Carlos Eduardo dos Santos"
 * , email: "carloseduardophp@gmail.com"
 * , cpf: "977.142.671-00"
 * , telefone: "(61) 99671-1594"
 * , dtNascimento: "1983-12-07T00:06:41.285-03:00"
 * , …}
 * cdUsuario: "14"
 * cpf: "977.142.671-00"
 * descricao: "Sincero e Bello"
 * dtNascimento: "1983-12-07T00:06:41.285-03:00"
 * email: "carloseduardophp@gmail.com"
 * 
 * endereco: {postalCode: "72.836-100"
 * , street: "Avenida VI, Quadra 63"
 * , number: "24"
 * , complement: "br040"
 * , district: "Parque Alvorada I"
 * , …}
 * nome: "Carlos Eduardo dos Santos"
 * telefone: "(61) 99671-1594"__proto__: Object
{nome: "Carlos Eduardo dos Santos", email: "carloseduardophp@gmail.com", cpf: "977.142.671-00", telefone: "(61) 99671-1594", dtNascimento: "1983-12-07T00:06:41.285-03:00", …}
cdUsuario: "14"
cpf: "977.142.671-00"
descricao: "Sincero e Bello"
dtNascimento: "1983-12-07T00:06:41.285-03:00"
email: "carloseduardophp@gmail.com"
endereco:
city: "Luziânia"
complement: "br040"
country: "Brasil"
district: "Parque Alvorada I"
number: "24"
postalCode: "72.836-100"
state: "GO"
street: "Avenida VI, Quadra 63"
__proto__: Object
nome: "Carlos Eduardo dos Santos"
telefone: "(61) 99671-1594"
__proto__: Object

 * 
 * 
 * 
 * 
    <shipping>
      <address>
        <postalCode>01452002</postalCode>
        <street>Av. Brig. Faria Lima</street>
        <number>1384</number>
        <complement>5o andar</complement>
        <district>Jardim Paulistano</district>
        <city>Sao Paulo</city>
        <state>SP</state>
        <country>BRA</country>
      </address>
      <type>1</type>
      <cost>1.00</cost>
    </shipping>
*/
        
        
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});
