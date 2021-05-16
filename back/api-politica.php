<?php

use \Essencials\PagSeguro\Config;
use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;

/**
 * 
 * file_put_contents('./arquivo.log', "carloss::notification->" . $transacaoCode);
 * 
 * https://luzicity.com.br/app-sponsored/politica/privacidade
 */
$app->get('/politica/privacidade', function(Request $request, Response $response, $args)
        use ($app) {

    try {

        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;


        $response->getBody()->write('<html>');
        $response->getBody()->write('<head></head>');
        $response->getBody()->write('<body>');
        $response->getBody()->write('<h1>Politicas de privacidade!</h1>');
        $response->getBody()->write('</body>');
        $response->getBody()->write('</html>');
        
        return $response;

        echo json_encode([
            'success' => $succes,
            'data' => $result,
            'environment' => Config::getEnvironment(),
            'message' => $message
        ]);
    } catch (\Exception $ex) {
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});



/**
 * 
 * file_put_contents('./arquivo.log', "carloss::notification->" . $transacaoCode);
 * 
 * https://luzicity.com.br/app-sponsored/politica/termos
 */
$app->get('/politica/termos', function(Request $request, Response $response, $args)
        use ($app) {

    try {

        $allPostPutVars = $request->getParsedBody();
        $objData = (object) $allPostPutVars;


        $response->getBody()->write('<html>');
        $response->getBody()->write('<head></head>');
        $response->getBody()->write('<body>');
        $response->getBody()->write('<h1>Politicas de privacidade!</h1>');
        $response->getBody()->write('</body>');
        $response->getBody()->write('</html>');
        
        return $response;

        echo json_encode([
            'success' => $succes,
            'data' => $result,
            'environment' => Config::getEnvironment(),
            'message' => $message
        ]);
    } catch (\Exception $ex) {
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
});