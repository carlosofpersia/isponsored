<?php

/**
 * /pages/api-wallet.php
 * https://luzicity.com.br/app-sponsored/wallet/pag-seguro
 */
use \Essencials\PagSeguro\Config;
use \GuzzleHttp\Client;
use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;

$app->get('/wallet/pag-seguro', function($request, $response, $arguments) use ($app) {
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




/**
 * 
 * https://luzicity.com.br/app-sponsored//wallet/pag-seguro/checkout/credit-card

  curl -H "Content-Type: application/json" -X POST -d '{ "name": "Carloss", "id": 1011, "rank": 7 }' https://luzicity.com.br/app-sponsored//wallet/pag-seguro/checkout/credit-card

 */
$app->post('/wallet/pag-seguro/checkout/credit-card', function(Request $request, Response $response, $args) use ($app) {

    try {

//        $_POST = file_get_contents("php://input");
//        $data = json_decode($_POST, true);
//        var_dump($data);
        //POST or PUT
        $allPostPutVars = $request->getParsedBody();
        echo json_encode($allPostPutVars);

        /*
          foreach ($allPostPutVars as $key => $param) {
          //POST or PUT parameters list
          var_dump("$key => $param");
          }

         */
       /*

        $xmlPagamento = "

<payment>
    <mode>default</mode>
    <method>creditCard</method>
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
    <currency>BRL</currency>
    <notificationURL>https://sualoja.com.br/notificacao</notificationURL>
    <items>
        <item>
            <id>1</id>
            <description>Descricao do item a ser vendido</description>
            <quantity>1</quantity>
            <amount>10.00</amount>
        </item>
    </items>
<extraAmount>0.00</extraAmount>
    <reference>R123456</reference>
<shippingAddressRequired>true</shippingAddressRequired>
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
    <creditCard>
        <token>{creditCard_token_obtido_no_passo_2.6}</token>
       <installment>
             <quantity>{quantidade_de_parcelas_escolhida}</quantity>
            <value>{installmentAmount_obtido_no_retorno_do_passo_2.5}</value>
    				<noInterestInstallmentQuantity>{valor_maxInstallmentNoInterest_incluido_no_passo_2.5}
         		</noInterestInstallmentQuantity>
        </installment>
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
    </creditCard>
</payment>";

        // var_export($args);
 

          $client = new Client();
          $response = $client->request('POST', Config::getUrlTransactions() . "?" .
          http_build_query(Config::getAuthentication()), ["verify" => false]);
        //POST https://ws.pagseguro.uol.com.br/v2/transactions?{{credenciais}}

         */




        /*


          {nome: "Carlos Eduardo dos Santos"
         * , email: "carloseduardophp@gmail.com"
         * , cpf: "977.142.671-00"
         * , telefone: "(61) 99671-1594"
         * , dtNascimento: "1983-12-07T00:06:41.285-03:00"
         * , …}
         * 
         * 
         * 
         * cdUsuario: "14"
         * cpf: "977.142.671-00"
         * descricao: "Sincero e Bello"
         * dtNascimento: "1983-12-07T00:06:41.285-03:00"
         * email: "carloseduardophp@gmail.com"
         * 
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
         * 

         * 
         * 
         */
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});
