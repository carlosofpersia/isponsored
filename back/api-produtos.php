<?php

/**
 * /app-sponsored/api-produtos.php
 * 
 * 
 */
use \Essencials\PagSeguro\Config;
use \Essencials\Model\Produtos;
use \Essencials\Model\Imagem;

use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;

/**
 * Salvar Multiplas Imagens no Servidor.
 * @link https://luzicity.com.br/app-sponsored/produtos/empresa/2/produto/novo/salvar
 */
$app->post('/produtos/empresa/{cdEmpresa}/produto/novo/salvar', function($req, $res, $args) use ($app) {
    $arrFullPath = [];
    $produtos = new Produtos();
    $produtos->getBegin();
    $imagem = new Imagem();

    try {
        $arrSuccess = [];
        $allPostPutVars = $req->getParsedBody();
        $cdUsuario = $allPostPutVars['cdUsuario'];
        $cdEmpresa = $allPostPutVars['cdEmpresa'];
        $arrPhotos = $allPostPutVars['arrPhotos'];
        $arrProduto = $allPostPutVars['produto'];
        $arrCategorias = $arrProduto['arrCategorias'];
        unset($arrProduto['arrCategorias']);


        $cdProduto = $produtos->saveProduto($arrProduto, $cdEmpresa, $cdUsuario);
        foreach($arrCategorias as $cdCategoria) {
            $produtos->saveProdutoCategoria($cdProduto, $cdCategoria);
        }
        foreach($arrPhotos as $key=>$photos ) {
            $pathUpload = "./assets/empresas/{$cdEmpresa}/produtos/";
            $extensao = 'png';
            $isPhotoCapa = $photos['isPhotoCapa'];
            $pathFull = Imagem::saveImageEmpresaProduto($photos, $cdEmpresa, $pathUpload, $extensao);
            $cdProdutoImagem = $produtos->saveProdutoImagem($cdProduto, $extensao, $pathFull, $isPhotoCapa);
            $arrFullPath[$cdProdutoImagem] = [
                'pathFull' => $pathFull,
                'cdImagem' => $cdProdutoImagem,
                'cdPhoto' => $photos['cdPhoto']
            ];
        }

        $message = 'Alterado com sucesso!';
        
        $produtos->getCommit();
        echo json_encode([
            'success' => true,
            'data' => $arrFullPath,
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

/**
 * Salvar Multiplas Imagens no Servidor.
 * @link https://luzicity.com.br/app-sponsored/produtos/empresa/2/update
 */
$app->put('/produtos/empresa/{cdEmpresa}/update', 
        function(Request $request, Response $response, $args) use ($app) {

    $arrFullPath = [];
    $allPostPutVars = $request->getParsedBody();
    $objData = (object) $allPostPutVars;

    $produtos = new Produtos();
    $produtos->getBegin();
    try {

        $cdProduto = (int) $objData->produto['cdProduto'];
        $cdEmpresa = (int) $objData->cdEmpresa;

        $objProduto = new stdClass();
        $objProduto->cdUsuario = $objData->cdUsuario;
        $objProduto->cdEmpresa = $cdEmpresa;
        $objProduto->cdProduto = $cdProduto;
        $objProduto->cdPedidoFormaCompra = $objData->produto['cdPedidoFormaCompra'];
        $objProduto->cdTipoProduto = $objData->produto['cdTipoProduto'];
        $objProduto->isAtivo = $objData->produto['isAtivo'] == true ? 1 : 0;
        $objProduto->isDestaque = $objData->produto['isDestaque'] == true ? 1 : 0;
        $objProduto->noProduto = $objData->produto['noProduto'];
        $objProduto->nuNcm = $objData->produto['nuNcm'];
        $objProduto->nuCodigoBarras = $objData->produto['nuCodigoBarras'];
        $objProduto->nuAltura = $objData->produto['nuAltura'];
        $objProduto->nuCodigo = $objData->produto['nuCodigo'];
        $objProduto->nuComprimento = $objData->produto['nuComprimento'];
        $objProduto->nuEstoque = $objData->produto['nuEstoque'];
        $objProduto->nuLargura = $objData->produto['nuLargura'];
        $objProduto->nuPeso = $objData->produto['nuPeso'];
        $objProduto->txDescricao = $objData->produto['txDescricao'];
        $objProduto->txResumo = $objData->produto['txResumo'];
        $objProduto->txEmailOnlyUser = $objData->produto['txEmailOnlyUser'];
        $objProduto->vlProduto = $objData->produto['vlProduto']['key'];
        $objProduto->vlPromocional = $objData->produto['vlPromocional']['key'];
        $objProduto->vlFrete = $objData->produto['vlFrete']['key'];
        $objProduto->vlEntradaMinima = $objData->produto['vlEntradaMinima'];

        //
        $produtos->updateProduto( $objProduto );

        //
        $produtos->deleteProdutoCategoria($cdProduto);
        $arrCategorias = $objData->produto['arrCategorias'];
        foreach($arrCategorias as $cdCategoria) {
            $produtos->saveProdutoCategoria($cdProduto, $cdCategoria);
        }

        //
        $cdImagemPhotoCapa = $objData->produto['cdImagemPhotoCapa'];
        if( $cdImagemPhotoCapa > 0 ) {
            $produtos->updateImagemPhotoCapa($cdProduto, $cdImagemPhotoCapa);
        }

        //
        $arrPhotos = $objData->produto['arrImagem'];
        foreach($arrPhotos as $photos ) {
            $pathUpload = "./assets/empresas/{$cdEmpresa}/produtos/";
            $extensao = 'png';
            $isPhotoCapa = $photos['isPhotoCapa'];
            $pathFull = Imagem::saveImageEmpresaProduto($photos, $cdEmpresa, $pathUpload, $extensao);
            $cdProdutoImagem = $produtos->saveProdutoImagem($cdProduto, $extensao, $pathFull, $isPhotoCapa);
            $arrFullPath[$photos['cdPhoto']] = $cdProdutoImagem;
        }

        $message = 'Produto alterado com sucesso.';

        $produtos->getCommit();

        echo json_encode([
            'success' => true,
            'data' => $arrFullPath,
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

/**
 * Excluir Imagem do Servidor.
 * @link https://luzicity.com.br/app-sponsored/produtos/empresa/2/produto/imagem/excluir
 */
$app->post('/produtos/empresa/{cdEmpresa}/produto/imagem/excluir', 
        function(Request $request, Response $response, $args) use ($app) {

    $produtos = new Produtos();
    $produtos->getBegin();
    try {
        
        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;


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

/**
 * Excluir Imagem do Servidor.
 * @link https://luzicity.com.br/app-sponsored/produtos/empresa/1/produto/13425/excluir
 */
$app->delete('/produtos/empresa/{cdEmpresa}/produto/{cdProduto}/excluir', 
        function(Request $request, Response $response, $args) use ($app) {

    $produtos = new Produtos();
    $produtos->getBegin();
    try {

        $cdEmpresa = 0;
        if (isset($args['cdEmpresa'])) {
            $cdEmpresa = (int) $args['cdEmpresa'];
        } else {
            throw new Exception("Empresa Obrigatório!");
        }

        $cdProduto = 0;
        if (isset($args['cdProduto'])) {
            $cdProduto = (int) $args['cdProduto'];
        } else {
            throw new Exception("Produto Obrigatório!");
        }

        $listImage = $produtos->listByImagens($cdProduto);
        if(count($listImage) > 0 ) {
            throw new \Exception("Favor excluir todas as imagens deste produto.");
        }

        $listPedidoProduto = $produtos->listPedidoProduto($cdProduto);
        if(count($listPedidoProduto) > 0 ) {
            throw new \Exception("Esse produto não pode ser excluido, pois já possui pedido, deixe o produto inativo e ninguém mais poderá comprá-lo.");
        }

        $produtos->deleteProdutoCategoria($cdProduto);
        $produtos->deleteProduto($cdEmpresa, $cdProduto);

        $message = 'Excluido com sucesso.';
        $produtos->getCommit();
        echo json_encode([
            'success' => true,
            'data' => [],
            'environment' => Config::getEnvironment(),
            'message' => $message
        ]);
    } catch (Exception $ex) {
        $produtos->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});
