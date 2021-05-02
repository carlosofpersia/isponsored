<?php

/**
 * 
 * /pages/api-vitrine.php
 * 
 * 
 */

use \Essencials\PagSeguro\Config;
use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;

use \Essencials\Model\Empresa;
use \Essencials\Model\Produtos;
use \Essencials\Model\Pedidos;
use \Essencials\Model\Imagem;
use \Essencials\Model\Picos;
use \Essencials\Model\PagseguroOrderStatus;
use \Essencials\Model\PagseguroOrder;

use Essencials\Facade\ApiVitrine;
use Essencials\Facade\ApiPedidos;

//vitrine/save-novo.php?cdUsuario=' + cdUsuario


/**
 * Lista as empresas que o usuário pode visualizar.
 * @link https://luzicity.com.br/app-sponsored/vitrine/combo-empresas/cd-usuario/14/pagina/2
 */
$app->get('/vitrine/combo-empresas/cd-usuario/{cdUsuario}/tx-latitude/{txLatitude}/tx-longitude/{txLongitude}/pagina/{numPagina}'
        , function($req, $res, $args) use ($app) {
    $objProduto = new Produtos();
    try {
        
        
        $cdUsuario = 0;
        if (isset($args['cdUsuario'])) {
            $cdUsuario = (int) $args['cdUsuario'];
        } else {
            throw new Exception("Usuário Obrigatório!");
        }
        $txLatitude = '';
        if (isset($args['txLatitude'])) {
            $txLatitude = $args['txLatitude'];
        }
        $txLongitude = '';
        if (isset($args['txLongitude'])) {
            $txLongitude = $args['txLongitude'];
        }

        $numPagina = 0;
        if (isset($args['numPagina'])) {
            $numPagina = (int) $args['numPagina'];
        } else {
            throw new Exception("Número página obrigatório!");
        }
        
        //empresas
        $empresas = Empresa::comboAllGeoLocalizacao($txLatitude, $txLongitude);
        if( count($empresas) === 0 ) {
            throw new Exception("Nenhuma empresa encontrada.");
        }

        $arrEmpresas = array_map(function($arr) {
            return [
                'cdEmpresa' => (int) $arr["cd_empresa"],
                'noEmpresa' => (strlen($arr["no_fantasia"]) >= 2) ? $arr["no_fantasia"] : $arr["no_razao_social"],
                'nuCpf' => $arr["nu_cnpj_cpf"],
            ];
        }, $empresas);

        $arrImagensEmpresa = [];
        foreach($arrEmpresas as $keyEmpresa => $objEmpresa ) {
            $cdEmpresa = $objEmpresa['cdEmpresa'];
            //imagens empresas
            $imagem = new Imagem();
            $imagensEmpresas = $imagem->getImagensEmpresa($cdEmpresa);
            $arrImagensEmpresa[$cdEmpresa] = array_map(function($arr) {
                return [
                    'cdEmpresa' => (int) $arr["cd_empresa"],
                    'cdImagem' => (int) $arr["cd_imagem"],
                    'isMain' => (boolean) $arr["is_main"],
                    'txExtensao' => $arr["tx_extensao"],
                    'txPath' => $arr["tx_path"],
                ];
            }, $imagensEmpresas);
        }

        //pedidos
        $pedido = Pedidos::hasPedido($cdUsuario);
        $hasPedido = ['hasPedido' => false, 'qtde' => 0];
        if (array_key_exists(0, $pedido)) {
            $qtd = (int) $pedido[0]['has_pedido'];
            $hasPedido['hasPedido'] = ($qtd > 0) ? true : false;
            $hasPedido['qtde'] = $qtd;
        }
        
        $cdEmpresa = $arrEmpresas[0]['cdEmpresa'];

        //produtos
        $produtos = Produtos::listByEmpresa($cdEmpresa, $cdUsuario);
        $arrProdutos = array_map(function($arr) use ($numPagina) {
            return ApiVitrine::arrProdutos($arr);
        }, $produtos);

        foreach( $arrProdutos as $keyProduto=>$value ) {
            $cdProduto = $value['cdProduto'];
            $imagens = $objProduto->listByImagens($cdProduto);
            $arrImagens[$cdProduto] = array_map(function($arr) use ($cdProduto) {
                return ApiVitrine::arrImagens($arr);
            }, $imagens);
            $arrProdutos[$keyProduto]['arrImagem'] = $arrImagens[$cdProduto];
        }
        
        foreach( $arrProdutos as $key=>$value ) {
            $cdProduto = $value['cdProduto'];
            $categorias = Produtos::listByProdutoCategoria($cdProduto);
            $arrCategorias[$cdProduto] = array_map(function($arr) use ($cdProduto) {
                return ApiVitrine::arrCategorias($arr);
            }, $categorias);
            $arrProdutos[$key]['arrCategorias'] = $arrCategorias[$cdProduto];
        }

        $categorias = Empresa::listCategorias($cdEmpresa);
        $arrEmpresas[0]['categorias'] = array_map(function($arr) use ($cdEmpresa) {
            return [
                'cdCategoria' => (int) $arr["id_categoria"],
                'noCategoria' => $arr["no_categoria"]
            ];
        }, $categorias);
        
        $pagseguroOrderStatus = new PagseguroOrderStatus();
        $valorTotalByUsuario = $pagseguroOrderStatus->getValorTotalByUsuario($cdUsuario);
        $dataSaldos = [
            'vlCreditoPago'  => (float) $valorTotalByUsuario['vl_credito_pago'],
            'vlGastoCarteira'  => (float) $valorTotalByUsuario['vl_gasto_carteira'],
            'vlSaldoLiquido'  => (float) $valorTotalByUsuario['vl_saldo_liquido']
        ];

        echo json_encode([
            'success' => true,
            'data' => [
                'empresaInicial' => $arrEmpresas[0]
              , 'empresas' => $arrEmpresas
              , 'imagensEmpresa' => $arrImagensEmpresa
              , 'pedido' => $hasPedido
              , 'produtos' => $arrProdutos
            ],
            'saldos' => $dataSaldos,
            'environment' => Config::getEnvironment(),
            'message' => 'Pedido gerado e finalizado com sucesso.'
        ]);
    } catch (\Exception $ex) {
        echo json_encode([
            'message' => $ex,
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});

/**
 * https://luzicity.com.br/app-sponsored/vitrine/combo-categorias/cd-empresa/1
 * 
 */
$app->get('/vitrine/combo-categorias/cd-empresa/{cdEmpresa}', function($request, $response, $params) use ($app) {
    try {
        $cdEmpresa = (int) $params['cdEmpresa'];
        $empresas = Empresa::listCategorias($cdEmpresa);
        $arrEmpresas = array_map(function($arr) use ($cdEmpresa) {
            return [
                'cdCategoria' => (int) $arr["id_categoria"],
                'noCategoria' => $arr["no_categoria"]
            ];
            return $arr;
        }, $empresas);

        echo json_encode($arrEmpresas);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});

/**
 * https://luzicity.com.br/app-sponsored/vitrine/list-produtos/cd-empresa/2
 * 
 */
$app->get('/vitrine/list-produtos/cd-empresa/{cdEmpresa}', function($request, $response, $params) use ($app) {
    $objProduto = new Produtos();
    try {
        $cdEmpresa = (int) $params['cdEmpresa'];
        $produtos = Produtos::listAllByEmpresa($cdEmpresa);
        $arrProdutos = array_map(function($arr) use ($cdEmpresa) {
            return ApiVitrine::arrProdutos($arr);
        }, $produtos);

        foreach( $arrProdutos as $key=>$value ) {
            $cdProduto = $value['cdProduto'];
            $imagens = $objProduto->listByImagens($cdProduto);
            $arrImagens[$cdProduto] = array_map(function($arr) use ($cdProduto) {
                return ApiVitrine::arrImagens($arr);
            }, $imagens);
            $arrProdutos[$key]['arrImagem'] = $arrImagens[$cdProduto];
        }

        foreach( $arrProdutos as $key=>$value ) {
            $cdProduto = $value['cdProduto'];
            $categorias = Produtos::listByProdutoCategoria($cdProduto);
            $arrCategorias[$cdProduto] = array_map(function($arr) use ($cdProduto) {
                return ApiVitrine::arrCategorias($arr);
            }, $categorias);
            $arrProdutos[$key]['arrCategorias'] = $arrCategorias[$cdProduto];
        }

        foreach( $arrProdutos as $key=>$value ) {
            $listTipoProduto = Produtos::listTipoProduto($cdEmpresa);
            $arrTipoProduto[$cdProduto] = array_map(function($arr) use ($cdProduto) {
                return ApiVitrine::arrTipoProduto($arr);
            }, $listTipoProduto);
            $arrProdutos[$key]['arrTipoProduto'] = $arrTipoProduto[$cdProduto];
        }
        
        echo json_encode($arrProdutos);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});

/**
 * https://luzicity.com.br/app-sponsored/vitrine/list-produtos/cd-categoria/9
 * 
 */
$app->get('/vitrine/list-produtos/cd-categoria/{cdCategoria}', function($request, $response, $params) use ($app) {
    
    $objProduto = new Produtos();
    try {
        $cdCategoria = (int) $params['cdCategoria'];
        $produtos = Produtos::listByCategoria($cdCategoria);
        $arrProdutos = array_map(function($arr) use ($cdCategoria) {
            return ApiVitrine::arrProdutos($arr);
        }, $produtos);

        foreach( $arrProdutos as $key=>$value ) {
            $cdProduto = $value['cdProduto'];
            $imagens = $objProduto->listByImagens($cdProduto);
            $arrImagens[$cdProduto] = array_map(function($arr) use ($cdProduto) {
                return ApiVitrine::arrImagens($arr);
            }, $imagens);
            $arrProdutos[$key]['arrImagem'] = $arrImagens[$cdProduto];
        }
        echo json_encode($arrProdutos);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});

/**
 * Salvar pedido.
 * @link https://luzicity.com.br/app-sponsored/vitrine/new/user/14
 */
$app->post('/vitrine/gerar-pedido/user/{cdUser}', function($req, $res, $args) use ($app) {

    $objPedido = new Pedidos();
    $objPedido->getBegin();
    try {
        $cdUser = null;
        if (isset($args['cdUser'])) {
            $cdUser = (int) $args['cdUser'];
        }

        $allPostPutVars = $req->getParsedBody();
        $objData = (object) $allPostPutVars;
        $data = [];

        $pedido = new stdClass();
        $pedido->cdPedidoFormaCompra = Pedidos::PEDIDO_FORMA_COMPRA_LOJA;
        $pedido->cdUsuarioSolicitante = $cdUser;
        $pedido->cdEmpresa = $objData->cdEmpresa;
        $pedido->vlTotalCompra = $objData->vlTotalProduto;
        $pedido->vlTotalFrete = $objData->vlTotalFrete;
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

            $apiPedidos = new ApiPedidos();
            if( $arrProduto['cdTipoProduto'] == ApiVitrine::TIPO_PRODUTO_PICO) {
                $objPico = new stdClass();
                $objPico->noNome = '';
                $objPico->txDescricao = '';
                $objPico->txLatitude = '';
                $objPico->txLongitude = '';
                $objPico->cdUsuario = $cdUser;
                $objPico->cdPedido = $cdPedido;
                $objPico->isAtivo = 0;
                $pico = new Picos($objPedido->getSqlTransaction());
                $cdPico = $pico->savePico($objPico);

                $dataRecebido = $apiPedidos->receberPedido($cdPedido, $cdUser, 'TIPO_PRODUTO_PICO_' . ApiVitrine::TIPO_PRODUTO_PICO, $pedido->cdPedidoFormaCompra);
                $objPedido->updatePedidoRecebido($dataRecebido);

                $dataFrete = new stdClass();
                $dataFrete->cdPedido = $cdPedido;
                $dataFrete->cdAndamentoFrete = ApiPedidos::ANDAMENTO_FRETE_100_PERCENTE;
                $objPedido->addPedidoAndamentoFrete($dataFrete);

            } else if( $arrProduto['cdTipoProduto'] == ApiVitrine::TIPO_PRODUTO_EMPRESA) {

                $data = [];
                $data['cdUsuario'] = $cdUser;
                $data['cdPedido'] = $cdPedido;
                $data['noRazaoSocial'] = 'XXX';
                $data['noFantasia'] = 'XXX';
                $data['nuCnpjCpf'] = 'XXX';
                $data['txInscricao'] = 'XXX';
                $data['dsEmailXml'] = 'XXX';
                $objEmpresa = new Empresa($objPedido->getSqlTransaction());
                $cdEmpresa = $objEmpresa->saveEmpresa($data);
                $objEmpresa->saveEmpresaTipoProduto($cdEmpresa, ApiCompanies::TIPO_PRODUTO_FISICO);

                $dataRecebido = $apiPedidos->receberPedido($cdPedido, $cdUser, 'TIPO_PRODUTO_EMPRESA_' . ApiVitrine::TIPO_PRODUTO_EMPRESA, $pedido->cdPedidoFormaCompra);
                $objPedido->updatePedidoRecebido($dataRecebido);

                $dataFrete = new stdClass();
                $dataFrete->cdPedido = $cdPedido;
                $dataFrete->cdAndamentoFrete = ApiPedidos::ANDAMENTO_FRETE_100_PERCENTE;
                $objPedido->addPedidoAndamentoFrete($dataFrete);
                
            } else {}
        }

        $arrPedidoCarteiraFinanceira = new stdClass();
        $arrPedidoCarteiraFinanceira->vlSponsorMe = ($objData->vlTotalProduto + $objData->vlTotalFrete);
        $arrPedidoCarteiraFinanceira->cdUsuarioPatrocinador = $cdUser;
        $arrPedidoCarteiraFinanceira->cdPedido = $cdPedido;
        $cdPedidoCarteiraFinanceira = $objPedido->savePedidoCarteiraFinanceira($arrPedidoCarteiraFinanceira);
        $data['pedidoCarteiraFinanceira'] = $cdPedidoCarteiraFinanceira;

        $pagseguroOrderStatus = new PagseguroOrderStatus($objPedido->getSqlTransaction());
        $valorTotalByUsuario = $pagseguroOrderStatus->getValorTotalByUsuario($cdUser);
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
            'message' => 'Pedido gerado com sucesso.'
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
 * Salvar pedido.
 * @link https://luzicity.com.br/app-sponsored/vitrine/new/user/14
 */
$app->post('/vitrine/gerar-sponsor-me/user/{cdUser}', function($req, $res, $args) use ($app) {

    $objPedido = new Pedidos();
    $objPedido->getBegin();
    try {
        $cdUser = null;
        if (isset($args['cdUser'])) {
            $cdUser = (int) $args['cdUser'];
        }

        $allPostPutVars = $req->getParsedBody();
        $objData = (object) $allPostPutVars;
        
        if( $objData->isTermoAceite !== true ) {
            throw new Exception('Necessário ler, entender e aceitar os termos do contrato.');
        }

        $data = [];

        $pedido = new stdClass();
        $pedido->cdPedidoFormaCompra = 2;
        $pedido->cdUsuarioSolicitante = $cdUser;
        $pedido->cdEmpresa = $objData->cdEmpresa;
        $pedido->vlTotalCompra = $objData->vlTotalProduto;
        $pedido->vlTotalFrete = $objData->vlTotalFrete;
        $pedido->isTermoAceite = $objData->isTermoAceite;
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

            $produto->vlProduto = (float) $vlProduto;
            $produto->vlFrete = (float) $arrProduto['vlFrete'];

            $cdPedidoProduto = $objPedido->savePedidoProdutos($produto);
            $data['pedidoProduto'][] = $cdPedidoProduto;
        }

        if( $objData->vlEntrada > 0 ) {
            $sponsorMe = new stdClass();
            $sponsorMe->cdPedido = $cdPedido;
            $sponsorMe->cdUsuarioPatrocinador = $cdUser;
            $sponsorMe->vlSponsorMe = $objData->vlEntrada;
            $cdPedidoCarteiraFinanceira = $objPedido->savePedidoCarteiraFinanceira($sponsorMe);
            $data['pedidoCarteiraFinanceira'][] = $cdPedidoCarteiraFinanceira;
        }
        $objPedido->getCommit();
        echo json_encode([
            'success' => true,
            'data' => [$objData, $data, $objData->isTermoAceite, $objData->vlEntrada],
            'environment' => Config::getEnvironment(),
            'message' => 'Sponsor-ME gerado com sucesso. Faça sua campanha, adicione um perfil legal para ser patrocinado.'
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
