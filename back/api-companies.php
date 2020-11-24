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
use \Essencials\Model\PedidoFormaCompra;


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
        if(array_key_exists(0, $detail) ) {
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
                        , 'isAtivo' => (boolean) $detail['is_ativo'] ];
        }

        $telefones = Telefones::getTelefonesByEmpresa($cdCompany);
        $arrTelefones = [];
        foreach($telefones as $key=>$telefone ) {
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
        foreach($enderecos as $key=>$endereco ) {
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
            if(!empty($endereco['tx_latitude']) && !empty($endereco['tx_longitude'])) {
                $txCurrentPosition = substr($endereco['tx_latitude'], 0 , 10) . ', ' . substr($endereco['tx_longitude'], 0 , 10);
            }
            $arrEnderecos[$key]['txCurrentPosition'] =  $txCurrentPosition;
            $arrEnderecos[$key]['txEnderecoResumido'] = $endereco['tx_endereco_resumido'];
            $arrEnderecos[$key]['isEnvioCorreios'] = $endereco['is_envio_correios'];
            $arrEnderecos[$key]['isMain'] = (boolean) $endereco['is_main'];
            $arrEnderecos[$key]['cdUsuario'] = (int) $endereco['cd_usuario'];
            $arrEnderecos[$key]['noUsuario'] = $endereco['no_nome'];
        }

        $imagem = new Imagem();
        $imagens = $imagem->getImagensEmpresa($cdCompany);
        $arrImagens = [];
        foreach($imagens as $key => $imagem) {
            $arrImagens[$key]['cdEmpresa'] = $imagem['cd_empresa'];
            $arrImagens[$key]['cdImagem'] = $imagem['cd_imagem'];
            $arrImagens[$key]['isCapa'] = $imagem['is_main'];
            $arrImagens[$key]['txExtensao'] = $imagem['tx_extensao'];
            $arrImagens[$key]['txPath'] = $imagem['tx_path'];
        }  

        $categorias = Categoria::getCategoriaByEmpresa($cdCompany);
        $arrCategorias = [];
        foreach($categorias as $key => $categoria) {
            $arrCategorias[$key]['cdCategoria'] = (int) $categoria['cd_categoria'];
            $arrCategorias[$key]['noCategoria'] = $categoria['no_categoria'];
            $arrCategorias[$key]['cdEmpresa'] = (int) $categoria['cd_empresa'];
            $arrCategorias[$key]['cdCategoriaPai'] = (int) $categoria['cd_categoria_pai'];
        }
        
        $pedidoFormaCompras = PedidoFormaCompra::comboAll();
        $arrPedidoFormaCompra = [];
        foreach($pedidoFormaCompras as $key => $pedidoFormaCompra) {
            $arrPedidoFormaCompra[$key]['cdPedidoFormaCompra'] = (int) $pedidoFormaCompra['id_pedido_forma_compra'];
            $arrPedidoFormaCompra[$key]['isCombo'] = $pedidoFormaCompra['is_combo'];
            $arrPedidoFormaCompra[$key]['noPedidoFormaCompra'] = $pedidoFormaCompra['no_forma_compra'];
            $arrPedidoFormaCompra[$key]['dsPedidoFormaCompra'] = $pedidoFormaCompra['ds_forma_compra'];
        }

        $arrEmpresa = ['detail'=>$arrDetail
                , 'telefones'=>$arrTelefones
                , 'enderecos'=>$arrEnderecos
                , 'imagens'=>$arrImagens
                , 'categorias' => $arrCategorias
                , 'pedidoFormaCompras' => $arrPedidoFormaCompra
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
        $data['noRazaoSocial'] = $objData->empresa['noRazaoSocial'];
        $data['noFantasia'] = $objData->empresa['noFantasia'];
        $data['nuCnpjCpf'] = preg_replace('/[^0-9]/', '', $objData->empresa['nuCnpjCpf']);
        $data['txInscricao'] = $objData->empresa['txInscricao'];
        $data['dsEmailXml'] = $objData->empresa['dsEmailXml'];
        $cdEmpresa = $objEmpresa->saveEmpresa($data);

        $arrTelefone = [];
        $txTelefoneCompleto = preg_replace("/[^0-9]/", '', $objData->telefones['txTelefoneFull']);
        $arrTelefone['txDdd'] = substr($txTelefoneCompleto, 0, 2);
        $arrTelefone['txTelefone'] = substr($txTelefoneCompleto, 2);
        $arrTelefone['cdUsuario'] = $cdUser;

        $objTelefone = new Telefones($objEmpresa->getSqlTransaction());
        $cdTelefone = $objTelefone->saveTelefone($arrTelefone);

        $objEmpresa->saveEmpresaTelefone($cdEmpresa, $cdTelefone);

        $arrEndereco = [];
        $arrEndereco['cdUsuario'] = $cdUser;
        $arrEndereco['nuCep'] = $objData->enderecos['enderecoPostalCode'];
        $arrEndereco['txEndereco'] = $objData->enderecos['enderecoStreet'];
        $arrEndereco['txEnderecoResumido'] = $objData->enderecos['enderecoSmallStreet'];
        $arrEndereco['txNumero'] = $objData->enderecos['enderecoNumber'];
        $arrEndereco['txComplemento'] = $objData->enderecos['enderecoComplement'];
        $arrEndereco['txBairro'] = $objData->enderecos['enderecoDistrict'];
        $arrEndereco['txCidade'] = $objData->enderecos['enderecoCity'];
        $arrEndereco['txUf'] = $objData->enderecos['enderecoState'];
        $arrEndereco['txPais'] = $objData->enderecos['enderecoCountry'];
        $arrEndereco['txLatitude'] = $objData->enderecos['txCurrentPosition']['lat'];
        $arrEndereco['txLongitude'] = $objData->enderecos['txCurrentPosition']['lng'];

        $objEnderecos = new Enderecos($objEmpresa->getSqlTransaction());
        $cdEndereco = $objEnderecos->saveEndereco($arrEndereco);

        $objEmpresa->saveEmpresaEndereco($cdEmpresa, $cdEndereco);
        $objEmpresa->getCommit();

        echo json_encode([
            'success' => true,
            'data' => ['cdEmpresa'=>$cdEmpresa, 'cdTelefone'=>$cdTelefone, 'cdEndereco'=>$cdEndereco],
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
 * Excluir Imagem do Servidor.
 * @link https://luzicity.com.br/app-sponsored/empresa/2/imagem/excluir
 */
$app->post('/empresa/{cdEmpresa}/imagem/excluir', 
        function(Request $request, Response $response, $args) use ($app) {

    $produtos = new Produtos();
    try {
        
        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;

        $produtos->getBegin();

        $cdImagem = $objData->cdImagem;
        $imagem = new Imagem();
        $objImagem = $imagem->getImagem($cdImagem);

        if(array_key_exists(0, $objImagem) ) {
            $objImagem = (object) $objImagem[0];
            @unlink($objImagem->tx_path);
            $cdProduto = $objData->cdProduto;

            $produtos->deleteProdutoImagem($cdProduto, $cdImagem);            
        }

        $message = 'Excluido com sucesso.';
        $produtos->getCommit();
        echo json_encode([
            'success' => true,
            'data' => $objData,
            'environment' => Config::getEnvironment(),
            'message' => $message
        ]);
    } catch (\Exception $ex) {
        $produtos->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

