<?php

/**
 * 
 * /pages/api-vitrine.php
 * 
 * 
 */
use \Essencials\Model\Empresa;
use Essencials\Model\Produtos;
use \Essencials\Model\Pedidos;

//vitrine/save-novo.php?cdUsuario=' + cdUsuario



/**
 * Lista as empresas que o usuário pode visualizar.
 * @link https://luzicity.com.br/app-sponsored/vitrine/combo-empresas/cd-usuario/14
 */
$app->get('/vitrine/combo-empresas/cd-usuario/{cdUsuario}'
        , function($req, $res, $args) use ($app) {
    try {

        $cdUsuario = 0;
        if (isset($args['cdUsuario'])) {
            $cdUsuario = (int) $args['cdUsuario'];
        } else {
            throw new Exception("Usuário Obrigatório!");
        }
        $empresas = Empresa::comboAll();
        $arrEmpresas = array_map(function($arr) {
            return [
                'idEmpresa' => (int) $arr["id_empresa"],
                'noEmpresa' => (strlen($arr["no_fantasia"]) >= 2) ? $arr["no_fantasia"] : $arr["no_razao_social"],
                'nuCpf' => $arr["nu_cnpj_cpf"],
            ];
            return $arr;
        }, $empresas);
        $pedido = Pedidos::hasPedido($cdUsuario);
        $hasPedido = ['hasPedido' => false, 'qtde' => 0];
        if (array_key_exists(0, $pedido)) {
            $qtd = (int) $pedido[0]['has_pedido'];
            $hasPedido['hasPedido'] = ($qtd > 0) ? true : false;
            $hasPedido['qtde'] = $qtd;
        }
        echo json_encode(['empresas' => $arrEmpresas, 'pedido' => $hasPedido]);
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
                'idCategoria' => (int) $arr["id_categoria"],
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
 * https://luzicity.com.br/app-sponsored/vitrine/list-produtos/cd-empresa/1
 * 
 */
$app->get('/vitrine/list-produtos/cd-empresa/{cdEmpresa}', function($request, $response, $params) use ($app) {
    try {
        $cdEmpresa = (int) $params['cdEmpresa'];
        $produtos = Produtos::listByEmpresa($cdEmpresa);
        $arrProdutos = array_map(function($arr) use ($cdEmpresa) {
            return [
                'idProduto' => (int) $arr["id_produto"],
                'nuCodigo' => $arr["nu_codigo"] ? $arr["nu_codigo"] : $arr["id_produto"],
                'noProduto' => $arr["no_produto"],
                'txResumo' => $arr["tx_resumo"],
                'descricao' => $arr["ds_produto"],
                'vlProduto' => $arr["vl_produto"] ? $arr["vl_produto"] : 0,
                'vlPromocional' => $arr["vl_promocional"] ? $arr["vl_promocional"] : 0,
                'vlFrete' => $arr["vl_frete"] ? $arr["vl_frete"] : 0,
                'isEstoque' => $arr["is_estoque"] ? true : false,
                'imagem' => $arr["tx_path"]
            ];
        }, $produtos);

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
    try {
        $cdCategoria = (int) $params['cdCategoria'];
        $produtos = Produtos::listByCategoria($cdCategoria);
        $arrProdutos = array_map(function($arr) use ($cdCategoria) {
            return [
                'idProduto' => (int) $arr["id_produto"],
                'nuCodigo' => $arr["nu_codigo"] ? $arr["nu_codigo"] : $arr["id_produto"],
                'noProduto' => $arr["no_produto"],
                'txResumo' => $arr["tx_resumo"],
                'descricao' => $arr["ds_produto"],
                'vlProduto' => $arr["vl_produto"] ? $arr["vl_produto"] : 0,
                'vlPromocional' => $arr["vl_promocional"] ? $arr["vl_promocional"] : 0,
                'vlFrete' => $arr["vl_frete"] ? $arr["vl_frete"] : 0,
                'isEstoque' => $arr["is_estoque"] ? true : false,
                'imagem' => $arr["tx_path"]
            ];
        }, $produtos);
        echo json_encode($arrProdutos);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});

/**
 * https://luzicity.com.br/app-sponsored/vitrine/list-produtos/pagina/2
 * 
 */
$app->get('/vitrine/list-produtos/pagina/{numPagina}', function($request, $response, $params) use ($app) {
    try {
        $numPagina = (int) $params['numPagina'];
        $produtos = Produtos::listAll($numPagina);
        $arrProdutos = array_map(function($arr) use ($numPagina) {
            return [
                'idProduto' => (int) $arr["id_produto"],
                'nuCodigo' => $arr["nu_codigo"] ? $arr["nu_codigo"] : $arr["id_produto"],
                'noProduto' => $arr["no_produto"],
                'txResumo' => $arr["tx_resumo"],
                'descricao' => $arr["ds_produto"],
                'vlProduto' => $arr["vl_produto"] ? $arr["vl_produto"] : 0,
                'vlPromocional' => $arr["vl_promocional"] ? $arr["vl_promocional"] : 0,
                'vlFrete' => $arr["vl_frete"] ? $arr["vl_frete"] : 0,
                'isEstoque' => $arr["is_estoque"] ? true : false,
                'imagem' => $arr["tx_path"],
                'pagina' => $numPagina
            ];
        }, $produtos);
        echo json_encode($arrProdutos);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});
