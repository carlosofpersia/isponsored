<?php

/**
 * /pages/api-companies.php
 * 
 * 
 */
use Essencials\Model\Produtos;

/**
 * Lista as empresas que o usuário pode visualizar.
 * @link https://luzicity.com.br/app-sponsored/produtos/empresa/2/produto/salvar-cadastro
 */
$app->post('/produtos/empresa/{cdEmpresa}/produto/salvar-cadastro', function($req, $res, $args) use ($app) {
    try {

        $arr = [];

        $allPostPutVars = $req->getParsedBody();
        echo json_encode($allPostPutVars);
        
        file_put_contents('./arquivo.log', json_encode($allPostPutVars));

        //$_POST = file_get_contents( 'php://input' );

                
        echo json_encode([$req, $res]);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});
