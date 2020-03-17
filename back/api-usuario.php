<?php

use \Essencials\PagSeguro\Config;
use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;

use \Essencials\Model\PagseguroOrderStatus;

use \Essencials\Model\Usuarios;

/**
 * 
 * file_put_contents('./arquivo.log', "carloss::notification->" . $transacaoCode);
 * 
 * https://luzicity.com.br/app-sponsored/auth/usuario/login
 * curl -H "Content-Type: application/json" -X POST -d '{ email:c26377573866200400986@sandbox.pagseguro.com.br, password:skater }' https://luzicity.com.br/app-sponsored/auth/usuario/login
 */
$app->post('/auth/usuario/login', 
            function(Request $request, Response $response, $args) 
            use ($app) {

    try {

        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;

        $rsUsuario = Usuarios::getLogin($objData->email, $objData->password);

        if( isset($rsUsuario) && isset($rsUsuario[0]) ) {

            $objUsuario = $rsUsuario[0];

            $result = [];

            $result['isAtivo'] = ($objUsuario["is_ativo"]==1)?true:false;
            $result['isLoginMain'] = ($objUsuario["is_login_main"]==1)?true:false;
            $result['idLogin'] = $objUsuario['id_login'];

            $cdUsuario = (int) $objUsuario["id_usuario"];
            $result['idUsuario']  = $cdUsuario;
            $result['noNome']     = $objUsuario["no_nome"];
            $result['nuCpf']      = $objUsuario["nu_cpf"];
            $result['txSobremim'] = $objUsuario["tx_sobremim"];
            $result['txSobremim'] = $objUsuario["tx_sobremim"];
            $result['txEmail']    = $objUsuario["tx_email"];

            $valorTotalByUsuario = PagseguroOrderStatus::getValorTotalByUsuario($cdUsuario);
            $vlCreditoPago = $valorTotalByUsuario['vl_credito_pago'];
            $vlGastoCarteira = $valorTotalByUsuario['vl_gasto_carteira'];
            $vlSaldoLiquido = $valorTotalByUsuario['vl_saldo_liquido'];

            $result['vlSaldo'] = [
                'vlCreditoPago'  => $vlCreditoPago,
                'vlGastoCarteira'  => $vlGastoCarteira,
                'vlSaldoLiquido'  => $vlSaldoLiquido,
            ];
            $succes = true;
            $message = 'Logado com sucesso!';
        } else {

            $result = [];
            $succes = false;
            $message = 'Usuario ou Senha invalidos!';
        }

        echo json_encode([
            'success'=>$succes,
            'data' => $result,
            'environment' => Config::getEnvironment(),
            'message'=>$message
        ]);

    } catch (\Exception $ex) {
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

