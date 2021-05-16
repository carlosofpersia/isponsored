<?php

use \Essencials\PagSeguro\Config;
use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;

use Essencials\Facade\ApiLogin;
use Essencials\Model\Usuarios;

define('SECONDS_PER_DAY', 86400);


/**
 * 
 * file_put_contents('./arquivo.log', "carloss::notification->" . $transacaoCode);
 * 
 * https://luzicity.com.br/app-sponsored/api-login/usuario/login
 * curl -H "Content-Type: application/json" -X POST -d '{ email:c26377573866200400986@sandbox.pagseguro.com.br, password:skater }' https://luzicity.com.br/app-sponsored/auth/usuario/login
 */
$app->post('/api-login/usuario/login', function(Request $request, Response $response, $args)
        use ($app) {
    try {
        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;

        $data = new stdClass();
        $data->email = $objData->email;
        $data->password = $objData->password;

        $rsUsuario = Usuarios::getLogin($objData->email, $objData->password);
        $apiLogin = new ApiLogin();
        $result = $apiLogin->dadosUsuario($rsUsuario);
        if( $result != null ) {

            $succes = true;
            $message = 'Usuario OK!';
        } else {

            $succes = false;
            $message = 'Usuário ou Senha inválidos!';
        }
        echo json_encode([
            'success' => $succes,
            'data' => $result,
            'environment' => Config::getEnvironment(),
            'message' => $message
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
 * https://luzicity.com.br/app-sponsored/api-login/usuario/facebook
 * curl -H "Content-Type: application/json" -X POST -d '{ email:c26377573866200400986@sandbox.pagseguro.com.br, password:skater }' https://luzicity.com.br/app-sponsored/auth/usuario/login
 */
$app->post('/api-login/usuario/facebook', function(Request $request, Response $response, $args)
        use ($app) {

    try {

        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;

        // file_put_contents('./arquivo.log', print_r($allPostPutVars, true));
        file_put_contents('./arquivo.log', 'facebook');

        echo json_encode([
            'success' => true,
            'data' => $objData,
            'environment' => Config::getEnvironment(),
            'message' => 'E agora jose!'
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
 * file_put_contents('./arquivo.log', "carloss::notification->" . $transacaoCode);
 * 
 * https://luzicity.com.br/app-sponsored/api-login/usuario/google
 * curl -H "Content-Type: application/json" -X POST -d '{ email:c26377573866200400986@sandbox.pagseguro.com.br, password:skater }' https://luzicity.com.br/app-sponsored/auth/usuario/login
 */
$app->post('/api-login/usuario/google', function(Request $request, Response $response, $args)
        use ($app) {

    $oauth = new Usuarios();
//    $oauth->getBegin();

    try {

        $apiLogin = new ApiLogin();
        
        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;

        $data = new stdClass();
        $data->email = $objData->email;
        $data->txUserGoogle = $objData->userId;
        $rsUsuario = Usuarios::getLoginGoogle($data->email, $data->txUserGoogle);
        $result = $apiLogin->dadosUsuario($rsUsuario);
        if( $result != null ) {
            $succes = true;
            $message = 'Usuario logado com sucesso!';
        } else {

            $rsEmail = Usuarios::getMail($data->email);
            if( array_key_exists(0, $rsEmail) 
                    && isset($rsEmail[0]['id_acesso_email']) ) {
                $rsEmail = $rsEmail[0];
                $objEmail = new stdClass();
                $objEmail->txEmail = $data->email;
                $objEmail->idAuthStrategyTipo = ApiLogin::AUTH_STRATEGY_TIPO_GOOGLE;
                $objEmail->txUserGoogle = $data->txUserGoogle;
                $oauth->ativarUsuarioGoogle($objEmail);
            } else {

                file_put_contents('./arquivo.log', print_r($data, true));
                
                
//        $data->noUsuario = $objData->displayName;
//        $data->image = $objData->imageUrl;
                
                
                // salvar
            }
//            $oauth->getCommit();

            $rsUsuario = Usuarios::getLoginGoogle($data->email, $data->txUserGoogle);
            $result = $apiLogin->dadosUsuario($rsUsuario);

            if( $result != null ) {
                $succes = true;
                $message = 'Usuario OK!';
            } else {
                $succes = false;
                $message = 'Problema com usuário vindo da rede social...';            
            }
        }

        echo json_encode([
            'success' => $succes,
            'data' => $result,
            'environment' => Config::getEnvironment(),
            'message' => $message
        ]);
    } catch (\Exception $ex) {
//        $oauth->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});
