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

class ApiVitrine {

    public static function arrProdutos($arr) {
        return [
            'idProduto' => (int) $arr["id_produto"],
            'cdProduto' => (int) $arr["nu_codigo"] ? $arr["nu_codigo"]: ($arr["tx_referencia"] ? $arr["tx_referencia"] : $arr["id_produto"]),
            'cdEmpresa' => $arr["id_empresa"],
            'cdUsuario' => $arr["id_usuario"],
            'cdPedidoFormaCompra' => $arr["id_pedido_forma_compra"],
            'noPedidoFormaCompra' => $arr["no_forma_compra"],
            'noProduto' => $arr["no_produto"],
            'txResumo' => $arr["tx_resumo"],
            'txDescricao' => $arr["ds_produto"],
            'vlProduto' => (float) $arr["vl_produto"] ? $arr["vl_produto"] : 0.0,
            'vlPromocional' => (float) $arr["vl_promocional"] ? $arr["vl_promocional"] : 0.0,
            'vlFrete' => (float) $arr["vl_frete"] ? $arr["vl_frete"] : 0.0,
            'nuEstoque' => $arr["nu_estoque"],
            'isDestaque' => $arr["is_destaque"],
            'isAtivo' => $arr["is_ativo"],
            'nuLargura' => (int) $arr["nu_largura"],
            'nuAltura' => (int) $arr["nu_altura"],
            'nuComprimento' => (int) $arr["nu_comprimento"],
            'nuPeso' => (int) $arr["nu_peso"]
        ];
    }
    public static function arrImagens($arr) {
        return [
            'idImagem' => (int) $arr["id_imagem"],
            'idProduto' => (int) $arr["id_produto"],
            'isCapa' => (int) $arr["is_capa"],
            'txPath' => $arr["tx_path"]
        ];
    }
    public static function arrCategorias($arr) {
        return [
            'idCategoria' => (int) $arr["id_categoria"],
            'noCategoria' => $arr["no_categoria"]
        ];
    }
}

/**
 * Lista as empresas que o usuário pode visualizar.
 * @link https://luzicity.com.br/app-sponsored/vitrine/combo-empresas/cd-usuario/14/pagina/2
 */
$app->get('/vitrine/combo-empresas/cd-usuario/{cdUsuario}/pagina/{numPagina}'
        , function($req, $res, $args) use ($app) {
    try {

        $cdUsuario = 0;
        if (isset($args['cdUsuario'])) {
            $cdUsuario = (int) $args['cdUsuario'];
        } else {
            throw new Exception("Usuário Obrigatório!");
        }

        $numPagina = 0;
        if (isset($args['numPagina'])) {
            $numPagina = (int) $args['numPagina'];
        } else {
            throw new Exception("Número página obrigatório!");
        }

        //empresas
        $empresas = Empresa::comboAll();
        $arrEmpresas = array_map(function($arr) {
            return [
                'idEmpresa' => (int) $arr["id_empresa"],
                'noEmpresa' => (strlen($arr["no_fantasia"]) >= 2) ? $arr["no_fantasia"] : $arr["no_razao_social"],
                'nuCpf' => $arr["nu_cnpj_cpf"],
            ];
        }, $empresas);

        //pedidos
        $pedido = Pedidos::hasPedido($cdUsuario);
        $hasPedido = ['hasPedido' => false, 'qtde' => 0];
        if (array_key_exists(0, $pedido)) {
            $qtd = (int) $pedido[0]['has_pedido'];
            $hasPedido['hasPedido'] = ($qtd > 0) ? true : false;
            $hasPedido['qtde'] = $qtd;
        }

        //produtos
        $produtos = Produtos::listAll($numPagina);
        $arrProdutos = array_map(function($arr) use ($numPagina) {
            return ApiVitrine::arrProdutos($arr);
        }, $produtos);

        //out
        echo json_encode([
            'empresas' => $arrEmpresas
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
            return ApiVitrine::arrProdutos($arr);
        }, $produtos);

        foreach( $arrProdutos as $key=>$value ) {
            $cdProduto = $value['idProduto'];
            $imagens = Produtos::listByImagens($cdProduto);
            $arrImagens[$cdProduto] = array_map(function($arr) use ($cdProduto) {
                return ApiVitrine::arrImagens($arr);
            }, $imagens);
            $arrProdutos[$key]['arrImagem'] = $arrImagens[$cdProduto];
        }
        
        foreach( $arrProdutos as $key=>$value ) {
            $cdProduto = $value['idProduto'];
            $categorias = Produtos::listByProdutoCategoria($cdProduto);
            $arrCategorias[$cdProduto] = array_map(function($arr) use ($cdProduto) {
                return ApiVitrine::arrCategorias($arr);
            }, $categorias);
            $arrProdutos[$key]['arrCategorias'] = $arrCategorias[$cdProduto];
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
    try {
        $cdCategoria = (int) $params['cdCategoria'];
        $produtos = Produtos::listByCategoria($cdCategoria);
        $arrProdutos = array_map(function($arr) use ($cdCategoria) {
            return ApiVitrine::arrProdutos($arr);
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
        
        
        //Note: For FTP Link user: softcobra pass: softcobra.com


        
        $dataEncode = base64_decode("U2FsdGVkX19+tBZPaBYJnyNm9Avcg1bQre0Gjtfeey+V+xp+KQJWncXy3Mb2FmSp"); 
        
        var_dump($dataEncode);
        exit();

        $a = base64_decode("aHR0cDovL2Nsa3ouYmUvVWp0ZHoyTA==");
        var_dump($a);
        $b = explode('.', $a);
        var_dump($b);
        exit();
        

        //$d = "https://ws.sandbox.pagseguro.uol.com.br/v3/transactions/13503E2EF750F750589FF4F73F97837C2E98?email=carloseduardophp%40gmail.com&token=33F14C8920584CB89114D64FD73F1344";
        //$e = preg_replace("/(%40)/", '@', $d);
        
var_dump($d);
var_dump($e);
exit();
                
        //WALLET.1581476036.14

        $hash = base64_decode("V0FMTEVULjE1ODE0NzYwMzYuMTQ=");

        $arr = explode('.', $hash);
        
        $data = date("d/m/Y h:i:s", $arr[1]);

        var_dump($data);
        exit();
        
        $data = "4F76980D-F430-437D-B088-D56ABAC93AAF"; 

        var_dump(preg_replace("/[-]/", '', $data));
        exit();
        
//        

//        
        $numPagina = (int) $params['numPagina'];
        $produtos = Produtos::listAll($numPagina);
        $arrProdutos = array_map(function($arr) use ($numPagina) {
            return ApiVitrine::arrProdutos($arr);
        }, $produtos);
        echo json_encode($arrProdutos);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});
