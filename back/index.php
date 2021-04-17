<?php

/**
 * @author carloss
 * @file app-sponsored/index.php
 */

date_default_timezone_set('America/Sao_Paulo');
header("Content-Type: application/json; charset=UTF-8");

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: X-Requested-With');
header('Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS');

session_start();
require_once("vendor/autoload.php");

$app = new \Slim\App();

//$app->options("/:name+");
$app->options('/optionsResponseHeaders/:id', function ($id) { 
    //Return response headers 
});

$app->options('debug', true);

require_once("functions.php");
require_once("api-wallet.php");
require_once("api-companies.php");
require_once("api-vitrine.php");
require_once("api-pedidos.php");
require_once("api-produtos.php");
require_once("api-usuario.php");
require_once("api-picos.php");
require_once("api-politica.php");
require_once("api-site.php");
require_once("api-login.php");
require_once("api-barcode.php");
//require_once("admin.php");
//require_once("site.php");
//require_once("admin-users.php");
//require_once("admin-categories.php");
//require_once("admin-products.php");
//require_once("admin-orders.php");

$app->run();
