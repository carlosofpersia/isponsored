<?php

/**
 * 
 * /pages/api-vitrine.php
 * 
 * 
 */
use \Essencials\Model\Empresa;
use \Essencials\Model\Categoria;

//vitrine/save-novo.php?cdUsuario=' + cdUsuario







/**
 * https://luzicity.com.br/app-sponsored/pedidos/list-pedidos.php?cdUsuario=14 
 * 
 */
$app->get('/vitrine/combo-empresas', function($request, $response, $params) use ($app) {
    try {
        $empresas = Empresa::comboAll();
        $arrEmpresas = array_map(function($arr) use ($cdEmpresa) {
            return [
                'idEmpresa' => (int) $arr["id_empresa"],
                'noRazaoSocial' => $arr["no_razao_social"],
                'noFantasia' => $arr["no_fantasia"],
                'nuCnpjCpf' => $arr["nu_cnpj_cpf"]
            ];
            return $arr;
        }, $empresas);

        echo json_encode($arrEmpresas);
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
        $produtos = Empresa::listProdutos($cdEmpresa);
        $arrProdutos = array_map(function($arr) use ($cdEmpresa) {
            $vlUnidadeProduto = ($arr["vl_produto"]) ? number_format($arr["vl_produto"], 2, ',', '.') : 0;
            return [
                'idProduto' => (int) $arr["id_produto"],
                'nuCodigo' => $arr["nu_codigo"],
                'noProduto' => $arr["no_produto"],
                'txResumo' => $arr["tx_resumo"],
                'descricao' => $arr["ds_produto"],
                'valor' => $vlUnidadeProduto,
                //'idPedido' => $arr["id_pedido"],
                'imagem' => $arr["tx_path"],
                'hasPedido' => $arr["has_pedido"]
            ];
            return $arr;
        }, $produtos);

        echo json_encode($arrProdutos);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});

/**
 * https://luzicity.com.br/app-sponsored/vitrine/list-produtos/cd-empresa/1
 * 
 */
$app->get('/vitrine/list-produtos/cd-categoria/{cdCategoria}', function($request, $response, $params) use ($app) {
    try {
        $cdCategoria = (int) $params['cdCategoria'];
        $produtos = Categoria::listProdutos($cdCategoria);
        $arrProdutos = array_map(function($arr) use ($cdCategoria) {
            $vlUnidadeProduto = ($arr["vl_produto"]) ? number_format($arr["vl_produto"], 2, ',', '.') : 0;
            return [
                'idProduto' => (int) $arr["id_produto"],
                'nuCodigo' => $arr["nu_codigo"],
                'noProduto' => $arr["no_produto"],
                'txResumo' => $arr["tx_resumo"],
                'descricao' => $arr["ds_produto"],
                'valor' => $vlUnidadeProduto,
                //'idPedido' => $arr["id_pedido"],
                'imagem' => $arr["tx_path"],
                'hasPedido' => $arr["has_pedido"]
            ];
            return $arr;
        }, $produtos);

        echo json_encode($arrProdutos);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});
