<?php

use \Essencials\PagSeguro\Config;
use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;
use \Essencials\Model\PagseguroOrderStatus;
use \Essencials\Model\Telefones;
use \Essencials\Model\Enderecos;
use \Essencials\Model\Usuarios;
use \Essencials\Model\Imagem;
use \Essencials\Utils;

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
        
        file_put_contents('./arquivo.log', print_r($_SERVER, true));

        $rsUsuario = Usuarios::getLogin($objData->email, $objData->password);

        if (isset($rsUsuario) && isset($rsUsuario[0])) {

            $objUsuario = $rsUsuario[0];

            $result = [];

            $result['isAtivo'] = ($objUsuario["is_ativo"] == 1) ? true : false;
            $result['isLoginMain'] = ($objUsuario["is_login_main"] == 1) ? true : false;
            $result['cdLogin'] = $objUsuario['id_login'];

            $cdUsuario = (int) $objUsuario["id_usuario"];
            $result['cdUsuario'] = $cdUsuario;
            $result['noNome'] = $objUsuario["no_nome"];
            $result['nuCpf'] = $objUsuario["nu_cpf"];
            $result['txSobremim'] = $objUsuario["tx_sobremim"];
            $result['txDescricao'] = $objUsuario["tx_descricao"];
            $result['isNewsletter'] = ($objUsuario["is_newsletter"]) == 1 ? true : false;
            $result['txEmail'] = $objUsuario["email_principal"];
            $result['dtNascimento'] = date_format(date_create($objUsuario["dt_nascimento"]), 'd/m/Y');
            $result['nuIdade'] = Utils::descobrirIdade($objUsuario["dt_nascimento"]);

            $result['txTelefone'] = [];
            $rsTelefones = Telefones::getIsMainByCdUsuario($cdUsuario);
            $result['txTelefoneCompleto'] = '';
            if(array_key_exists(0, $rsTelefones) 
                    && $rsTelefones[0][is_main] == true) {
                $telefone = $rsTelefones[0];
                $result['txTelefone'] = [
                    'cdTelefone' => $telefone['id_telefone'],
                    'txDdd' => $telefone['tx_ddd'],
                    'txTelefone' => $telefone['tx_telefone'],
                    'nuRamal' => $telefone['nu_ramal'],
                    'isMain' => $telefone['is_main']
                ];
                $result['txTelefoneCompleto'] = $telefone['tx_ddd'] . $telefone['tx_telefone'];
            }

            $rsEndereco = Enderecos::getIsMainByCdUsuario($cdUsuario);
            $result['txEndereco'] = [
                    'txLatitude' => '',
                    'txLongitude' => '',
                    'cdEndereco' => '',
                    'postalCode' => '',
                    'street' => '',
                    'streetResume' => '',
                    'number' => '',
                    'complement' => '',
                    'district' => '',
                    'city' => '',
                    'state' => '',
                    'country' => '',
                    'isEnvioCorreios' => '',
                    'isMain' => '',
                ];
            if(array_key_exists(0, $rsEndereco) 
                    && $rsEndereco[0]['is_main'] == true ) {
                $endereco = $rsEndereco[0];
                $result['txEndereco'] = [
                    'txLatitude' => $endereco["tx_latitude"],
                    'txLongitude' => $endereco["tx_longitude"],
                    'cdEndereco' => $endereco['id_endereco'],
                    'postalCode' => $endereco['nu_cep'],
                    'street' => $endereco['tx_endereco'],
                    'streetResume' => $endereco['tx_endereco_resumido'],
                    'number' => $endereco['tx_numero'],
                    'complement' => $endereco['tx_complemento'],
                    'district' => $endereco['tx_bairro'],
                    'city' => $endereco['tx_cidade'],
                    'state' => $endereco['tx_uf'],
                    'country' => $endereco['tx_pais'],
                    'isEnvioCorreios' => $endereco['is_envio_correios'],
                    'isMain' => $endereco['is_main']
                ];
            }
            $imagem = new Imagem();
            $rsImagens = $imagem->getImagensUsuario($cdUsuario);
            $result['arrImagens'] = [];
            foreach ($rsImagens as $key => $imagem) {
                $result['arrImagens'][$key] = [
                    'cdImagem' => $imagem['id_imagem'],
                    'txExtensao' => $imagem['tx_extensao'],
                    'txPath' => $imagem['tx_path']
                ];
            }
            
            $pagSeguroOrderStatus = new PagseguroOrderStatus();
            $valorTotalByUsuario = $pagSeguroOrderStatus->getValorTotalByUsuario($cdUsuario);
            $result['vlSaldo'] = [
                'vlCreditoPago' => (float) $valorTotalByUsuario['vl_credito_pago'],
                'vlGastoCarteira' => (float) $valorTotalByUsuario['vl_gasto_carteira'],
                'vlSaldoLiquido' => (float) $valorTotalByUsuario['vl_saldo_liquido']
            ];
            $succes = true;
            $message = 'Usuario OK!';            
            
        } else {

            $result = [];
            $succes = false;
            $message = 'Usuario ou Senha invalidos!';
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

    try {

        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;

        
        $data = new stdClass();
        $data->noUsuario = $objData->displayName;
        $data->txResumo = $objData->userId;
        
        file_put_contents('./arquivo.log', $objData->displayName);
        
        // file_put_contents('./arquivo.log', print_r($allPostPutVars, true));
        // file_put_contents('./arquivo.log', 'google');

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
