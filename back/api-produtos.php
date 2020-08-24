<?php

/**
 * /app-sponsored/api-produtos.php
 * 
 * 
 */
use \Essencials\Model\Produtos;
use \Essencials\Model\Imagem;

/**
 * Salvar Multiplas Imagens no Servidor.
 * @link https://luzicity.com.br/app-sponsored/produtos/empresa/2/produto/novo/salvar
 */
$app->post('/produtos/empresa/{cdEmpresa}/produto/novo/salvar', function($req, $res, $args) use ($app) {
    $arrFullPath = [];
    $produtos = new Produtos();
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

        $produtos->getBegin();

        $cdProduto = $produtos->saveProduto($arrProduto, $cdEmpresa, $cdUsuario);
        foreach($arrCategorias as $cdCategoria) {
            $produtos->saveProdutoCategoria($cdProduto, $cdCategoria);
        }
        foreach($arrPhotos as $key=>$photos ) {
            $pathUpload = "./assets/empresa{$cdEmpresa}ProdutoImg/";
            $extensao = 'png';
            $isPhotoCapa = $photos['isPhotoCapa'];
            $pathFull = Imagem::saveImageEmpresaProduto($photos, $cdEmpresa, $pathUpload, $extensao);
            $cdProdutoImagem = $produtos->saveProdutoImagem($cdProduto, $cdEmpresa, $extensao, $pathFull, $isPhotoCapa);
            $arrFullPath[$cdProdutoImagem] = $pathFull;
        }

        /*

        foreach($arrPhotos as $key=>$photos ) {
            $fileEncode = $photos['photo'];
            $cdPhoto = $photos['cdPhoto'];
            $isPhotoCapa = $photos['isPhotoCapa'];
            if( $fileEncode ) {
                $namePhoto = md5(uniqid(rand(), true));
                $extensao = 'png';
                $fileName = 'cdEmpresa' . $cdEmpresa . '_' . $namePhoto . '.' . $extensao;
                $binaryData = base64_decode($fileEncode, true);
                if( !$binaryData ) {
                    $encodeData = base64_encode(file_get_contents($fileEncode));
                    $binaryData = base64_decode($encodeData);
                }
                
                if( is_dir($pathUpload) === false ) {
                    mkdir($pathUpload);
                }
                $pathFull = $pathUpload . $fileName;
                unlink($pathFull);
                file_put_contents($pathFull, $binaryData);
                $arrSuccess[$key]['pathFull'] = $pathFull;
                $arrSuccess[$key]['fileName'] = $fileName;
                $arrSuccess[$key]['cdPhoto'] = $cdPhoto;
                $arrFullPath[] = $pathFull;
                $cdProdutoImagem = $produtos->saveProdutoImagem($cdProduto, $extensao, $pathFull, $isPhotoCapa);
            }
        }

         */
        echo json_encode([$cdProduto, $arrProduto, $arrFullPath, $cdEmpresa, $cdUsuario, 'status'=>true]);

        $produtos->getCommit();
    } catch (Exception $ex) {
        foreach($arrFullPath as $imagem) {
            unlink($imagem);
        }
        $produtos->getRollback();
        echo json_encode(['exception'=>$ex->getMessage(), 'status'=>false]);
    }
});

/**
 * Excluir Imagem do Servidor.
 * @link https://luzicity.com.br/app-sponsored/produtos/empresa/2/produto/imagem/excluir
 */
$app->post('/produtos/empresa/{cdEmpresa}/produto/imagem/excluir', function($req, $res, $args) use ($app) {
    try {
        $allPostPutVars = $req->getParsedBody();
        $cdEmpresa = $args['cdEmpresa'];
        $pathFull = $allPostPutVars['pathFull'];
        unlink($pathFull);
        echo json_encode(['status'=>true, 'cdEmpresa'=>$cdEmpresa]);
    } catch (Exception $ex) {
        echo json_encode(['exception'=>$ex->getMessage(), 'status'=>false]);
    }
});


