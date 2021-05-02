<?php

/**
 * /pages/api-vitrine.php
 */
use \Essencials\PagSeguro\Config;
use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;

use \Essencials\Model\Produtos;
use \Essencials\Model\Pedidos;
use \Essencials\Model\PagseguroOrderStatus;
use \Essencials\Model\PagseguroOrder;

use \Essencials\Facade\ApiVitrine;
use \Essencials\Facade\ApiPedidos;

//vitrine/save-novo.php?cdUsuario=' + cdUsuario

/**
 * https://luzicity.com.br/app-sponsored/barcode/produto-barcode/cd-usuario/14
 */
$app->post('/barcode/produto-barcode/cd-usuario/{cdUsuario}'
        , function($request, $response, $params) use ($app) {
    
    $objProduto = new Produtos();
    try {
        $cdUsuario = (int) $params['cdUsuario'];

        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;

        $nuCodigoBarras = $objData->nuCodigoBarras;
        $rsProdutos = $objProduto->getByCodBarras($nuCodigoBarras);
        if($rsProdutos != null) {
            $data = ApiVitrine::arrProdutos($rsProdutos);
            $cdProduto = $data['cdProduto'];
            $imagens = $objProduto->listByImagens($cdProduto);
            $arrImagens[$cdProduto] = array_map(function($arr) use ($cdProduto) {
                return ApiVitrine::arrImagens($arr);
            }, $imagens);
            $data['arrImagem'] = $arrImagens[$cdProduto];
        } else {
            throw new Exception('Produto nao encontrado.');
        }

        echo json_encode([
            'success' => true,
            'data' => $data,
            'environment' => Config::getEnvironment(),
            'message' => 'Pedido gerado e finalizado com sucesso.'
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
 * Salvar pedido.
 * @link https://luzicity.com.br/app-sponsored/vitrine/new/user/14
 */
$app->post('/barcode/gerar-pedido/cd-usuario/{cdUsuario}'
        , function($req, $res, $args) use ($app) {

    $objPedido = new Pedidos();
    $objPedido->getBegin();
    try {
        $cdUsuario = null;
        if (isset($args['cdUsuario'])) {
            $cdUsuario = (int) $args['cdUsuario'];
        }

        $allPostPutVars = $req->getParsedBody();
        $objData = (object) $allPostPutVars;
        $data = [];

        $pedido = new stdClass();
        $pedido->cdPedidoFormaCompra = Pedidos::PEDIDO_FORMA_COMPRA_BARCODE;
        $pedido->cdUsuarioSolicitante = $cdUsuario;
        $pedido->vlTotalCompra = $objData->vlTotalProduto;
        $pedido->vlTotalFrete = 0;
        $pedido->cdEmpresa = $objData->cdEmpresa;
        $pedido->nuCnpjCpfNotaFiscal = $objData->nuCnpjCpfNotaFiscal;
        $cdPedido = (int) $objPedido->savePedido($pedido);
        $data['pedido'] = $cdPedido;

        foreach ( $objData->formComprar as $arrProduto ) {
            $produto = new stdClass();
            $produto->cdPedido = $cdPedido;
            $produto->cdProduto = (int) $arrProduto['cdProduto'];
            $vlProduto = ( array_key_exists('vlPromocional', $arrProduto) 
                && $arrProduto['vlPromocional'] > 0) 
                ? $arrProduto['vlPromocional'] : $arrProduto['vlProduto'];
            $produto->vlProduto = $vlProduto;
            $produto->vlFrete = $arrProduto['vlFrete'];
            $cdPedidoProduto = $objPedido->savePedidoProdutos($produto);
            $data['pedidoProduto'][] = $cdPedidoProduto;
        }

        $arrPedidoCarteiraFinanceira = new stdClass();
        $arrPedidoCarteiraFinanceira->vlSponsorMe = $objData->vlTotalProduto;
        $arrPedidoCarteiraFinanceira->cdUsuarioPatrocinador = $cdUsuario;
        $arrPedidoCarteiraFinanceira->cdPedido = $cdPedido;
        $cdPedidoCarteiraFinanceira = $objPedido->savePedidoCarteiraFinanceira($arrPedidoCarteiraFinanceira);
        $data['pedidoCarteiraFinanceira'] = $cdPedidoCarteiraFinanceira;        

        $apiPedidos = new ApiPedidos();
        $dataRecebido = $apiPedidos->receberPedido(
                $cdPedido
                , $cdUsuario
                , 'TIPO_PRODUTO_BARCODE_' . ApiVitrine::TIPO_PRODUTO_BARCODE
                , Pedidos::PEDIDO_FORMA_COMPRA_BARCODE);
        $objPedido->updatePedidoRecebido($dataRecebido);

        $dataFrete = new stdClass();
        $dataFrete->cdPedido = $cdPedido;
        $dataFrete->cdAndamentoFrete = ApiPedidos::ANDAMENTO_FRETE_100_PERCENTE;
        $objPedido->addPedidoAndamentoFrete($dataFrete);

        $pagseguroOrderStatus = new PagseguroOrderStatus($objPedido->getSqlTransaction());
        $valorTotalByUsuario = $pagseguroOrderStatus->getValorTotalByUsuario($cdUsuario);
        $result = [
            'vlCreditoPago'  => (float) $valorTotalByUsuario['vl_credito_pago'],
            'vlGastoCarteira'  => (float) $valorTotalByUsuario['vl_gasto_carteira'],
            'vlSaldoLiquido'  => (float) $valorTotalByUsuario['vl_saldo_liquido'],
            'status' => PagseguroOrder::SUCCESS
        ];

        $objPedido->getCommit();

        echo json_encode([
            'success' => true,
            'data' => $result,
            'environment' => Config::getEnvironment(),
            'message' => 'Pedido gerado e finalizado com sucesso.'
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

