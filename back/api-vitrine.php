<?php

/**
 * 
 * /pages/api-vitrine.php
 * 
 * 
 */
use \Essencials\Model\Empresa;

/**
 * Lista as empresas que o usuário pode visualizar.
    * @link https://luzicity.com.br/app-sponsored/vitrine/combo-empresas
 */
$app->get('/vitrine/combo-empresas', function($request, $response, $params) use ($app) {
    try {
        $empresas = Empresa::comboAll();
        $arrEmpresas = array_map(function($arr) use ($cdEmpresa) {
            return [
                'idEmpresa' => (int) $arr["id_empresa"],
                'noRazaoSocial' => $arr["no_razao_social"],
                'noFantasia' => $arr["no_fantasia"],
                'nuCnpjCpf' => $arr["nu_cnpj_cpf"]
            ];
            return $arr;
        }, $empresas);

        echo json_encode($arrEmpresas);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});
