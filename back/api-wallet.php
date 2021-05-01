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
use \Essencials\PagSeguro\Transporter;

use \Essencials\Model\PagseguroOrder;
use \Essencials\Model\PagseguroOrderStatus;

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
 * curl -H "Content-Type: application/json" -X POST -d '{ "name": "Carloss", "id": 1011, "rank": 7 }' https://luzicity.com.br/app-sponsored//wallet/pag-seguro/checkout/credit-card
 */
$app->post('/wallet/pag-seguro/checkout/credit-card', 
        function(Request $request, Response $response, $args) 
        use ($app) {

    try {

        $allPostPutVars = $request->getParsedBody();

        $objData = (object) $allPostPutVars;
        $creditCardData = (object) $objData->creditCard;
        $parcelas = (object) $creditCardData->parcelas;

        $cdUsuario = (int) $creditCardData->cdUsuarioLogado;
        $objUsuarioCompleto = (object) PagseguroOrder::getOrderToPagseguro($cdUsuario);
        $objUsuario = (object) $objUsuarioCompleto->usuario[0];
        $objEnderecoPrincipal = (object) $objUsuarioCompleto->endereco_principal[0];
        $objTelefonePrincipal = (object) $objUsuarioCompleto->telefone_principal[0];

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

        $ip = "";
        $sender = new Sender($objUsuario->no_nome, 
                $documento, 
                $birthDate, 
                $phone, 
                $objUsuario->email_principal, 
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

        $dataHoraCompra = new \DateTime();
        $reference = base64_encode('WALLET.CREDIT-CARD.' . $dataHoraCompra->getTimestamp() . "." . $cdUsuario); 
        //$reference .= "_" . base64_decode($reference);
        $payment = new Payment( $reference,  $sender,  $shipping);

        $item1 = new Item($dataHoraCompra->getTimestamp() + $cdUsuario,
                "ADD Fundos para a Carteira do Usuário::" . $objUsuario->no_nome . "[{$cdUsuario}] em: " . $dataHoraCompra->format("d/m/Y"),
                1,
                $creditCardData->vlTotal);
        $payment->addItem($item1);

        $payment->setCreditCard($creditCard);
        
        //Finaliza.
        $idOrderStatus = Transporter::setTransactions($payment, $cdUsuario);

        $pagseguroOrderStatus = new PagseguroOrderStatus();
        $valorTotalByUsuario = $pagseguroOrderStatus->getValorTotalByUsuario($cdUsuario);
        $result = [
            'vlCreditoPago'  => (float) $valorTotalByUsuario['vl_credito_pago'],
            'vlGastoCarteira'  => (float) $valorTotalByUsuario['vl_gasto_carteira'],
            'vlSaldoLiquido'  => (float) $valorTotalByUsuario['vl_saldo_liquido'],
            'status' => PagseguroOrder::SUCCESS,
            'idOrderStatus' => $idOrderStatus
        ];

        echo json_encode([
            'success' => true,
            'data' => $result,
            'environment' => Config::getEnvironment(),
            'message' => 'Carteira atualizada com sucesso!'
        ]);

    } catch (\Exception $ex) {
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

/**
 * 
 * file_put_contents('./arquivo.log', "carloss::notification->" . $transacaoCode);
 * 
 * https://luzicity.com.br/app-sponsored/wallet/pag-seguro/checkout/notification
 * curl -H "Content-Type: application/json" -X POST -d '{ "notificationCode": "4CC6DE-39004B004BC0-266426FFBBCB-F6FFA1", "notificationType": "transaction" }' https://luzicity.com.br/app-sponsored/wallet/pag-seguro/checkout/notification
 */
$app->post('/wallet/pag-seguro/checkout/notification', 
            function(Request $request, Response $response, $args) 
            use ($app) {

    try {
        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;

        $transacaoCode = preg_replace("/[-]/", '', $objData->notificationCode);
        $result = Transporter::setUpdateStatus($transacaoCode);

        echo json_encode([
            'success'=>true,
            'data' => $result,
            'environment' => Config::getEnvironment(),
            'message'=>'Status da carteira atualizado com sucesso!'
        ]);

    } catch (Exception $ex) {
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

/**
 * carloss, parei aqui!
 * 
 * https://luzicity.com.br/app-sponsored/wallet/pag-seguro/checkout/boleto
 * curl -H "Content-Type: application/json" -X POST -d '{ "name": "Carloss", "id": 1011, "rank": 7 }' https://luzicity.com.br/app-sponsored//wallet/pag-seguro/checkout/boleto
 */
$app->post('/wallet/pag-seguro/checkout/boleto', 
        function(Request $request, Response $response, $args) 
        use ($app) {

    try {

        $allPostPutVars = $request->getParsedBody();

        $objData = (object) $allPostPutVars;
        $boletoData = (object) $objData->boleto;

        $cdUsuario = (int) $boletoData->cdUsuarioLogado;
        $objUsuarioCompleto = (object) PagseguroOrder::getOrderToPagseguro($cdUsuario);

        $objUsuario = (object) $objUsuarioCompleto->usuario[0];
        $objEnderecoPrincipal = (object) $objUsuarioCompleto->endereco_principal[0];

        $noNome = $objUsuario->no_nome;
        $cdUsuarioLogado = $objUsuario->id_usuario;
        $documentoCpf = $boletoData->documentoCpf;
        $dtNascimento = $boletoData->dtNascimento;
        $objTelefone = $boletoData->telefone;
        $vlTotal = $boletoData->vlTotal;

        //Documento
        $documento = new Document(Document::CPF, $documentoCpf);

        //Fone
        $telefoneFormatado = preg_replace("/[^0-9]+/", "", $objTelefone);
        $ddd = substr($telefoneFormatado, 0, 2);
        $telefone = substr($telefoneFormatado, 2, strlen($telefoneFormatado));
        $phone = new Phone($ddd, $telefone);
        
        //Data aniverário
        $birthDate = new \DateTime($dtNascimento);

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

        $ip = "";
        $sender = new Sender($noNome, 
                $documento, 
                $birthDate, 
                $phone, 
                $objUsuario->email_principal, 
                $boletoData->hash);

        $valorFrete = (float) "0.0";
        $shipping = new Shipping($shippingAddress, Shipping::PAC, $valorFrete);

        $dataHoraCompra = new \DateTime();

        $reference = base64_encode('WALLET.BOLETO.' . $dataHoraCompra->getTimestamp() . "." . $cdUsuarioLogado); 
        //$reference .= "_" . base64_decode($reference);
        $payment = new Payment( $reference,  $sender,  $shipping);
        
        $item1 = new Item($dataHoraCompra->getTimestamp() + $cdUsuarioLogado,
                "ADD Fundos para a Carteira do Usuário::" . $noNome . 
                "[{$cdUsuarioLogado}] em: " . $dataHoraCompra->format("d/m/Y"),
                1,
                $vlTotal);
        $payment->addItem($item1);
        $payment->setBoleto();

        //Finaliza.
        $idOrderStatus = Transporter::setTransactions($payment, $cdUsuarioLogado, $vlTotal);

        $pagseguroOrderStatus = new PagseguroOrderStatus();
        $valorTotalByUsuario = $pagseguroOrderStatus->getValorTotalByUsuario($cdUsuario);
        $result = [
            'vlCreditoPago'  => (float) $valorTotalByUsuario['vl_credito_pago'],
            'vlGastoCarteira'  => (float) $valorTotalByUsuario['vl_gasto_carteira'],
            'vlSaldoLiquido'  => (float) $valorTotalByUsuario['vl_saldo_liquido'],
            'status' => PagseguroOrder::SUCCESS,
            'idOrderStatus' => $idOrderStatus
        ];
        
        echo json_encode([
            'success' => true,
            'data' => $result,
            'environment' => Config::getEnvironment(),
            'message'=>'Carteira atualizada com sucesso!'
        ]);

    } catch (\Exception $ex) {
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});


/**
 * carloss, parei aqui!
 * 
 * https://luzicity.com.br/app-sponsored/wallet/pag-seguro/checkout/boleto/notification
 * curl -H "Content-Type: application/json" -X POST -d '{ "name": "Carloss", "id": 1011, "rank": 7 }' https://luzicity.com.br/app-sponsored//wallet/pag-seguro/checkout/boleto
 */
$app->get('/wallet/pag-seguro/checkout/boleto/notification', 
        function(Request $request, Response $response, $args) 
        use ($app) {

    try {

        $allPostPutVars = $request->getParsedBody();

        $objData = (object) $allPostPutVars;

        var_dump('================================');
        var_dump($objData);
        exit();

    } catch (\Exception $ex) {
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});



/**
 * 
 * file_put_contents('./arquivo.log', "carloss::notification->" . $transacaoCode);
 * 
 * https://luzicity.com.br/app-sponsored/wallet/pag-seguro/transaction/list/usuario/14
 * curl -H "Content-Type: application/json" -X GET -d '{}' https://luzicity.com.br/app-sponsored/wallet/pag-seguro/transaction/list/usuario/14
 */
$app->get('/wallet/pag-seguro/transaction/list/usuario/{cdUsuario}', 
            function($request, $response, $params) 
            use ($app) {
    try {
        $cdUsuario = (int) $params['cdUsuario'];
        $pagseguroOrderStatus = new PagseguroOrderStatus();
        $listStatus = $pagseguroOrderStatus->getListStatusByUsuario($cdUsuario);
        $arrListStatus = array_map(function($arr) use ($cdUsuario) {
            return [
                'idPagseguroOrder' => (int) $arr["id_pagseguro_order"],
                'txReference' => $arr["tx_reference"],
                'cdStatus' => $arr["cd_status"],
                'noStatus' => $arr["no_status"],
                'dtStatus' => date_format(date_create($arr["dt_status"]), 'd/m/Y H:i:s'),
                'vlgrossamount' => $arr["vlgrossamount"],
                'vlfeeamount' => $arr["vlfeeamount"],
                'vlnetamount' => $arr["vlnetamount"],
                'idPagseguroValor' => $arr["id_pagseguro_valor"],
                'despaymentlink' => $arr["despaymentlink"]
            ];
            return $arr;
        }, $listStatus);

        $valorTotalByUsuario = $pagseguroOrderStatus->getValorTotalByUsuario($cdUsuario);
        $dataSaldos = [
            'vlCreditoPago'  => (float) $valorTotalByUsuario['vl_credito_pago'],
            'vlGastoCarteira'  => (float) $valorTotalByUsuario['vl_gasto_carteira'],
            'vlSaldoLiquido'  => (float) $valorTotalByUsuario['vl_saldo_liquido']
        ];
        echo json_encode([
            'success'=>true,
            'data' => ['listStatus' => $arrListStatus],
            'saldos' => $dataSaldos,
            'environment' => Config::getEnvironment(),
            'message'=>'Status da carteira atualizado com sucesso!'
        ]);

    } catch (Exception $ex) {
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

