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

//vitrine/save-novo.php?cdUsuario=' + cdUsuario

class ApiVitrine {
    
    const TIPO_PRODUTO_FISICO = 1;
    const TIPO_PRODUTO_PICO = 2;
    const TIPO_PRODUTO_EMPRESA = 3;


    public static function arrProdutos($arr) {
        return [
            'cdProduto' => (int) $arr["id_produto"],
            'nuCodigo' => (int) $arr["nu_codigo"] ? $arr["nu_codigo"]: ($arr["tx_referencia"] ? $arr["tx_referencia"] : $arr["id_produto"]),
            'cdEmpresa' => (int) $arr["id_empresa"],
            'cdUsuario' => (int) $arr["id_usuario"],
            'cdPedidoFormaCompra' => (int) $arr["id_pedido_forma_compra"],
            'noPedidoFormaCompra' => $arr["no_forma_compra"],
            'cdTipoProduto' => (int) $arr["id_tipo_produto"],
            'noTipoProduto' => $arr["no_tipo_produto"],
            'noProduto' => $arr["no_produto"],
            'nuNcm' => $arr["nu_ncm"],
            'nuCodigoBarras' => $arr["nu_codigo_barras"],
            'txResumo' => $arr["tx_resumo"],
            'txDescricao' => $arr["ds_produto"],
            'vlProduto' => (float) ($arr["vl_produto"] ? $arr["vl_produto"] : 0.0),
            'vlPromocional' => (float) ($arr["vl_promocional"] ? $arr["vl_promocional"] : 0.0),
            'vlFrete' => (float) ($arr["vl_frete"] ? $arr["vl_frete"] : 0.0),
            'vlEntradaMinima' => (int) $arr["vl_entrada_minima"],
            'nuEstoque' => $arr["nu_estoque"],
            'isDestaque' => $arr["is_destaque"] == 1 ? true : false,
            'isAtivo' => $arr["is_ativo"] == 1 ? true : false,
            'nuLargura' => (int) $arr["nu_largura"],
            'nuAltura' => (int) $arr["nu_altura"],
            'nuComprimento' => (int) $arr["nu_comprimento"],
            'txEmailOnlyUser' => $arr["tx_email_only_user"],
            'nuPeso' => (int) $arr["nu_peso"]
        ];
    }
    public static function arrImagens($arr) {
        return [
            'cdImagem' => (int) $arr["id_imagem"],
            'cdProduto' => (int) $arr["id_produto"],
            'isCapa' => (int) $arr["is_capa"],
            'txPath' => $arr["tx_path"]
        ];
    }
    public static function arrCategorias($arr) {
        return [
            'cdCategoria' => (int) $arr["id_categoria"],
            'noCategoria' => $arr["no_categoria"]
        ];
    }
    public static function arrTipoProduto($arr) {
        return [
            'cdTipoProduto' => (int) $arr["id_tipo_produto"],
            'noTipoProduto' => $arr["no_tipo_produto"]
        ];
    }
}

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

        //out
        echo json_encode([
              'empresaInicial' => $arrEmpresas[0]
            , 'empresas' => $arrEmpresas
            , 'imagensEmpresa' => $arrImagensEmpresa
            , 'pedido' => $hasPedido
            , 'produtos' => $arrProdutos
        ]);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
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
        $pedido->cdPedidoFormaCompra = 1;
        $pedido->cdUsuarioSolicitante = $cdUser;
        $pedido->cdEmpresa = $objData->cdEmpresa;
        $pedido->vlTotalCompra = $objData->vlTotalProduto;
        $pedido->vlTotalFrete = $objData->vlTotalFrete;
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

            } else {
                
            }
            
            
        }

        $arrPedidoCarteiraFinanceira = new stdClass();
        $arrPedidoCarteiraFinanceira->vlSponsorMe = ($objData->vlTotalProduto + $objData->vlTotalFrete);
        $arrPedidoCarteiraFinanceira->cdUsuarioPatrocinador = $cdUser;
        $arrPedidoCarteiraFinanceira->cdPedido = $cdPedido;
        $cdPedidoCarteiraFinanceira = $objPedido->savePedidoCarteiraFinanceira($arrPedidoCarteiraFinanceira);
        $data['pedidoCarteiraFinanceira'] = $cdPedidoCarteiraFinanceira;

        $objPedido->getCommit();
        echo json_encode([
            'success' => true,
            'data' => [$objData, $data],
            'environment' => Config::getEnvironment(),
            'message' => 'Pedido gerado, finalize a compra em meus pedidos.'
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
