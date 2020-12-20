<?php

/**
 * /pages/api-pedidos.php
 */

use \Essencials\PagSeguro\Config;
use \Essencials\Model\Pedidos;

class ApiPedidos {

    const PEDIDO_FORMA_COMPRA_MEUS_PEDIDOS = 1;
    const PEDIDO_FORMA_COMPRA_ME_SALVA = 2;

    public static function objPedidos($rsPedido) {
        $pedido = new stdClass();
        $pedido->cdPedido = $rsPedido['id_pedido'];
        $pedido->cdFormaCompra = $rsPedido['id_forma_compra'];
        $pedido->noFormaCompra = $rsPedido['no_forma_compra'];
        $pedido->cdUsuarioSolicitante = $rsPedido['id_usuario_solicitante'];
        $pedido->noUsuarioSolicitante = $rsPedido['no_usuario_solicitante'];
        $pedido->txPath = $rsPedido['tx_path'];
        $pedido->cdEmpresa = $rsPedido['id_empresa'];
        $pedido->vlTotalCompra = $rsPedido['vl_total_compra'];
        $pedido->vlTotalFrete = $rsPedido['vl_total_frete'];
        $pedido->vlTotalPatrocinado = $rsPedido['vl_total_patrocinado'];
        $pedido->nuPercenteTotalPatrocinado = $rsPedido['nu_percente_total_patrocinado'];
        $pedido->idUsuarioRecebido = $rsPedido['id_usuario_recebido'];
        $pedido->noUsuarioRecebido = $rsPedido['no_usuario_recebido'];
        $pedido->dtRecebido = $rsPedido['dt_recebido'];
        $pedido->txJustificativa = $rsPedido['tx_justificativa'];
        return $pedido;
    }
    
    public static function objProdutos($rsProduto) {
        $produto = new stdClass();
        $produto->cdPedidoProdutos = $rsProduto['id_pedido_produtos'];
        $produto->cdPedido = $rsProduto['id_pedido'];
        $produto->cdProduto = $rsProduto['id_produto'];
        $produto->vlProduto = $rsProduto['vl_produto'];
        $produto->vlFrete = $rsProduto['vl_frete'];
        $produto->nuCodigo = $rsProduto['nu_codigo'];
        $produto->noProduto = $rsProduto['no_produto'];
        $produto->dsProduto = $rsProduto['ds_produto'];
        $produto->nuEstoque = $rsProduto['nu_estoque'];
        return $produto;
    }
    
    public static function objPatrocinadores($rsPatrocinadores) {
        $patrocinadores = new stdClass();

        $patrocinadores->cdPedidoCarteiraFinanceira = $rsPatrocinadores['id_pedido_carteira_financeira'];
        $patrocinadores->cdUsuario = $rsPatrocinadores['id_usuario'];
        $patrocinadores->noNome = $rsPatrocinadores['no_nome'];
        $patrocinadores->vlSponsorMe = $rsPatrocinadores['vl_sponsor_me'];
        $patrocinadores->cdImagem = $rsPatrocinadores['id_imagem'];
        $patrocinadores->txPath = $rsPatrocinadores['tx_path'];

        return $patrocinadores;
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
        $rsPedido = $objPedido->listByUsuario($cdUsuario, ApiPedidos::PEDIDO_FORMA_COMPRA_ME_SALVA);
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

