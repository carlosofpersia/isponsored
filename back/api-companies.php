<?php

/**
 * /pages/api-companies.php
 * 
 * 
 */
use \Essencials\PagSeguro\Config;
use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;
use \Essencials\Model\Empresa;
use \Essencials\Model\Enderecos;
use \Essencials\Model\Telefones;
use \Essencials\Model\Imagem;
use \Essencials\Model\Categoria;
use \Essencials\Model\Produtos;
use \Essencials\Model\PedidoFormaCompra;

class ApiCompanies {
    const TIPO_PRODUTO_FISICO = 1;
}

/**
 * Lista as empresas que o usuário pode visualizar.
 * @link http://luzicity.com.br/app-sponsored/companies/list/user/14
 */
$app->get('/companies/list/user/{cdUser}'
        , function(Request $request, Response $response, $args) use ($app) {
    try {

        $cdUser = 0;
        if (isset($args['cdUser'])) {
            $cdUser = $args['cdUser'];
        }

        //empresas
        $empresas = Empresa::listByUser($cdUser);
        $arrEmpresas = array_map(function($arr) {
            return [
                'cdEmpresa' => (int) $arr["cd_empresa"],
                'noFantasia' => $arr["no_fantasia"],
                'noRazaoSocial' => $arr["no_razao_social"],
                'nuCnpjCpf' => $arr["nu_cnpj_cpf"],
                'isDiretor' => $arr['is_diretor'],
                'cdUsuario' => $arr["cd_usuario"],
                'nuPrazoMaximo' => $arr["nu_prazo_maximo"],
                'vlMinimo' => $arr["vl_minimo"],
                'txResumo' => $arr["tx_resumo"],
                'isAtivo' => $arr["is_ativo"],
                'txDescricao' => $arr["tx_descricao"],
            ];
        }, $empresas);

        echo json_encode([
            'success' => true,
            'data' => $arrEmpresas,
            'environment' => Config::getEnvironment(),
            'message' => 'Empresas encontradas: ' . count($arrEmpresas)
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
 * Lista as empresas que o usuário pode visualizar.
 * @link http://luzicity.com.br/app-sponsored/companies/view/2/user/14
 */
$app->get('/companies/view/{cdCompany}/user/{cdUser}'
        , function($req, $res, $args) use ($app) {
    try {

        $cdUser = 0;
        if (isset($args['cdUser'])) {
            $cdUser = $args['cdUser'];
        }

        $cdCompany = 0;
        if (isset($args['cdCompany'])) {
            $cdCompany = $args['cdCompany'];
        }

        $detail = Empresa::getDetailById($cdCompany);
        if (array_key_exists(0, $detail)) {
            $detail = $detail[0];
            $arrDetail = ['cdEmpresa' => (int) $detail['cd_empresa']
                , 'noRazaoSocial' => $detail['no_razao_social']
                , 'noFantasia' => $detail['no_fantasia']
                , 'nuCnpjCpf' => $detail['nu_cnpj_cpf']
                , 'cdUsuario' => $detail['cd_usuario']
                , 'isDiretor' => $detail['cd_usuario'] == $cdUser ? true : false
                , 'txCurrentPosition' => $detail['tx_coordinates_position']
                , 'noUsuario' => $detail['no_nome']
                , 'nuPrazoMaximo' => $detail['nu_prazo_maximo']
                , 'vlMinimo' => $detail['vl_minimo']
                , 'txResumo' => $detail['tx_resumo']
                , 'txDescricao' => $detail['tx_descricao']
                , 'nuOrdem' => $detail['nu_ordem']
                , 'isAtivo' => (boolean) $detail['is_ativo']];
        }

        $telefones = Telefones::getTelefonesByEmpresa($cdCompany);
        $arrTelefones = [];
        foreach ($telefones as $key => $telefone) {
            $arrTelefones[$key]['cdTelefone'] = (int) $telefone['cd_telefone'];
            $arrTelefones[$key]['txDdd'] = $telefone['tx_ddd'];
            $arrTelefones[$key]['txTelefone'] = $telefone['tx_telefone'];
            $arrTelefones[$key]['nuRamal'] = $telefone['nu_ramal'];
            $arrTelefones[$key]['isMain'] = (boolean) $telefone['is_main'];
            $arrTelefones[$key]['cdUsuario'] = (int) $telefone['cd_usuario'];
            $arrTelefones[$key]['noUsuario'] = $telefone['no_nome'];
        }

        $enderecos = Enderecos::getEnderecosByEmpresa($cdCompany);
        $arrEnderecos = [];
        foreach ($enderecos as $key => $endereco) {
            $arrEnderecos[$key]['cdEndereco'] = (int) $endereco['cd_endereco'];
            $arrEnderecos[$key]['nuCep'] = $endereco['nu_cep'];
            $arrEnderecos[$key]['txEndereco'] = $endereco['tx_endereco'];
            $arrEnderecos[$key]['txNumero'] = $endereco['tx_numero'];
            $arrEnderecos[$key]['txComplemento'] = $endereco['tx_complemento'];
            $arrEnderecos[$key]['txBairro'] = $endereco['tx_bairro'];
            $arrEnderecos[$key]['txCidade'] = $endereco['tx_cidade'];
            $arrEnderecos[$key]['txUf'] = $endereco['tx_uf'];
            $arrEnderecos[$key]['txPais'] = $endereco['tx_pais'];
            $arrEnderecos[$key]['txLatitude'] = $endereco['tx_latitude'];
            $arrEnderecos[$key]['txLongitude'] = $endereco['tx_longitude'];
            $txCurrentPosition = '';
            if (!empty($endereco['tx_latitude']) && !empty($endereco['tx_longitude'])) {
                $txCurrentPosition = substr($endereco['tx_latitude'], 0, 10) . ', ' . substr($endereco['tx_longitude'], 0, 10);
            }
            $arrEnderecos[$key]['txCurrentPosition'] = $txCurrentPosition;
            $arrEnderecos[$key]['txEnderecoResumido'] = $endereco['tx_endereco_resumido'];
            $arrEnderecos[$key]['isEnvioCorreios'] = (boolean) $endereco['is_envio_correios'];
            $arrEnderecos[$key]['isMain'] = (boolean) $endereco['is_main'];
            $arrEnderecos[$key]['cdUsuario'] = (int) $endereco['cd_usuario'];
            $arrEnderecos[$key]['noUsuario'] = $endereco['no_nome'];
        }

        $imagem = new Imagem();
        $imagens = $imagem->getImagensEmpresa($cdCompany);
        $arrImagens = [];
        foreach ($imagens as $key => $imagem) {
            $arrImagens[$key]['cdEmpresa'] = $imagem['cd_empresa'];
            $arrImagens[$key]['cdImagem'] = $imagem['cd_imagem'];
            $arrImagens[$key]['isCapa'] = (boolean) $imagem['is_main'];
            $arrImagens[$key]['txExtensao'] = $imagem['tx_extensao'];
            $arrImagens[$key]['txPath'] = $imagem['tx_path'];
        }

        $categorias = Categoria::getCategoriaByEmpresa($cdCompany);
        $arrCategorias = [];
        foreach ($categorias as $key => $categoria) {
            $arrCategorias[$key]['cdCategoria'] = (int) $categoria['cd_categoria'];
            $arrCategorias[$key]['noCategoria'] = $categoria['no_categoria'];
            $arrCategorias[$key]['cdEmpresa'] = (int) $categoria['cd_empresa'];
            $arrCategorias[$key]['cdCategoriaPai'] = (int) $categoria['cd_categoria_pai'];
        }

        $pedidoFormaCompras = PedidoFormaCompra::comboAll();
        $arrPedidoFormaCompra = [];
        foreach ($pedidoFormaCompras as $key => $pedidoFormaCompra) {
            $arrPedidoFormaCompra[$key]['cdPedidoFormaCompra'] = (int) $pedidoFormaCompra['id_pedido_forma_compra'];
            $arrPedidoFormaCompra[$key]['isCombo'] = $pedidoFormaCompra['is_combo'];
            $arrPedidoFormaCompra[$key]['noPedidoFormaCompra'] = $pedidoFormaCompra['no_forma_compra'];
            $arrPedidoFormaCompra[$key]['dsPedidoFormaCompra'] = $pedidoFormaCompra['ds_forma_compra'];
        }
        
        $listTipoProduto = Produtos::listTipoProduto($cdCompany);
        $arrTipoProduto = [];
        foreach ($listTipoProduto as $key => $tipoProduto) {
            $arrTipoProduto[$key]['cdTipoProduto'] = (int) $tipoProduto['id_tipo_produto'];
            $arrTipoProduto[$key]['noTipoProduto'] = $tipoProduto['no_tipo_produto'];
        }

        $arrEmpresa = ['detail' => $arrDetail
            , 'telefones' => $arrTelefones
            , 'enderecos' => $arrEnderecos
            , 'imagens' => $arrImagens
            , 'categorias' => $arrCategorias
            , 'pedidoFormaCompras' => $arrPedidoFormaCompra
            , 'tipoProduto' => $arrTipoProduto
        ];
        echo json_encode([
            'success' => true,
            'data' => $arrEmpresa,
            'environment' => Config::getEnvironment(),
            'message' => 'OK!'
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
 * New companie.
 * @link https://luzicity.com.br/app-sponsored/companies/new/user/14
 */
$app->post('/companies/new/user/{cdUser}'
        , function($req, $res, $args) use ($app) {

    $objEmpresa = new Empresa();
    $objEmpresa->getBegin();
    try {

        $cdUser = $args['cdUser'];
        if (isset($args['cdUser'])) {
            $cdUser = $args['cdUser'];
        }

        $allPostPutVars = $req->getParsedBody();
        $objData = (object) $allPostPutVars;

        $data = [];
        $data['cdUsuario'] = $cdUser;
        $data['cdPedido'] = '';
        $data['noRazaoSocial'] = $objData->empresa['noRazaoSocial'];
        $data['noFantasia'] = $objData->empresa['noFantasia'];
        $data['nuCnpjCpf'] = preg_replace('/[^0-9]/', '', $objData->empresa['nuCnpjCpf']);
        $data['txInscricao'] = $objData->empresa['txInscricao'];
        $data['dsEmailXml'] = $objData->empresa['dsEmailXml'];
        $cdEmpresa = $objEmpresa->saveEmpresa($data);
        $objEmpresa->saveEmpresaTipoProduto($cdEmpresa, ApiCompanies::TIPO_PRODUTO_FISICO);

        $arrTelefone = [];
        $txTelefoneCompleto = preg_replace("/[^0-9]/", '', $objData->telefones['txTelefoneFull']);
        $arrTelefone['txDdd'] = substr($txTelefoneCompleto, 0, 2);
        $arrTelefone['txTelefone'] = substr($txTelefoneCompleto, 2);
        $arrTelefone['cdUsuario'] = null;

        $objTelefone = new Telefones($objEmpresa->getSqlTransaction());
        $cdTelefone = $objTelefone->saveTelefone($arrTelefone);

        $objEmpresa->saveEmpresaTelefone($cdEmpresa, $cdTelefone, $cdUser);

        $arrEndereco = [];
        $arrEndereco['cdUsuario'] = null;
        $arrEndereco['nuCep'] = preg_replace('/[^0-9]/', '', $objData->enderecos['enderecoPostalCode']);
        $arrEndereco['txEndereco'] = $objData->enderecos['enderecoStreet'];
        $arrEndereco['txEnderecoResumido'] = $objData->enderecos['enderecoSmallStreet'];
        $arrEndereco['isEnvioCorreios'] = $objData->enderecos['isEnvioCorreios'];
        $arrEndereco['txNumero'] = $objData->enderecos['enderecoNumber'];
        $arrEndereco['txComplemento'] = $objData->enderecos['enderecoComplement'];
        $arrEndereco['txBairro'] = $objData->enderecos['enderecoDistrict'];
        $arrEndereco['txCidade'] = $objData->enderecos['enderecoCity'];
        $arrEndereco['txUf'] = $objData->enderecos['enderecoState'];
        $arrEndereco['txPais'] = $objData->enderecos['enderecoCountry'];
        $arrEndereco['txLatitude'] = $objData->enderecos['txCurrentPosition']['lat'];
        $arrEndereco['txLongitude'] = $objData->enderecos['txCurrentPosition']['lng'];

        if (array_key_exists('txCurrentPosition', $objData->enderecos) 
                && !empty($objData->enderecos['txCurrentPosition']['lat']) 
                && !empty($objData->enderecos['txCurrentPosition']['lng'])) {

            $arrEndereco['txLatitude'] = $objData->enderecos['txCurrentPosition']['lat'];
            $arrEndereco['txLongitude'] = $objData->enderecos['txCurrentPosition']['lng'];
        } else if (!empty ($objData->enderecos['txCurrentPosition'])) {
            $arrCurrentPosition = [];
            preg_match('/(.*),(.*)/', $objData->enderecos['txCurrentPosition'], $arrCurrentPosition);
            $arrEndereco['txLatitude'] = trim($arrCurrentPosition[1]);
            $arrEndereco['txLongitude'] = trim($arrCurrentPosition[2]);
        } else {
            $arrEndereco['txLatitude'] = '';
            $arrEndereco['txLongitude'] = '';                
        }

        $objEnderecos = new Enderecos($objEmpresa->getSqlTransaction());
        $cdEndereco = $objEnderecos->saveEndereco($arrEndereco);
        $objEmpresa->saveEmpresaEndereco($cdEmpresa, $cdEndereco, $cdUser);

        $objEmpresa->getCommit();

        echo json_encode([
            'success' => true,
            'data' => ['cdEmpresa' => $cdEmpresa, 'cdTelefone' => $cdTelefone, 'cdEndereco' => $cdEndereco],
            'environment' => Config::getEnvironment(),
            'message' => 'Empresa cadastrada com sucesso.'
        ]);
    } catch (\Exception $ex) {
        $objEmpresa->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

/**
 * Update companie.
 * @link https://luzicity.com.br/app-sponsored/companies/update/user/14/company/2
 */
$app->put('/companies/update/user/{cdUser}/company/{cdEmpresa}'
        , function($req, $res, $args) use ($app) {

    $objEmpresa = new Empresa();
    $objEmpresa->getBegin();
    try {

        $cdUser = $args['cdUser'];
        if (isset($args['cdUser'])) {
            $cdUser = $args['cdUser'];
        }

        $cdEmpresa = $args['cdEmpresa'];
        if (isset($args['cdEmpresa'])) {
            $cdEmpresa = $args['cdEmpresa'];
        }

        $allPostPutVars = $req->getParsedBody();
        $objData = (object) $allPostPutVars;

        $data = [];
        $data['cdUsuario'] = $cdUser;
        $data['noRazaoSocial'] = $objData->empresa['noRazaoSocial'];
        $data['noFantasia'] = $objData->empresa['noFantasia'];
        $data['nuCnpjCpf'] = preg_replace('/[^0-9]/', '', $objData->empresa['nuCnpjCpf']);
        $data['txInscricao'] = $objData->empresa['txInscricao'];
        $data['dsEmailXml'] = $objData->empresa['dsEmailXml'];
        $data['isAtivo'] = $objData->empresa['isAtivo'];
        $objEmpresa->updateEmpresa($data, $cdEmpresa);

        $objTelefone = new Telefones($objEmpresa->getSqlTransaction());
        foreach ($objData->telefones as $telefone) {
            $arrTelefone = [];
            $txTelefoneCompleto = preg_replace("/[^0-9]/", '', $telefone['txTelefoneFull']);
            $txTelefoneCompletoAux = preg_replace("/[^0-9]/", '', $telefone['txDdd'] . '' . $telefone['txTelefone']);
            $arrTelefone['txDdd'] = substr($txTelefoneCompleto, 0, 2);
            $arrTelefone['txTelefone'] = substr($txTelefoneCompleto, 2);
            $arrTelefone['cdUsuario'] = null;
            if ($telefone['isNew'] == true) {
                $cdTelefone = $objTelefone->saveTelefone($arrTelefone);
                $objEmpresa->saveEmpresaTelefone($cdEmpresa, $cdTelefone, $cdUser);
            } else {
                $cdTelefone = $telefone['cdTelefone'];
                if ($txTelefoneCompleto != $txTelefoneCompletoAux) {
                    $objTelefone->updateTelefone($cdTelefone, $arrTelefone);
                }
            }
            $data['telefone'][$cdTelefone] = $telefone['isNew'] ? 'NEW' : 'UPDATE';
        }

        $objEnderecos = new Enderecos($objEmpresa->getSqlTransaction());
        foreach ($objData->enderecos as $endereco) {
            $arrEndereco = [];
            $arrEndereco['cdUsuario'] = null;
            $arrEndereco['nuCep'] = preg_replace('/[^0-9]/', '', $endereco['enderecoPostalCode']);
            $arrEndereco['txEndereco'] = $endereco['enderecoStreet'];
            $arrEndereco['txEnderecoResumido'] = $endereco['enderecoSmallStreet'];
            $arrEndereco['isEnvioCorreios'] = $endereco['isEnvioCorreios'];
            $arrEndereco['txNumero'] = $endereco['enderecoNumber'];
            $arrEndereco['txComplemento'] = $endereco['enderecoComplement'];
            $arrEndereco['txBairro'] = $endereco['enderecoDistrict'];
            $arrEndereco['txCidade'] = $endereco['enderecoCity'];
            $arrEndereco['txUf'] = $endereco['enderecoState'];
            $arrEndereco['txPais'] = $endereco['enderecoCountry'];
            if (array_key_exists('txCurrentPosition', $endereco) 
                    && !empty($endereco['txCurrentPosition']['lat']) 
                    && !empty($endereco['txCurrentPosition']['lng'])) {
                
                $arrEndereco['txLatitude'] = $endereco['txCurrentPosition']['lat'];
                $arrEndereco['txLongitude'] = $endereco['txCurrentPosition']['lng'];
            } else if (!empty ($endereco['txCurrentPosition'])) {
                $arrCurrentPosition = [];
                preg_match('/(.*),(.*)/', $endereco['txCurrentPosition'], $arrCurrentPosition);
                $arrEndereco['txLatitude'] = trim($arrCurrentPosition[1]);
                $arrEndereco['txLongitude'] = trim($arrCurrentPosition[2]);
            } else {
                $arrEndereco['txLatitude'] = '';
                $arrEndereco['txLongitude'] = '';                
            }
            if ($endereco['isNew'] == true) {
                $cdEndereco = $objEnderecos->saveEndereco($arrEndereco);
                $objEmpresa->saveEmpresaEndereco($cdEmpresa, $cdEndereco, $cdUser);
            } else {
                $cdEndereco = $endereco['cdEndereco'];
                $objEnderecos->updateEndereco($cdEndereco, $arrEndereco);
            }
        }

        $cdImagemPhotoCapa = $objData->cdImagemPhotoCapa;
        if( $cdImagemPhotoCapa > 0 ) {
            $objEmpresa->updateImagemPhotoCapa($cdEmpresa, $cdImagemPhotoCapa);
        }

        $arrPhotos = $objData->imagens;
        foreach($arrPhotos as $photos ) {
            $pathUpload = "./assets/empresas/{$cdEmpresa}/";
            $extensao = 'png';
            $isPhotoCapa = $photos['isPhotoCapa'];
            $pathFull = Imagem::saveImageEmpresa($photos, $cdEmpresa, $pathUpload, $extensao);

            $cdEmpresaImagem = $objEmpresa->saveEmpresaImagem($cdEmpresa, $extensao, $pathFull, $isPhotoCapa);
            $data['imagem'][$photos['cdPhoto']] = $cdEmpresaImagem;
        }

        $objEmpresa->getCommit();
        echo json_encode([
            'success' => true,
            'data' => $data,
            'environment' => Config::getEnvironment(),
            'message' => 'Empresa alterada com sucesso.'
        ]);
    } catch (\Exception $ex) {
        $objEmpresa->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

/**
 * Excluir Endereço da Empresa
 * @link https://luzicity.com.br/app-sponsored/companies/delete/empresa/2/endereco/5
 */
$app->delete('/companies/delete/empresa/{cdEmpresa}/endereco/{cdEndereco}'
        , function($request, $response, $args) use ($app) {

    $objEmpresa = new Empresa();
    $objEmpresa->getBegin();
    try {

        $cdEmpresa = $args['cdEmpresa'];
        if (isset($args['cdEmpresa'])) {
            $cdEmpresa = $args['cdEmpresa'];
        }

        $cdEndereco = $args['cdEndereco'];
        if (isset($args['cdEndereco'])) {
            $cdEndereco = $args['cdEndereco'];
        }
        $objEmpresa->deleteEmpresaEndereco($cdEmpresa, $cdEndereco);
        $objEndereco = new Enderecos($objEmpresa->getSqlTransaction());
        $objEndereco->deleteEndereco($cdEndereco);

        $message = 'Excluído com sucesso.';
        $objEmpresa->getCommit();
        echo json_encode([
            'success' => true,
            'data' => [],
            'environment' => Config::getEnvironment(),
            'message' => $message
        ]);
    } catch (\Exception $ex) {
        $objEmpresa->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

/**
 * Excluir Telefone da Empresa
 * @link https://luzicity.com.br/app-sponsored/companies/delete/empresa/2/telefone/5
 */
$app->delete('/companies/delete/empresa/{cdEmpresa}/telefone/{cdTelefone}'
        , function($request, $response, $args) use ($app) {

    $objEmpresa = new Empresa();
    $objEmpresa->getBegin();
    try {

        $cdEmpresa = $args['cdEmpresa'];
        if (isset($args['cdEmpresa'])) {
            $cdEmpresa = $args['cdEmpresa'];
        }

        $cdTelefone = $args['cdTelefone'];
        if (isset($args['cdTelefone'])) {
            $cdTelefone = $args['cdTelefone'];
        }
        $objEmpresa->deleteEmpresaTelefone($cdEmpresa, $cdTelefone);
        $objEndereco = new Enderecos($objEmpresa->getSqlTransaction());
        $objEndereco->deleteTelefone($cdTelefone);

        $message = 'Excluído com sucesso.';
        $objEmpresa->getCommit();
        echo json_encode([
            'success' => true,
            'data' => [],
            'environment' => Config::getEnvironment(),
            'message' => $message
        ]);
    } catch (\Exception $ex) {
        $objEmpresa->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

// save

// update

/**
 * Excluir Imagem da Empresa
 * @link https://luzicity.com.br/app-sponsored/companies/delete/empresa/2/imagem/5
 */
$app->delete('/companies/delete/empresa/{cdEmpresa}/imagem/{cdImagem}'
        , function($request, $response, $args) use ($app) {

    $objEmpresa = new Empresa();
    $objEmpresa->getBegin();
    try {

        $cdEmpresa = $args['cdEmpresa'];
        if (isset($args['cdEmpresa'])) {
            $cdEmpresa = $args['cdEmpresa'];
        }

        $cdImagem = $args['cdImagem'];
        if (isset($args['cdImagem'])) {
            $cdImagem = $args['cdImagem'];
        }

        $objImagem = new Imagem($objEmpresa->getSqlTransaction());
        $resultImagem = $objImagem->getImagem($cdImagem);
        if(array_key_exists(0, $resultImagem)) {
            $imagem = $resultImagem[0];
            unlink($imagem['tx_path']);
            $objEmpresa->deleteEmpresaImagem($cdEmpresa, $cdImagem);
            $objImagem->excluirImage($cdImagem);
        }

        $message = 'Excluído com sucesso.';
        $objEmpresa->getCommit();
        echo json_encode([
            'success' => true,
            'data' => [],
            'environment' => Config::getEnvironment(),
            'message' => $message
        ]);
    } catch (\Exception $ex) {
        $objEmpresa->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});


/**
 * Excluir Empresa
 * @link https://luzicity.com.br/app-sponsored/companies/delete/empresa/2
 */
$app->delete('/companies/delete/empresa/{cdEmpresa}'
        , function($request, $response, $args) use ($app) {

    $objEmpresa = new Empresa();
    $objEmpresa->getBegin();
    try {

        $cdEmpresa = $args['cdEmpresa'];
        if (isset($args['cdEmpresa'])) {
            $cdEmpresa = (int) $args['cdEmpresa'];
        }

        $result = (object) $objEmpresa->elementosEmpresa($cdEmpresa);
        
        if($result->pedidos > 0) {
            throw new Exception("Essa empresa já possuí pedidos, contate um administrador para mais detalhes.");
        }
        if($result->produtos > 0) {
            throw new Exception("Inative a empresa e remova todos os produtos desta.");
        }
        if($result->imagens > 0) {
            throw new Exception("Inative a empresa e remova todas as imagens desta.");
        }
        if($result->enderecos > 0) {
            throw new Exception("Inative a empresa e remova todos os endereços desta.");
        }
        if($result->telefones > 0) {
            throw new Exception("Inative a empresa e remova todos os telefones desta.");
        }        

        $objEmpresa->deleteEmpresaTipoProduto($cdEmpresa);
        
        $objEmpresa->deleteEmpresa($cdEmpresa);

        $message = 'Excluído com sucesso.';
        $objEmpresa->getCommit();
        echo json_encode([
            'success' => true,
            'data' => $result,
            'environment' => Config::getEnvironment(),
            'message' => $message
        ]);
    } catch (\Exception $ex) {
        $objEmpresa->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});