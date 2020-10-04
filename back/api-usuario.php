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
 * https://luzicity.com.br/app-sponsored/auth/usuario/login
 * curl -H "Content-Type: application/json" -X POST -d '{ email:c26377573866200400986@sandbox.pagseguro.com.br, password:skater }' https://luzicity.com.br/app-sponsored/auth/usuario/login
 */
$app->post('/auth/usuario/login', function(Request $request, Response $response, $args)
        use ($app) {

    try {

        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;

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
            $result['isAtivo'] = $objUsuario["is_ativo"];
            $result['isNewsletter'] = $objUsuario["is_newsletter"];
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
            $valorTotalByUsuario = PagseguroOrderStatus::getValorTotalByUsuario($cdUsuario);
            $vlCreditoPago = $valorTotalByUsuario['vl_credito_pago'];
            $vlGastoCarteira = $valorTotalByUsuario['vl_gasto_carteira'];
            $vlSaldoLiquido = $valorTotalByUsuario['vl_saldo_liquido'];
            $result['vlSaldo'] = [
                'vlCreditoPago' => $vlCreditoPago,
                'vlGastoCarteira' => $vlGastoCarteira,
                'vlSaldoLiquido' => $vlSaldoLiquido,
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
 * curl -H "Content-Type: application/json" -X POST -d '{ "cdUsuario":"14" }' https://luzicity.com.br/app-sponsored/auth/usuario/perfil
 */
$app->post('/auth/usuario/perfil', function(Request $request, Response $response, $args)
        use ($app) {

    try {

        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;

        $rsUsuario = Usuarios::getFindById($objData->cdUsuario);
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
            $result['txEmail'] = $objUsuario["email_principal"];
            $result['isAtivo'] = $objUsuario["is_ativo"];
            $result['isNewsletter'] = $objUsuario["is_newsletter"];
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
            $valorTotalByUsuario = PagseguroOrderStatus::getValorTotalByUsuario($cdUsuario);
            $vlCreditoPago = $valorTotalByUsuario['vl_credito_pago'];
            $vlGastoCarteira = $valorTotalByUsuario['vl_gasto_carteira'];
            $vlSaldoLiquido = $valorTotalByUsuario['vl_saldo_liquido'];
            $result['vlSaldo'] = [
                'vlCreditoPago' => $vlCreditoPago,
                'vlGastoCarteira' => $vlGastoCarteira,
                'vlSaldoLiquido' => $vlSaldoLiquido,
            ];
            $succes = true;
            $message = 'Usuario OK!';
        } else {
            $result = [];
            $succes = false;
            $message = 'Perfil nao encontrado!';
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
 * https://luzicity.com.br/app-sponsored/auth/usuario/forgotpassword
 * 
 * curl -H "Content-Type: application/json" -X POST -d '{"txEmail":"carloseduardophp@gmail.com"}' https://luzicity.com.br/app-sponsored/auth/usuario/forgotpassword
 * 
 */
$app->post('/auth/usuario/forgotpassword', function(
        Request $request, Response $response, $args) use ($app) {
    try {
        $requestParamter = $request->getParsedBody();
        $txEmail = $requestParamter['txEmail'];
        $rsEmail = Usuarios::getMail($txEmail);
        if (array_key_exists(0, $rsEmail)) {
            $rsEmail = $rsEmail[0];
            if ($rsEmail['is_usuario_ativo'] === '1') {
                $dataNow = new \DateTime();
                $timestampNow = $dataNow->getTimestamp();
                $data = date("d/m/Y H:i:s", $timestampNow);
                $succes = true;
                $uniqueId = md5(uniqid(rand(), true));
                $timestampUnique = $uniqueId . '_' . $timestampNow;
                $objEmail = new stdClass();
                $objEmail->txEmail = $rsEmail['tx_email'];
                $objEmail->txTokenTimestamp = $timestampUnique;
                $usuario = new Usuarios();
                $usuario->reToken($objEmail);
                $result = sendVerificationEmail($data, $txEmail, './template-frontend/template-email-forgot.html', 'Resetar senha APP Sponsor-ME Sports - COD: ', $timestampUnique);
                $message = "Cadastre sua nova senha atraves do link enviado ao seu e-mail";
            } else {
                throw new Exception("Usuario deve ativar a senha enviada ao e-mail, caso expirada, refaca seu cadastro.");
            }
        } else {
            throw new Exception("Usuario nao existe, faca seu cadastro.");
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
 * https://luzicity.com.br/app-sponsored/auth/usuario/resetpassword
 */
$app->post('/auth/usuario/resetpassword', function(
        Request $request, Response $response, $args) use ($app) {

    $requestParamter = $request->getParsedBody();
    $txEmail = $requestParamter['txEmail'];
    $txHash = $requestParamter['txHash'];
    $txSenha = $requestParamter['txSenha'];
    $txResenha = $requestParamter['txResenha'];
    $dataNow = new \DateTime();

    try {

        if (empty($txHash)) {
            throw new Exception('Token obrigatorio!');
        }
        if (empty($txEmail)) {
            throw new Exception('E-mail obrigatorio!');
        }
        if (empty($txSenha)) {
            throw new Exception('Senha obrigatoria!');
        }
        if (empty($txResenha)) {
            throw new Exception('Confirmacao obrigatoria!');
        }
        if ($txSenha != $txResenha) {
            throw new Exception('Senha nao confirmada');
        }
        if (strlen($txSenha) < 6) {
            throw new Exception('Proibido senha menor que 6 caracteres');
        }

        $succes = false;
        $rsEmail = Usuarios::getMail($txEmail);
        if (array_key_exists(0, $rsEmail)) {
            $rsEmail = $rsEmail[0];
            if ($rsEmail['is_usuario_ativo'] === '1') {

                if ($rsEmail['tx_token_timestamp'] === $txHash) {
                    $timestampToken = preg_replace("/^.*_([^0-9]*)/", "${1}", $txHash);
                    $arrData = explode("-", date("Y-m-d", $timestampToken));
                    $arrHora = explode(":", date("H:i:s", $timestampToken));
                    $datatimeTokenFim = mktime($arrHora[0], $arrHora[1], $arrHora[2], $arrData[1], $arrData[2] + 20, $arrData[0]);
                    $timestampNow = $dataNow->getTimestamp();
                    if ($timestampNow <= $datatimeTokenFim) {
                        $succes = true;
                        $objEmail = new stdClass();
                        $objEmail->idAcessoEmail = $rsEmail['id_acesso_email'];
                        $objEmail->idUsuario = $rsEmail['id_usuario'];
                        $objEmail->txEmail = $rsEmail['tx_email'];
                        $objEmail->txTokenTimestamp = $txHash;
                        $objEmail->txSenha = $txSenha;
                        $usuario = new Usuarios();
                        $usuario->resetarSenha($objEmail);
                    } else {
                        throw new Exception('Token invalido, refaca o cadastro.');
                    }
                } else {
                    throw new Exception('Token invalido, refaca o cadastro.');
                }
            }
        }

        /*
          $response->getBody()->write(
          file_get_contents(
          './template-frontend/template-form-reset.html'), __DIR__);
         */

        $message = 'Senha salva com sucesso!';
        return $message;
    } catch (\Exception $ex) {
        return $ex->getMessage();
    }
});

/**
 * https://luzicity.com.br/app-sponsored/auth/usuario/novo
 */
$app->post('/auth/usuario/novo', function(Request $request, Response $response, $args)
        use ($app) {
    try {
        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;
        if ($objData->txSenha != $objData->txResenha) {
            throw new Exception("Senha nao confirma.");
        }
        $rsEmail = Usuarios::getMail($objData->txEmail);
        $dataNow = new \DateTime();
        $timestampNow = $dataNow->getTimestamp();
        $uniqueId = md5(uniqid(rand(), true));
        $timestampUnique = $uniqueId . '_' . $timestampNow;
        if (array_key_exists(0, $rsEmail)) {
            $rsEmail = $rsEmail[0];
            if ($rsEmail['is_usuario_ativo'] === '1') {

                throw new Exception("Usuario existente!");
            }
            $objEmail = new stdClass();
            $objEmail->txEmail = $rsEmail['tx_email'];
            $objEmail->txTokenTimestamp = $timestampUnique;
            $usuario = new Usuarios();
            $usuario->reToken($objEmail);
            $result = sendVerificationEmail($rsEmail['no_nome'], $objEmail->txEmail, './template-frontend/template-email-active.html', 'E-mail de ativacao APP Sponsor-ME Sports - COD: ', $timestampUnique);
            $succes = true;
            $message = 'Usuario tem um pre-cadastro, ative-o pelo seu e-mail na caixa de entrada.';
        } else {
            $objEmail = new stdClass();
            $objEmail->noNome = $objData->noNome;
            $objEmail->txEmail = $objData->txEmail;
            $objEmail->txTokenTimestamp = $timestampUnique;
            $arrDtNascimento = explode('/', $objData->dtNascimento);
            $data = mktime(0, 0, 0, $arrDtNascimento[1], $arrDtNascimento[0], $arrDtNascimento[2]);
            $dataEn = date('Y-m-d', $data);
            $objEmail->txTelefoneCompleto = $objData->txTelefoneCompleto;
            $objEmail->dtNascimento = $dataEn;
            $objEmail->txSenha = $objData->txSenha;
            $usuario = new Usuarios();
            $usuario->salvarUsuario($objEmail);
            $result = sendVerificationEmail($objEmail->noNome, $objEmail->txEmail, './template-frontend/template-email-active.html', 'E-mail de ativacao APP Sponsor-ME Sports - COD: ', $timestampUnique);
            $succes = true;
            $message = 'Usuario salvo com sucesso, ative-o pelo seu e-mail na caixa de entrada.';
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
 * Salvar Multiplas Imagens no Servidor.
 * @link https://luzicity.com.br/app-sponsored/usuario/upload/save
 */
$app->post('/auth/usuario/{cdUsuario}/upload/save', function(Request $request, Response $response, $args) use ($app) {
    
    $allPostPutVars = $request->getParsedBody();
    $objData = (object) $allPostPutVars;

    $usuario = new Usuarios();

    Imagem::$ARR_FULL_PATH = [];

    try {

        $cdUsuario = $args['cdUsuario'];
        $cdUsuarioAux = $objData->cdUsuario;
        if( $cdUsuario != $cdUsuarioAux ) {
            throw new Exception('Usuario invalido.');
        }
        $arrPhotos = $objData->arrPhotos;
        $usuario->getBegin();

        foreach($arrPhotos as $key=>$photos ) {
            $pathUpload = "./assets/usuarios/{$cdUsuario}/";
            $extensao = 'png';
            $pathFull = Imagem::saveImageUsuario($cdUsuario, $photos, $pathUpload, $extensao);
            $cdImagem = $usuario->saveImagemUsuario($cdUsuario, $extensao, $pathFull);
            Imagem::$ARR_FULL_PATH[$cdImagem] = $pathFull;
        }

// file_put_contents('./arquivo.log', Imagem::$ARR_FULL_PATH);

        $usuario->getCommit();

        echo json_encode([
            'success' => true,
            'data' => Imagem::$ARR_FULL_PATH,
            'environment' => Config::getEnvironment(),
            'message' => 'Salvo com sucesso.'
        ]);
    } catch (\Exception $ex) {
        $usuario->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});



/**
 * Salvar Multiplas Imagens no Servidor.
 * @link https://luzicity.com.br/app-sponsored/usuario/14/upload/excluir
 */
$app->post('/auth/usuario/{cdUsuario}/upload/excluir', function(Request $request, Response $response, $args) use ($app) {
    
    $allPostPutVars = $request->getParsedBody();
    $objData = (object) $allPostPutVars;

    $usuario = new Usuarios();

    Imagem::$ARR_FULL_PATH = [];

    try {

        $cdUsuario = $args['cdUsuario'];
        $cdUsuarioAux = $objData->cdUsuario;
        if( $cdUsuario != $cdUsuarioAux ) {
            throw new Exception('Usuario invalido.');
        }

        $usuario->getBegin();

        $usuario->exlcuirImagemUsuario($cdUsuarioAux, $objData->cdImagem);
        unlink($objData->txPath);

// file_put_contents('./arquivo.log', Imagem::$ARR_FULL_PATH);

        $usuario->getCommit();

        echo json_encode([
            'success' => true,
            'data' => Imagem::$ARR_FULL_PATH,
            'environment' => Config::getEnvironment(),
            'message' => 'Salvo com sucesso.'
        ]);
    } catch (\Exception $ex) {
        $usuario->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});



/**
 * https://luzicity.com.br/app-sponsored/auth/usuario/update/save
 */
$app->put('/auth/usuario/update/save', function(Request $request, Response $response, $args) use ($app) {

    $allPostPutVars = $request->getParsedBody();
    $objData = (object) $allPostPutVars;
    try {

        $objUsuario = new stdClass();
        $objUsuario->cdUsuario = $objData->cdUsuario;
        $objUsuario->noNome = $objData->noNome;
        $objUsuario->nuCpf = preg_replace('/[^0-9]/', '', $objData->nuCpf);
        $objUsuario->txSobremim = $objData->txSobremim;
        $objUsuario->txDescricao = $objData->txDescricao;
        $objUsuario->isNewsletter = $objData->isNewsletter ? 1 : 0;
        $objUsuario->isAtivo = $objData->isAtivo ? 1 : 0;
        $arrDtNascimento = explode('/', $objData->dtNascimento);
        $data = mktime(0, 0, 0, $arrDtNascimento[1], $arrDtNascimento[0], $arrDtNascimento[2]);
        $objUsuario->dtNascimento = date('Y-m-d', $data);

        $objTelefone = new stdClass();
        $objTelefone->cdUsuario = $objData->cdUsuario;
        $txTelefoneCompleto = preg_replace('/[^0-9]/', '', $objData->txTelefoneCompleto);
        $objTelefone->txDdd = substr($txTelefoneCompleto, 0, 2);
        $objTelefone->txTelefone = substr($txTelefoneCompleto, 2);

        $objEndereco = new stdClass();
        $objEndereco->cdUsuario = $objData->cdUsuario;
        $objEndereco->city = $objData->txEndereco['city'];
        $objEndereco->complement = $objData->txEndereco['complement'];
        $objEndereco->country = $objData->txEndereco['country'];
        $objEndereco->district = $objData->txEndereco['district'];
        $objEndereco->state = $objData->txEndereco['state'];
        $objEndereco->number = $objData->txEndereco['number'];
        $objEndereco->postalCode = preg_replace('/[^0-9]/', '', $objData->txEndereco['postalCode']);
        $objEndereco->street = $objData->txEndereco['street'];
        $objEndereco->streetResume = $objData->txEndereco['streetResume'];
        $objEndereco->txLatitude = $objData->txEndereco['txLatitude'];
        $objEndereco->txLongitude = $objData->txEndereco['txLongitude'];

        $usuario = new Usuarios();
        $usuario->updateUsuario($objUsuario, $objTelefone, $objEndereco);

        // file_put_contents('./arquivo.log', $objData->txEndereco['txLatitude']);

        // throw new Exception('Token obrigatorio!');
        $succes = true;
        $message = "Alterado com sucesso!";

        echo json_encode([
            'success' => $succes,
            'data' => [],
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
 * https://luzicity.com.br/app-sponsored/auth/usuario/active/hash/{txHash}/e-mail/{txEmail}
 */
$app->get('/auth/usuario/active/hash/{txHash}/e-mail/{txEmail}', function(Request $request, Response $response, $args) use ($app) {

    $dataNow = new \DateTime();
    $txHash = $args['txHash'];
    $txEmail = $args['txEmail'];
    try {

        if (empty($txHash)) {
            throw new Exception('Token obrigatorio!');
        }
        if (empty($txEmail)) {
            throw new Exception('E-mail obrigatorio!');
        }
        $succes = false;
        $rsEmail = Usuarios::getMail($txEmail);
        if (array_key_exists(0, $rsEmail)) {
            $rsEmail = $rsEmail[0];
            if ($rsEmail['is_usuario_ativo'] === '1') {
                throw new Exception('Usuario ativo!');
            } else {
                if ($rsEmail['tx_token_timestamp'] === $txHash) {
                    $timestampToken = preg_replace("/^.*_([^0-9]*)/", "${1}", $txHash);
                    $arrData = explode("-", date("Y-m-d", $timestampToken));
                    $arrHora = explode(":", date("H:i:s", $timestampToken));
                    $datatimeTokenFim = mktime($arrHora[0], $arrHora[1], $arrHora[2], $arrData[1], $arrData[2] + 20, $arrData[0]);
                    $timestampNow = $dataNow->getTimestamp();
                    if ($timestampNow <= $datatimeTokenFim) {
                        $succes = true;
                        $objEmail = new stdClass();
                        $objEmail->idAcessoEmail = $rsEmail['id_acesso_email'];
                        $objEmail->idUsuario = $rsEmail['id_usuario'];
                        $objEmail->txTokenTimestamp = '-';
                        $usuario = new Usuarios();
                        $usuario->ativarUsuario($objEmail);
                    } else {
                        throw new Exception('Token invalido, refaca o cadastro.');
                    }
                } else {
                    throw new Exception('Token invalido, refaca o cadastro.');
                }
            }
        }
        $response->getBody()->write('<html>');
        $response->getBody()->write('<head></head>');
        $response->getBody()->write('<body>');
        $response->getBody()->write('<p>');
        $response->getBody()->write('E-mail: ' . $txEmail);
        $response->getBody()->write('</p>');
        $response->getBody()->write('<p>');
        $response->getBody()->write('Data: ' . date('d/m/Y H:i:s', $dataNow->getTimestamp()));
        $response->getBody()->write('</p>');
        $response->getBody()->write('<p>');
        $response->getBody()->write('Bem vindo! agora voce faz parte de nossa familia skateboard!');
        $response->getBody()->write('</p>');
        $response->getBody()->write('<p>');
        $response->getBody()->write('Pode fechar essa janela e acessar o sistema.');
        $response->getBody()->write('</p>');
        $response->getBody()->write('</body>');
        $response->getBody()->write('</html>');
        return $response;
    } catch (\Exception $ex) {
        $response->getBody()->write('<html>');
        $response->getBody()->write('<head></head>');
        $response->getBody()->write('<body>');
        $response->getBody()->write('<p>');
        $response->getBody()->write('E-mail: ' . $txEmail);
        $response->getBody()->write('</p>');
        $response->getBody()->write('<p>');
        $response->getBody()->write('Data: ' . date('d/m/Y H:i:s', $dataNow->getTimestamp()));
        $response->getBody()->write('</p>');
        $response->getBody()->write('<p>');
        $response->getBody()->write($ex->getMessage());
        $response->getBody()->write('</p>');
        $response->getBody()->write('<p>');
        $response->getBody()->write('Pode fechar essa janela e acessar o sistema.');
        $response->getBody()->write('</p>');
        $response->getBody()->write('</body>');
        $response->getBody()->write('</html>');
    }
});

function sendVerificationEmail($txNome, $txEmail, $msgHTML, $subject, $timestampUnique) {

    $mail = new PHPMailer(true);
    try {
        $mail->isSendmail();
        $mail->setFrom('sponsorme@luzicity.com.br', 'Sponsor-ME!');
        $mail->addAddress($txEmail, $txNome);
        $mail->Subject = $subject . substr($timestampUnique, 0, 5);

        $template = file_get_contents($msgHTML);
        $replace_array = array(
            ':txEmail' => $txEmail
            , ':txTimestampUnique' => $timestampUnique
            , ':noNome' => $txNome);

        $finalHtml = strtr($template, $replace_array);
        $mail->msgHTML($finalHtml, __DIR__);

        $mail->AltBody = "OPA - de: {$txNome}\ne-mail:{$txEmail}";

        $mail->send();
        return 'Message has been sent';
    } catch (Exception $e) {
        return 'Message could not be sent. Mailer Error: ' . $mail->ErrorInfo;
    }
}
