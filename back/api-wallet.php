<?php

/**
 * /pages/api-wallet.php
 * https://luzicity.com.br/app-sponsored/wallet/pag-seguro
 */
use \Essencials\PagSeguro\Config;
use \GuzzleHttp\Client;
use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;

use \Essencials\PagSeguro\Document;
use \Essencials\PagSeguro\Phone;
use \Essencials\PagSeguro\Address;
use \Essencials\PagSeguro\Sender;
use \Essencials\PagSeguro\CreditCard\Holder;
use \Essencials\PagSeguro\Shipping;
use \Essencials\PagSeguro\CreditCard\Installment;
use \Essencials\PagSeguro\CreditCard;
use \Essencials\PagSeguro\Item;
use \Essencials\PagSeguro\Payment;

use \Essencials\Model\PagSeguroOrder;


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
 * https://luzicity.com.br/app-sponsored/wallet/pag-seguro/checkout/credit-card

  curl -H "Content-Type: application/json" -X POST -d '{ "name": "Carloss", "id": 1011, "rank": 7 }' https://luzicity.com.br/app-sponsored//wallet/pag-seguro/checkout/credit-card

 */
$app->post('/wallet/pag-seguro/checkout/credit-card', 
        function(Request $request, Response $response, $args) 
        use ($app) {

    try {

        
        /**
         * Order são os dados carregados pelo banco de dados do usuário.
         * pode ser da sessão do token 
         * 
         * Temos o cart que são os detalhes dos produtos,
         * Temos os dados do usuário que esta realizando a comra
         * temos o endereço cadastrado
         * temos o telefone
         * 
         */

        
        //criar um metodo recursivo para tornar esse array em objeto;
        $allPostPutVars = $request->getParsedBody();

        

        
        //$objArray = Essencials\Utils::arrayToObject($allPostPutVars, $allPostPutVars);
        //var_dump($objArray);
        //exit();

        $objData = (object) $allPostPutVars;
        $creditCardData = (object) $objData->creditCard;
        $parcelas = (object) $creditCardData->parcelas;

        //pegar os dados do banco deste usuário
        //var_dump($creditCardData->cdUsuarioLogado);

        
        $cdUsuario = (int) $creditCardData->cdUsuarioLogado;
        $objUsuarioCompleto = (object) PagSeguroOrder::getOrderToCreditCart($cdUsuario);
        
        $objUsuario = (object) $objUsuarioCompleto->usuario[0];
        $objEnderecoPrincipal = (object) $objUsuarioCompleto->endereco_principal[0];
        $objTelefonePrincipal = (object) $objUsuarioCompleto->telefone_principal[0];
        
        
        /*
        $cdUsuario = (int) $creditCardData->cdUsuarioLogado;
         * 
        
        $objUsuario = Usu
        
        $produtos = Produtos::listAll($numPagina);
        $arrProdutos = array_map(function($arr) use ($numPaigna) {
            return ApiVitrine::arrProdutos($arr);
        }, $produtos);
        echo json_encode($arrProdutos);
         * 
        $cdCategoria = (int) $params['cdCategoria'];
        $produtos = Produtos::listByCategoria($cdCategoria);
        $arrProdutos = array_map(function($arr) use ($cdCategoria) {
            return ApiVitrine::arrProdutos($arr);
        }, $produtos);
        echo json_encode($arrProdutos);
         * 
        */
        

        //Documento
        $documento = new Document(Document::CPF, $objUsuario->nu_cpf);

        //Fone
        $phone = new Phone($objTelefonePrincipal->tx_ddd, $objTelefonePrincipal->tx_telefone);

        //Endereço de entrega
        $shippingAddress = new Address(
                $objEnderecoPrincipal->tx_endereco, 
                $objEnderecoPrincipal->tx_numero, 
                $objEnderecoPrincipal->tx_complemento, 
                $objEnderecoPrincipal->tx_bairro, 
                $objEnderecoPrincipal->tx_cidade, 
                $objEnderecoPrincipal->tx_uf, 
                $objEnderecoPrincipal->tx_pais, 
                $objEnderecoPrincipal->nu_cep);

        
        $birthDate = new \DateTime($objUsuario->dt_nascimento);
        $emailUsuario =  !empty($creditCardData->email_principal) ? $creditCardData->email_principal : $creditCardData->emailUsuarioLogado;
        
        $ip = "";
        $sender = new Sender($objUsuario->no_nome, 
                $documento, 
                $birthDate, 
                $phone, 
                $emailUsuario, 
                $creditCardData->hash
            );

        $holder = new Holder($creditCardData->nome, $documento, $birthDate, $phone);
        
        $valorFrete = (float) "0.0";
        $shipping = new Shipping($shippingAddress, Shipping::PAC, $valorFrete);

        $installment = new Installment($parcelas->quantity, $parcelas->installmentAmount);

        //Endereço do cartão
        $billingAddress = $shippingAddress;

        $creditCard = new CreditCard($creditCardData->token,
                $installment, 
                $holder,
                $billingAddress);

        //$dataHoraCompra->getTimestamp()_cdUsuario_nomeUsuario

        $dataHoraCompra = new \DateTime();
        $reference = base64_encode('WALLET.' . $dataHoraCompra->getTimestamp() . "." . $cdUsuario); 
        //$reference .= "_" . base64_decode($reference);
        $payment = new Payment( $reference,  $sender,  $shipping);

        $item1 = new Item($dataHoraCompra->getTimestamp() + $cdUsuario,
                "ADD Fundos para a Carteira do Usuário::" . $objUsuario->no_nome . "[{$cdUsuario}] em: " . $dataHoraCompra->format("d/m/Y"),
                1,
                $creditCardData->vlTotal);

//        $item2 = new Item(501,
//                 "ADD Fundos para a Carteira do Usuário::" . $creditCardData->cdUsuarioLogado . " em: " . $dataHoraCompra->format("d/m/Y"),
//                 1,
//                 $creditCardData->vlTotal);

        $payment->addItem($item1);
//        $payment->addItem($item2);

        $payment->setCreditCard($creditCard);

        $dom = $payment->getDOMDocument();

        echo $dom->saveXml();

        file_put_contents('./arquivo.log', html_entity_decode($dom->saveXml()) );

    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});



/**
 * 
 * https://luzicity.com.br/app-sponsored/wallet/pag-seguro/checkout/notification

  curl -H "Content-Type: application/json" -X POST -d '{ "name": "Carloss", "id": 1011, "rank": 7 }' https://luzicity.com.br/app-sponsored/wallet/pag-seguro/checkout/notification

 */
$app->post('/wallet/pag-seguro/checkout/notification', function(Request $request, Response $response, $args) use ($app) {

    try {
        
        echo "ok";
        
    } catch (Exception $ex) {

    }
});


