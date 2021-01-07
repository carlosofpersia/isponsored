<?php

/**
 * /pages/api-picos.php
 */

use \Essencials\PagSeguro\Config;

use \Slim\Http\Request as Request;
use \Slim\Http\Response as Response;

use \Essencials\Model\Picos;

/**
 * Lista os picos de acordo com a localizacao;
 * @link https://luzicity.com.br/app-sponsored/picos/cd-usuario/14/tx-latitude/-16.211338/tx-longitude/-47.923605/pagina/0
 */
$app->get("/picos/cd-usuario/{cdUsuario}/tx-latitude/{txLatitude}/tx-longitude/{txLongitude}/pagina/{numPagina}"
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
            $txLatitude = substr($args['txLatitude'], 0 , 10);
        }

        $txLongitude = '';
        if (isset($args['txLongitude'])) {
            $txLongitude = substr($args['txLongitude'], 0 , 10);
        }

        $numPagina = 0;
        if (isset($args['numPagina'])) {
            $numPagina = (int) $args['numPagina'];
        } else {
            throw new Exception("Número página obrigatório!");
        }

        //picos
        $picos = Picos::getPicoAllGeoLocalizacao($cdUsuario, $txLatitude, $txLongitude);

        $arrPicos = array_map(function($arr) {
            return [
                'cdPico' => (int) $arr["id"],
                'cdPicoTipo' => (int) $arr["id_pico_tipo"],
                'noPico' => $arr["no_pico"],
                'txDescricao' => $arr["tx_descricao"],
                'txLatitude' => $arr["tx_latitude"],
                'txLongitude' => $arr["tx_longitude"],
                'dtDatetime' => $arr["dt_datetime"],
                'cdUsuario' => $arr["id_usuario"],
                'noUsuario' => $arr["no_usuario"],
                'isVisibilidade' => ($arr["is_visibilidade"] == 1) ? 'on' : false,
                'distance' => $arr["distance"]
            ];
        }, $picos);

        //out
        echo json_encode($arrPicos);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});


/**
 * Muda visibilidade do usuario!;
 * @link https://luzicity.com.br/app-sponsored/picos/cd-usuario/14
 */
$app->put("/picos/cd-usuario/{cdUsuario}", function(Request $request, Response $response, $args) use ($app) {
    
    $parsedBody = $request->getParsedBody();
    $isVisibilidade = 0;
    if(isset($parsedBody['isVisibilidade'])) {
            $isVisibilidade = (int) $parsedBody['isVisibilidade'];
    }
    try {

        $cdUsuario = 0;
        if (isset($args['cdUsuario'])) {
            $cdUsuario = (int) $args['cdUsuario'];
        } else {
            throw new Exception("Usuário Obrigatório!");
        }

        $pico = new Picos();
        $isSuccess = $pico->changeVisibilityRemote($cdUsuario, $isVisibilidade);
        echo json_encode(['success' => $isSuccess
                , 'isVisibilidade' => $isVisibilidade
                , 'message' => 'Alterado com sucesso.']);
    } catch (Exception $ex) {
        echo json_encode(['success' => false
            , 'isVisibilidade' => $isVisibilidade
            , 'message'=> 'Exception: ' . $ex->getMessage()]);
    }
});



/**
 * Salva Localizacao atual!;
 * @link https://luzicity.com.br/app-sponsored/picos/salvar/cd-usuario/14
 */
$app->post("/picos/salvar/cd-usuario/{cdUsuario}"
        , function(Request $request, Response $response, $args) use ($app) {
    try {

        $parsedBody = $request->getParsedBody();

        $isVisibilidade = 0;
        if(isset($parsedBody['isVisibilidade'])) {
            $isVisibilidade = (int) $parsedBody['isVisibilidade'];
        } else {
            throw new Exception("Visibilidade Obrigatório!");
        }

        $txLatitude = 0;
        if (isset($parsedBody['txLatitude'])) {
            $txLatitude = $parsedBody['txLatitude'];
        } else {
            throw new Exception("Latitude Obrigatório!");
        }

        $txLongitude = 0;
        if (isset($parsedBody['txLongitude'])) {
            $txLongitude = $parsedBody['txLongitude'];
        } else {
            throw new Exception("Latitude Obrigatório!");
        }

        $cdUsuario = 0;
        if (isset($args['cdUsuario'])) {
            $cdUsuario = (int) $args['cdUsuario'];
        } else {
            throw new Exception("Usuário Obrigatório!");
        }

        $pico = new Picos();
        $isSuccess = $pico->savePicoGeoLocalizacao($cdUsuario, $txLatitude, $txLongitude, $isVisibilidade);
        echo json_encode(['success' => $isSuccess
                , 'isVisibilidade' => $isVisibilidade
                , 'message' => 'Salvo com sucesso.'
            ]);
    } catch (Exception $ex) {
        echo json_encode(['success' => false
            , 'isVisibilidade' => $isVisibilidade
            , 'message'=> 'Exception: ' . $ex->getMessage()]);
    }
});


/**
 * Salva Localizacao atual!;
 * @link https://luzicity.com.br/app-sponsored/picos/salvar/cd-pedido/2
 */
$app->post("/picos/salvar/cd-pedido/{cdPedido}"
        , function(Request $request, Response $response, $args) use ($app) {

    $pico = new Picos();
    $pico->getBegin();
    try {
        $parsedBody = $request->getParsedBody();
        $objPost = (object) $parsedBody;
        $objPost->noPico;
        $objPost->txDescricao;
        if(array_key_exists('lat', $objPost->txCurrentPosition) ) {
            $lat = substr($objPost->txCurrentPosition['lat'], 0, 10);
            $lng = substr($objPost->txCurrentPosition['lng'], 0, 10);
        } else {
            $coordinates = [];
            preg_match("/([-.0-9]*),\s?([-.0-9]*)/", $objPost->txCurrentPosition, $coordinates);
            $lat = $coordinates[1];
            $lng = $coordinates[2];
        }
        $objPost->txLatitude = $lat;
        $objPost->txLongitude = $lng;
        $objPost->cdUsuario = (int) $objPost->cdUsuario;
        $objPost->cdPico = (int) $objPost->cdPico;
        $objPost->cdPedido = (int) $objPost->cdPedido;
        $objPost->isAtivo = (int) $objPost->isAtivo;

        $pico->updatePico($objPost);
        $pico->getCommit();
        echo json_encode([
            'success' => true,
            'data' => $objPost,
            'environment' => Config::getEnvironment(),
            'message' => 'SHOW! Agora a galera vai curtir.'
        ]);
    } catch (\Exception $ex) {
        $pico->getRollback();
        echo json_encode([
            'success' => false,
            'environment' => Config::getEnvironment(),
            'message' => $ex->getMessage()
        ]);
    }
    
});

