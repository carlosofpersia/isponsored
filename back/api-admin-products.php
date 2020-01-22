<?php

/**
 * /pages/api-wallet.php
 * https://luzicity.com.br/app-sponsored/
 */
use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;

/**
 * 
 * https://luzicity.com.br/app-sponsored/admin-products/cadastrar
  curl -H "Content-Type: application/json" -X POST -d '{ "noProduto": "Produto01", "idProduto": 1011 }' https://luzicity.com.br/app-sponsored/admin-products/cadastrar
 */
$app->post('/admin-products/cadastrar', function(Request $request, Response $response, $args) use ($app) {

    try {

//        $_POST = file_get_contents("php://input");
//        $data = json_decode($_POST, true);
//        var_dump($data);
        //POST or PUT
        $allPostPutVars = $request->getParsedBody();
        //echo json_encode($allPostPutVars);

          foreach ($allPostPutVars as $key => $param) {
          //POST or PUT parameters list
              var_dump("$key => $param");
          }

    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});
