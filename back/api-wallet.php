<?php

use \Essencials\Model\Produtos;
use \GuzzleHttp\Client;
use \Essencials\PagSeguro\Config;


$app->get('/pagseguro', function() {

    //Referencia: https://dev.pagseguro.uol.com.br/v3.1/reference#getinstallments

    $client = new Client();
    $response = $client->request('POST', Config::getUrlSessions() . "?" . 
            http_build_query(Config::getAuthentication()), ["verify" => false]);

    //echo $response->getStatusCode(); # 200
    //echo $response->getHeaderLine('content-type'); # 'application/json; charset=utf8'
    //echo $response->getBody(); # '{"id": 1420053, "name": "guzzle", ...}'
    //echo $response->getBody()->getContents();

    $xmlString = $response->getBody()->getContents();
    $xml = simplexml_load_string($xmlString);
    
    $xml->maxInstallmentNoInterest = Config::getMaxInstallmentNoInterest();
    $xml->maxInstallment = Config::getMaxInstallment();

    $xml->urlJs = Config::getUrlJs();
    $xml->urlImg = Config::getUrlImg();
    $xml->urlImgSmall = Config::getUrlImgSmall();

    echo $json = json_encode($xml);
    //$array = json_decode($json,TRUE);
});

$app->get('/wallet/produtos', function() {
    $produtos = Produtos::listAll();
    echo json_encode($produtos);
});
