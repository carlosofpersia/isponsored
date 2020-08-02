<?php

use \Essencials\PagSeguro\Config;
use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;

use \Essencials\Model\PagseguroOrderStatus;
use \Essencials\Model\Telefones;
use \Essencials\Model\Enderecos;
use \Essencials\Model\Usuarios;
use \Essencials\Model\Imagem;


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
            $result['cdLogin'] = $objUsuario['id_login'];

            $cdUsuario = (int) $objUsuario["id_usuario"];
            $result['cdUsuario']   = $cdUsuario;
            $result['noNome']      = $objUsuario["no_nome"];
            $result['nuCpf']       = $objUsuario["nu_cpf"];
            $result['txSobremim']  = $objUsuario["tx_sobremim"];
            $result['txEmail']     = $objUsuario["tx_email"];
            $result['dtNascimento']= $objUsuario["dt_nascimento"];

            $rsTelefones = Telefones::getCdUsuario($cdUsuario);
            foreach( $rsTelefones as $key => $telefone ) {
                $result['telefone'][$key] = [
                    'cdTelefone' => $telefone['id_telefone'],
                    'txDdd' => $telefone['tx_ddd'],
                    'txTelefone' => $telefone['tx_telefone'],
                    'nuRamal' => $telefone['nu_ramal'],
                    'isMain' => $telefone['is_main']
                ];
            }

            $rsEndereco = Enderecos::getCdUsuario($cdUsuario);
            foreach( $rsEndereco as $key => $endereco ) {
                $result['endereco'][$key] = [
                    'txLocalizacaoMapa' => $endereco["tx_localizacao_mapa"],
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

            $rsImagens = Imagem::getImagensUsuario($cdUsuario);
             foreach( $rsImagens as $key => $imagem ) {
                $result['imagens'][$key] = [
                        'id_imagem' => $imagem['id_imagem'],
                        'txExtensao' => $imagem['tx_extensao'],
                        'txPath' => $imagem['tx_path']
                ];
             }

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


$app->post('/auth/usuario/perfil', 
            function(Request $request, Response $response, $args) 
            use ($app) {

    try {

        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;

        $rsUsuario = Usuarios::getFindById($objData->cdUsuario);

        if( isset($rsUsuario) && isset($rsUsuario[0]) ) {
            $objUsuario = $rsUsuario[0];

            $result = [];

            $result['isAtivo'] = ($objUsuario["is_ativo"]==1)?true:false;
            $result['isLoginMain'] = ($objUsuario["is_login_main"]==1)?true:false;
            $result['cdLogin'] = $objUsuario['id_login'];

            $cdUsuario = (int) $objUsuario["id_usuario"];
            $result['cdUsuario']   = $cdUsuario;
            $result['noNome']      = $objUsuario["no_nome"];
            $result['nuCpf']       = $objUsuario["nu_cpf"];
            $result['txSobremim']  = $objUsuario["tx_sobremim"];
            $result['txEmail']     = $objUsuario["tx_email"];
            $result['dtNascimento']= $objUsuario["dt_nascimento"];

            $rsTelefones = Telefones::getCdUsuario($cdUsuario);
            foreach( $rsTelefones as $key => $telefone ) {
                $result['telefone'][$key] = [
                    'cdTelefone' => $telefone['id_telefone'],
                    'txDdd' => $telefone['tx_ddd'],
                    'txTelefone' => $telefone['tx_telefone'],
                    'nuRamal' => $telefone['nu_ramal'],
                    'isMain' => $telefone['is_main']
                ];
            }

            $rsEndereco = Enderecos::getCdUsuario($cdUsuario);
            foreach( $rsEndereco as $key => $endereco ) {
                $result['endereco'][$key] = [
                    'txLocalizacaoMapa' => $endereco["tx_localizacao_mapa"],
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

            $rsImagens = Imagem::getImagensUsuario($cdUsuario);
             foreach( $rsImagens as $key => $imagem ) {
                $result['imagens'][$key] = [
                        'id_imagem' => $imagem['id_imagem'],
                        'txExtensao' => $imagem['tx_extensao'],
                        'txPath' => $imagem['tx_path']
                ];
             }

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
            $message = 'Usuario OK!';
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

