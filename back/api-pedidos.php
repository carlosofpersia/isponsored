<?php

/**
 * /pages/api-pedidos.php
 */

use \Essencials\PagSeguro\Config;
use \Essencials\Model\Pedidos;
use \Essencials\Model\Picos;
use \Essencials\Model\Empresa;

use \Essencials\Model\PagseguroOrderStatus;
use \Essencials\Model\PagseguroOrder;



class ApiPedidos {

    public static function objPedidos($rsPedido) {
        $pedido = new stdClass();
        $pedido->cdPedido = str_pad($rsPedido['id_pedido'], 6, 0, STR_PAD_LEFT) ;
        $pedido->cdFormaCompra = $rsPedido['id_forma_compra'];
        $pedido->noFormaCompra = $rsPedido['no_forma_compra'];
        $pedido->cdUsuarioSolicitante = $rsPedido['id_usuario_solicitante'];
        $pedido->noUsuarioSolicitante = $rsPedido['no_usuario_solicitante'];
        $pedido->txPathUsuario = $rsPedido['tx_path_usuario'];
        $pedido->cdEmpresa = $rsPedido['id_empresa'];
        $pedido->vlTotalCompra = $rsPedido['vl_total_compra'];
        $pedido->vlTotalFrete = $rsPedido['vl_total_frete'];
        $pedido->vlTotalGeral = number_format(($rsPedido['vl_total_compra'] + $rsPedido['vl_total_frete']), 2, ',', '.');
        $pedido->vlTotalPatrocinado = $rsPedido['vl_total_patrocinado'];
        $pedido->vlTotalPatrocinadoBr = number_format($rsPedido['vl_total_patrocinado'], 2, ',', '.');
        $pedido->nuPercenteTotalPatrocinado = (float) $rsPedido['nu_percente_total_patrocinado'];
        $pedido->nuPercenteFrete = (float) $rsPedido['nu_percente_frete'];
        $pedido->isRecebido = ($rsPedido['id_usuario_recebido']) > 0 ? true: false;
        $pedido->idUsuarioRecebido = $rsPedido['id_usuario_recebido'];
        $pedido->noUsuarioRecebido = $rsPedido['no_usuario_recebido'];
        $pedido->dtRecebido = $rsPedido['dt_recebido'] ? date_format(date_create($rsPedido["dt_recebido"]), 'd/m/Y H:i:s') : '';
        $pedido->txJustificativa = $rsPedido['tx_justificativa'];
        return $pedido;
    }
    
    public static function objProdutos($rsProduto) {
        $produto = new stdClass();
        $produto->cdPedidoProdutos = (int) $rsProduto['id_pedido_produtos'];
        $produto->cdPedido = (int) $rsProduto['id_pedido'];
        $produto->cdProduto = (int) $rsProduto['id_produto'];
        $produto->vlProduto = number_format($rsProduto['vl_produto'], 2, ',', '.');
        $produto->vlFrete = number_format($rsProduto['vl_frete'], 2, ',', '.');
        $produto->cdTipoProduto = (int) $rsProduto['id_tipo_produto'];
        $produto->nuCodigo = $rsProduto['nu_codigo'];
        $produto->noProduto = $rsProduto['no_produto'];
        $produto->dsProduto = $rsProduto['ds_produto'];
        $produto->nuEstoque = $rsProduto['nu_estoque'];
        $produto->txPathProduto = $rsProduto['tx_path_produto'];
        
        return $produto;
    }
    
    public static function objPatrocinadores($rsPatrocinadores) {
        $patrocinadores = new stdClass();

        $patrocinadores->cdPedidoCarteiraFinanceira = $rsPatrocinadores['id_pedido_carteira_financeira'];
        $patrocinadores->cdUsuario = $rsPatrocinadores['id_usuario'];
        $patrocinadores->noNome = $rsPatrocinadores['no_nome'];
        $patrocinadores->vlSponsorMe = number_format($rsPatrocinadores['vl_sponsor_me'], 2, ',', '.');
        $patrocinadores->txPathPatrocinador = $rsPatrocinadores['tx_path_patrocinador'];

        return $patrocinadores;
    }

    public static function objAndamentoFrete($data) {
        $date = new \DateTime($data['dt_datetime']);
        $obj = new stdClass();
        $obj->cdPedido = $data['id_pedido'];
        $obj->dtDatetime = $date->format('d/m/Y H:i:s');
        $obj->noFrete = $data['no_frete'];
        $obj->nuPercente = $data['nu_percente'];
        return $obj;
    }
    
    public static function objPicos($data) {
        $date = new \DateTime($data['dt_datetime']);
        $obj = new stdClass();
        $obj->cdPico = $data['id_pico'];
        $obj->dtDatetime = $date->format('d/m/Y H:i:s');
        $obj->noPico = $data['no_nome'];
        $obj->txDescricao = $data['tx_descricao'];
        $obj->txLatitude = $data['tx_latitude'];
        $obj->txLongitude = $data['tx_longitude'];
        $obj->isAtivo = (int) $data['is_ativo'];
        return $obj;
    }
    
    public static function objEmpresa($data) {
        $obj = new stdClass();
        $obj->cdEmpresa = $data['id_empresa'];
        $obj->cdPedido = $data['id_pedido'];
        $obj->noFantasia = $data['no_fantasia'];
        $obj->noRazaoSocial = $data['no_razao_social'];
        $obj->isAtivo = $data['is_ativo'];
        return $obj;
    }
}

/**
 * Me Salva
 * @link https://luzicity.com.br/app-sponsored/pedidos/me-salva/cd-usuario/14
 */
$app->get('/api-pedidos/me-salva/cd-usuario/{cdUsuario}', function($req, $res, $args) use ($app) {
    $objPedido = new Pedidos();
    $objPedido->getBegin();
    try {
        $cdUsuario = null;
        if (isset($args['cdUsuario'])) {
            $cdUsuario = (int) $args['cdUsuario'];
        } else {
            throw new Exception("Usuário Obrigatório!");
        }

        $data = [];
        $rsPedido = $objPedido->listByUsuario($cdUsuario, [Pedidos::PEDIDO_FORMA_COMPRA_SPONSORME]);
        foreach($rsPedido as $key => $arrPedido) {

            $pedido = ApiPedidos::objPedidos($arrPedido);
            $data[$key]['pedidos'] = $pedido;

            $listProdutos = $objPedido->listProdutos($pedido->cdPedido);
            foreach($listProdutos as $keyProd => $arrProduto) {
                $data[$key]['produtos'][$keyProd] = ApiPedidos::objProdutos($arrProduto);
            }

            $listPatrocinadores = $objPedido->listPatrocinadores($pedido->cdPedido);
            foreach($listPatrocinadores as $keyPatroc=> $arrPatrocinador) {
                $data[$key]['patrocinadores'][$keyPatroc] = ApiPedidos::objPatrocinadores($arrPatrocinador);
            }

            $listAndamentoFrete = $objPedido->listAndamentoFrete($pedido->cdPedido);
            foreach($listAndamentoFrete as $keyFrete=> $arrAndamentoFrete) {
                $data[$key]['andamentoFrete'][$keyFrete] = ApiPedidos::objAndamentoFrete($arrAndamentoFrete);
            }
        }

        $objPedido->getCommit();
        echo json_encode([
            'success' => true,
            'data' => $data,
            'environment' => Config::getEnvironment(),
            'message' => 'OK'
        ]);
    } catch (\Exception $ex) {
        $objPedido->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

/**
 * Meus pedidos
 * @link https://luzicity.com.br/app-sponsored/pedidos/meus-pedidos/cd-usuario/14
 */
$app->get('/api-pedidos/meus-pedidos/cd-usuario/{cdUsuario}', function($req, $res, $args) use ($app) {
    $objPedido = new Pedidos();
    $objPedido->getBegin();
    try {
        $cdUsuario = null;
        if (isset($args['cdUsuario'])) {
            $cdUsuario = (int) $args['cdUsuario'];
        } else {
            throw new Exception("Usuário Obrigatório!");
        }

        $data = [];
        
        $rsPedido = $objPedido->listByUsuario($cdUsuario, [Pedidos::PEDIDO_FORMA_COMPRA_LOJA, Pedidos::PEDIDO_FORMA_COMPRA_BARCODE]);
        foreach($rsPedido as $key => $arrPedido) {

            $pedido = ApiPedidos::objPedidos($arrPedido);
            $data[$key]['pedidos'] = $pedido;

            $listProdutos = $objPedido->listProdutos($pedido->cdPedido);
            foreach($listProdutos as $keyProd => $arrProduto) {
                $data[$key]['produtos'][$keyProd] = ApiPedidos::objProdutos($arrProduto);
            }

            $listAndamentoFrete = $objPedido->listAndamentoFrete($pedido->cdPedido);
            foreach($listAndamentoFrete as $keyFrete=> $arrAndamentoFrete) {
                $data[$key]['andamentoFrete'][$keyFrete] = ApiPedidos::objAndamentoFrete($arrAndamentoFrete);
            }
            
            $picos = new Picos($objPedido->getSqlTransaction());
            $listPicos = $picos->listPicosByPedido($pedido->cdPedido);
            foreach($listPicos as $keyPicos=> $arrPicos) {
                $data[$key]['picos'][$keyPicos] = ApiPedidos::objPicos($arrPicos);
            }

            $empresa = new Empresa($objPedido->getSqlTransaction());
            $listEmpresas = $empresa->listByPedido($pedido->cdPedido);
            foreach($listEmpresas as $keyEmpresas => $arrEmpressas) {
                $data[$key]['empresas'][$keyEmpresas] = ApiPedidos::objEmpresa($arrEmpressas);
            }
        }

        $pagseguroOrderStatus = new PagseguroOrderStatus($objPedido->getSqlTransaction());
        $valorTotalByUsuario = $pagseguroOrderStatus->getValorTotalByUsuario($cdUsuario);
        $dataSaldos = [
            'vlCreditoPago'  => (float) $valorTotalByUsuario['vl_credito_pago'],
            'vlGastoCarteira'  => (float) $valorTotalByUsuario['vl_gasto_carteira'],
            'vlSaldoLiquido'  => (float) $valorTotalByUsuario['vl_saldo_liquido']
        ];

        $objPedido->getCommit();
        echo json_encode([
            'success' => true,
            'qtde' => count($data),
            'data' => $data,
            'saldos' => $dataSaldos,
            'environment' => Config::getEnvironment(),
            'message' => 'OK'
        ]);
    } catch (\Exception $ex) {
        $objPedido->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

/**
 * Salva nóix
 * @link https://luzicity.com.br/app-sponsored/pedidos/salva-noix/cd-usuario/14
 */
$app->post('/api-pedidos/salva-noix/cd-usuario/{cdUsuario}', function($req, $res, $args) use ($app) {
    $objPedido = new Pedidos();
    $objPedido->getBegin();
    try {
        $cdUsuario = null;
        if (isset($args['cdUsuario'])) {
            $cdUsuario = (int) $args['cdUsuario'];
        } else {
            throw new Exception("Usuário Obrigatório!");
        }

        $allPostPutVars = $req->getParsedBody();
        $objData = (object) $allPostPutVars;

        $data = [];
        $rsPedido = $objPedido->listByOthersUsuario($objData, Pedidos::PEDIDO_FORMA_COMPRA_SPONSORME);
        foreach($rsPedido as $key => $arrPedido) {

            $pedido = ApiPedidos::objPedidos($arrPedido);
            $data[$key]['pedidos'] = $pedido;

            $listProdutos = $objPedido->listProdutos($pedido->cdPedido);
            foreach($listProdutos as $keyProd => $arrProduto) {
                $data[$key]['produtos'][$keyProd] = ApiPedidos::objProdutos($arrProduto);
            }

            $listPatrocinadores = $objPedido->listPatrocinadores($pedido->cdPedido);
            foreach($listPatrocinadores as $keyPatroc=> $arrPatrocinador) {
                $data[$key]['patrocinadores'][$keyPatroc] = ApiPedidos::objPatrocinadores($arrPatrocinador);
            }
        }

        $objPedido->getCommit();
        echo json_encode([
            'success' => true,
            'data' => $data,
            'environment' => Config::getEnvironment(),
            'message' => 'OK'
        ]);
    } catch (\Exception $ex) {
        $objPedido->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

/**
 * Usuário diz que recebeu o pedido
 * @link https://luzicity.com.br/api-pedidos/receber-pedido/cd-pedido/124
 */
$app->put('/api-pedidos/receber-pedido/cd-pedido/{cdPedido}', function($req, $res, $args) use ($app) {
    $objPedido = new Pedidos();
    $objPedido->getBegin();
    try {
        $cdPedido = null;
        if (isset($args['cdPedido'])) {
            $cdPedido = (int) $args['cdPedido'];
        } else {
            throw new Exception("Pedido Obrigatório!");
        }

        $allPostPutVars = $req->getParsedBody();
        $objData = (object) $allPostPutVars;

        $data = new stdClass();
        $data->cdPedido = $cdPedido;
        $data->cdUsuario = $objData->cdUsuario ? (int) $objData->cdUsuario : null;
        $data->txJustificativa = $objData->txJustificativa;

        $dataNow = new \DateTime();
        $timestampNow = $dataNow->getTimestamp();
        $dtRecebido = date("Y-m-d H:i:s", $timestampNow);
        $data->dtRecebido = $objData->cdUsuario ? $dtRecebido : null;

        $objPedido->updatePedidoRecebido($data);
        $objPedido->getCommit();
        echo json_encode([
            'success' => true,
            'data' => $data,
            'environment' => Config::getEnvironment(),
            'message' => 'Obrigado pela confiança e aproveite.'
        ]);
    } catch (\Exception $ex) {
        $objPedido->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});


/**
 * Sponsor-ME
 * @link https://luzicity.com.br/api-pedidos/add-sponsor-me/cd-pedido/124
 */
$app->post('/api-pedidos/add-sponsor-me/cd-pedido/{cdPedido}', 
        function($req, $res, $args) use ($app) {
    $objPedido = new Pedidos();
    $objPedido->getBegin();
    try {
        $cdPedido = null;
        if (isset($args['cdPedido'])) {
            $cdPedido = (int) $args['cdPedido'];
        } else {
            throw new Exception("Pedido Obrigatório!");
        }

        $allPostPutVars = $req->getParsedBody();
        $objData = (object) $allPostPutVars;

        $data = new stdClass();
        $data->cdPedido = $cdPedido;
        $data->cdUsuario = (int) $objData->cdUsuario;
        $data->vlSponsorMe = (float) $objData->vlSponsorMe;

        $cdPedidoCarteiraFinanceira = $objPedido->saveSponsorMe($data);

        $data = [];

        $pedido = new stdClass();
        $rsPedido = $objPedido->getByPedido($cdPedido);
        if(array_key_exists(0, $rsPedido)) {
            $rsPedido = $rsPedido[0];
            $pedido->vlTotalPatrocinado = $rsPedido['vl_total_patrocinado'];
            $pedido->vlTotalPatrocinadoBr = number_format($rsPedido['vl_total_patrocinado'], 2, ',', '.');
            $pedido->nuPercenteTotalPatrocinado = (float) $rsPedido['nu_percente_total_patrocinado'];
            $data['pedido'] = $pedido;
        }
        $rsPatrocinador = $objPedido->getByPedidoCarteiraFinanceira($cdPedidoCarteiraFinanceira);
        if(array_key_exists(0, $rsPatrocinador) ) {
            $rsPatrocinador = $rsPatrocinador[0];
            $data['patrocinador'] = ApiPedidos::objPatrocinadores($rsPatrocinador);
        }
        $objPedido->getCommit();
        echo json_encode([
            'success' => true,
            'data' => $data,
            'environment' => Config::getEnvironment(),
            'message' => 'Valor adicionado com sucesso, vc é 10+.'
        ]);
    } catch (\Exception $ex) {
        $objPedido->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

/**
 * Me Salva
 * @link https://luzicity.com.br/app-sponsored/api-pedidos/delete/cd-pedido/124
 */
$app->delete('/api-pedidos/delete/cd-pedido/{cdPedido}', function($req, $res, $args) use ($app) {
    $objPedido = new Pedidos();
    $objPedido->getBegin();
    try {
        $cdPedido = null;
        if (isset($args['cdPedido'])) {
            $cdPedido = (int) $args['cdPedido'];
        } else {
            throw new Exception("Pedido Obrigatório!");
        }
        $objPedido->deletePedido($cdPedido);
        $objPedido->getCommit();
        echo json_encode([
            'success' => true,
            'data' => [],
            'environment' => Config::getEnvironment(),
            'message' => 'Pedido removido com sucesso'
        ]);
    } catch (\Exception $ex) {
        $objPedido->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});


