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
        $objUsuarioCompleto = (object) PagseguroOrder::getOrderToCreditCart($cdUsuario);
        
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
        $reference = base64_encode('WALLET.' . $dataHoraCompra->getTimestamp() . "." . $cdUsuario); 
        //$reference .= "_" . base64_decode($reference);
        $payment = new Payment( $reference,  $sender,  $shipping);

        $item1 = new Item($dataHoraCompra->getTimestamp() + $cdUsuario,
                "ADD Fundos para a Carteira do Usuário::" . $objUsuario->no_nome . "[{$cdUsuario}] em: " . $dataHoraCompra->format("d/m/Y"),
                1,
                $creditCardData->vlTotal);
        $payment->addItem($item1);

        $payment->setCreditCard($creditCard);

        //Finaliza.
        $result = Transporter::setTransaction($payment, $cdUsuario);

        echo json_encode([
            'success'=>true,
            'data'=>$result,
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
 * 
 * file_put_contents('./arquivo.log', "carloss::notification->" . $transacaoCode);
 * 
 * https://luzicity.com.br/app-sponsored/wallet/pag-seguro/checkout/notification
 * curl -H "Content-Type: application/json" -X POST -d '{ "notificationCode": "4CC6DE-39004B004BC0-266426FFBBCB-F6FFA1", "notificationType": "transaction" }' https://luzicity.com.br/app-sponsored/wallet/pag-seguro/checkout/notification
 */
$app->post('/wallet/pag-seguro/checkout/notification', function(Request $request, Response $response, $args) use ($app) {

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
 * 
 * file_put_contents('./arquivo.log', "carloss::notification->" . $transacaoCode);
 * 
 * https://luzicity.com.br/app-sponsored/wallet/pag-seguro/transaction/list
 * curl -H "Content-Type: application/json" -X POST -d '{ "notificationCode": "4CC6DE-39004B004BC0-266426FFBBCB-F6FFA1", "notificationType": "transaction" }' https://luzicity.com.br/app-sponsored/wallet/pag-seguro/checkout/notification
 */
$app->get('/wallet/pag-seguro/transaction/list', function(Request $request, Response $response, $args) use ($app) {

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
 * https://luzicity.com.br/app-sponsored/vitrine/combo-categorias/cd-empresa/1
 * 
 */
$app->get('/wallet/pag-seguro/transaction/{cdUsuario}', function($request, $response, $params) use ($app) {
    try {
        $cdUsuario = (int) $params['cdUsuario'];
        
        /*


with tbl_status as (
    select max(dt_datetime) as dt_datetime, tx_reference
    from u573575673_ispon.pagseguro_order_status 
    where id_usuario = 14
    group by tx_reference
),
tbl_carteira_financeira as (
SELECT CAST(sum(carteira.vl_gasto) as DECIMAL(10,2) ) as vl_gasto_carteira 
  FROM u573575673_ispon.usuario_carteira_financeira carteira
where carteira.id_tipo_gasto = 2 
  and carteira.id_usuario_patrocinador = 14
),
tbl_carteira_pagseguro as (
	select CAST(sum(valor.vlnetamount) as DECIMAL(10,2) ) as vl_credito_aprovado from u573575673_ispon.pagseguro_order_valor valor
    inner join u573575673_ispon.pagseguro_order_status stt on valor.tx_reference = stt.tx_reference
    inner join tbl_status tblStt on (tblStt.tx_reference = stt.tx_reference and tblStt.dt_datetime = stt.dt_datetime)
    where valor.id_usuario = 14
    and ( stt.id_pagseguro_status = 3 or stt.id_pagseguro_status = 4)
)
select 

    pstatus.cd_status
    , pstatus.no_status
    , valor.vlgrossamount
    , valor.vlfeeamount
    , valor.vlnetamount
    , (SELECT vl_credito_aprovado FROM tbl_carteira_pagseguro) as vl_credito_aprovado
    , (SELECT vl_gasto_carteira FROM tbl_carteira_financeira) as vl_gasto_carteira

from u573575673_ispon.pagseguro_order_status ostatus 
inner join u573575673_ispon.pagseguro_status pstatus on ostatus.id_pagseguro_status = pstatus.cd_status
inner join tbl_status st on st.dt_datetime = ostatus.dt_datetime and ostatus.tx_reference = st.tx_reference
inner join u573575673_ispon.pagseguro_order_valor valor on ostatus.tx_reference = valor.tx_reference
where ostatus.id_usuario = 14;



         * 
         * 
         *          */
        
        //$empresas = Empresa::listCategorias($cdUsuario);
        /*
        $arrEmpresas = array_map(function($arr) use ($cdEmpresa) {
            return [
                'idCategoria' => (int) $arr["id_categoria"],
                'noCategoria' => $arr["no_categoria"]
            ];
            return $arr;
        }, $empresas);
        */
        
        $result = [];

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

