<?php

/**
 * 
 * /pages/api-vitrine.php
 * 
 * 
 */
use \Essencials\Model\Empresa;
use \Essencials\Model\Produtos;
use \Essencials\Model\Pedidos;
use \Essencials\Model\Imagem;

//vitrine/save-novo.php?cdUsuario=' + cdUsuario

class ApiVitrine {

    public static function arrProdutos($arr) {
        return [
            'cdProduto' => (int) $arr["id_produto"],
            'nuCodigo' => (int) $arr["nu_codigo"] ? $arr["nu_codigo"]: ($arr["tx_referencia"] ? $arr["tx_referencia"] : $arr["id_produto"]),
            'cdEmpresa' => (int) $arr["id_empresa"],
            'cdUsuario' => (int) $arr["id_usuario"],
            'cdPedidoFormaCompra' => (int) $arr["id_pedido_forma_compra"],
            'noPedidoFormaCompra' => $arr["no_forma_compra"],
            'noProduto' => $arr["no_produto"],
            'txResumo' => $arr["tx_resumo"],
            'txDescricao' => $arr["ds_produto"],
            'vlProduto' => (float) ($arr["vl_produto"] ? $arr["vl_produto"] : 0.0),
            'vlPromocional' => (float) ($arr["vl_promocional"] ? $arr["vl_promocional"] : 0.0),
            'vlFrete' => (float) ($arr["vl_frete"] ? $arr["vl_frete"] : 0.0),
            'nuEstoque' => $arr["nu_estoque"],
            'isDestaque' => $arr["is_destaque"] == 1 ? true : false,
            'isAtivo' => $arr["is_ativo"] == 1 ? true : false,
            'nuLargura' => (int) $arr["nu_largura"],
            'nuAltura' => (int) $arr["nu_altura"],
            'nuComprimento' => (int) $arr["nu_comprimento"],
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
}

/**
 * Lista as empresas que o usuário pode visualizar.
 * @link https://luzicity.com.br/app-sponsored/vitrine/combo-empresas/cd-usuario/14/pagina/2
 */
$app->get('/vitrine/combo-empresas/cd-usuario/{cdUsuario}/tx-latitude/{txLatitude}/tx-longitude/{txLongitude}/pagina/{numPagina}'
        , function($req, $res, $args) use ($app) {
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
        $produtos = Produtos::listByEmpresa($cdEmpresa);
        $arrProdutos = array_map(function($arr) use ($numPagina) {
            return ApiVitrine::arrProdutos($arr);
        }, $produtos);
        
        foreach( $arrProdutos as $keyProduto=>$value ) {
            $cdProduto = $value['cdProduto'];
            $imagens = Produtos::listByImagens($cdProduto);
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
    try {
        $cdEmpresa = (int) $params['cdEmpresa'];
        $produtos = Produtos::listByEmpresa($cdEmpresa);
        $arrProdutos = array_map(function($arr) use ($cdEmpresa) {
            return ApiVitrine::arrProdutos($arr);
        }, $produtos);

        foreach( $arrProdutos as $key=>$value ) {
            $cdProduto = $value['cdProduto'];
            $imagens = Produtos::listByImagens($cdProduto);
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

        foreach( $arrProdutos as $key=>$value ) {
            $cdProduto = $value['cdProduto'];
            $imagens = Produtos::listByImagens($cdProduto);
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


/*

SELECT *, 
		SQRT(
        POW((69.1 * (registro.tx_latitude - -16.2514778)) , 2 ) + POW((53 * (registro.tx_longitude - -47.917755799999995)), 2)) AS distance 
FROM endereco registro ORDER BY distance ASC LIMIT 5

/*
SELECT *, SQRT(POW((69.1 * (locations.latitude - -25.428356)) , 2 ) + POW((53 * (locations.longitude - -49.273252          )), 2)) AS distance FROM locations ORDER BY distance ASC LIMIT 5
SELECT *, SQRT(POW((69.1 * (locations.latitude - -16.2514778)) , 2 ) + POW((53 * (locations.longitude - -47.917755799999995)), 2)) AS distance FROM locations ORDER BY distance ASC LIMIT 5
*/