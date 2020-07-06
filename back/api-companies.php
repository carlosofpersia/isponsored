<?php

/**
 * /pages/api-companies.php
 * 
 * 
 */
use \Essencials\Model\Empresa;

/**
 * Lista as empresas que o usuário pode visualizar.
 * @link https://luzicity.com.br/app-sponsored/companies/list
 */
$app->get('/companies/list'
        , function($req, $res, $args) use ($app) {
    try {

        $arr = [];
        echo json_encode($arr);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});
