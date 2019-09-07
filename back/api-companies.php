<?php

/**
 * /pages/api-companies.php
 * 
 * 
 */
use \Essencials\Model\Empresa;

/**
 * Lista as empresas que o usuário pode visualizar.
 * @link https://luzicity.com.br/app-sponsored/companies/list/cd-usuario/14
 */
$app->get('/companies/list/cd-usuario/{cdUsuario}', function($request, $response, $params) use ($app) {
    try {
    	$cdUsuario = 0;
    	if( isset($params['cdUsuario']) ) {
        	$cdUsuario = (int) $params['cdUsuario'];
    	} else {
    	    throw new Exception ("Usuario Obrigatório!");
    	}
        $empresas = Empresa::listPerfilByUsuario($cdUsuario);
        $arrEmpresas = array_map(function($arr) use ($cdUsuario) {
            $vlMinimo = ($arr["vl_minimo"]) ? number_format($arr["vl_minimo"], 2, ',', '.') : 0;
            return [
                'idEmpresa'     => (int) $arr["id_empresa"],
                'isDiretor'     => $arr["is_diretor"],
                'noFantasia'    => $arr["no_fantasia"],
                'nuCnpjCpf'     => $arr["nu_cnpj_cpf"],
                'nuPrazoMaximo' => $arr["nu_prazo_maximo"],
                'vlMinimo'      => $vlMinimo,
                'dsEmailXml'    => $arr["ds_email_xml"],
                'idPerfil'      => (int) $arr["id_perfil"],
                'noPerfil'      => $arr["no_perfil"]
            ];
            return $arr;
        }, $empresas);
        echo json_encode($arrEmpresas);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});


/**
 * Lista as empresas que o usuário pode visualizar.
 * @link https://luzicity.com.br/app-sponsored/companies/combo-perfis/cd-empresa/1
 */
$app->get('/companies/combo-perfis/cd-empresa/{$cdEmpresa}', function($request, $response, $params) use ($app) {
    try {
        
        var_dump("Empresa Obrigatório");

    	$cdEmpresa = 0;
    	if( isset($params['cdEmpresa']) ) {
        	$cdEmpresa = (int) $params['cdEmpresa'];
    	} else {
    	    throw new Exception ("Empresa Obrigatório!");
    	}
        $empresas = Empresa::listPerfilByEmpresa($cdEmpresa);
        $arrEmpresas = array_map(function($arr) use ($cdEmpresa) {
            return [
                'idUsuario' => (int) $arr["id_usuario"],
                'noNome'    => $arr["no_nome"],
                'nuCpf'     => $arr["nu_cpf"],
                'idEmpresa' => (int) $arr["id_empresa"],
                'idPerfil'  => $arr["id_perfil"],
                'noPerfil'  => $arr["no_perfil"]
            ];
            return $arr;
        }, $empresas);
        echo json_encode($arrEmpresas);
    } catch (Exception $ex) {
        echo json_encode("Exception: " . $ex->getMessage());
    }
});


/*


 * @author carloss
 * https://www.luzicity.com.br/public/i-pedidos/empresa/list.php?cdUsuario=14	


try {

	$cdUsuario = 0;
	if( $_GET['cdUsuario'] ) {
    	$cdUsuario = (int) $_GET['cdUsuario'];
	} else {
	    throw new Exception ("Usuario Obrigatorio!");
	}

	require '../config.php';
	if( !$conexao ) {
		echo "Não foi possivel conectar com Banco de Dados!";
	}

    $sql = " ";

	$query = $conexao->prepare($sql);
	$query->execute();
	$out = "[";
	while( $result = $query->fetch() ) {

	    $vlMinimo = ($result["vl_minimo"]) ? number_format($result["vl_minimo"], 2, ',', '.') : 0;


		if ($out != "[") {
			$out .= ",";
		}
		$out .= '{"idEmpresa":"'    . $result["id_empresa"]      . '",';
		$out .= '"isDiretor":"'     . $result["is_diretor"]      . '",';
		$out .= '"noFantasia":"'    . $result["no_fantasia"]     . '",';
		$out .= '"nuCnpjCpf":"'     . $result["nu_cnpj_cpf"]     . '",';
		$out .= '"nuPrazoMaximo":"' . $result["nu_prazo_maximo"] . '",';
		$out .= '"vlMinimo":"'      . $vlMinimo                  . '",';
		$out .= '"dsEmailXml":"'    . $result["ds_email_xml"]    . '",';
		$out .= '"idPerfil":"'      . $result["id_perfil"]       . '",';
		$out .= '"noPerfil":"'      . $result["no_perfil"]       . '"}';
	}
	$out .= "]";
	echo  $out;

} catch (Exception $e) {
	echo "Error: ". $e->getMessage();
}

$bad_utf8 = mb_convert_encoding($result["ds_email_xml"], 'UTF-8', mb_detect_encoding($result["ds_email_xml"]));
$bad_utf8 = htmlentities(htmlspecialchars($bad_utf8, ENT_NOQUOTES, 'UTF-8'));
var_dump(htmlspecialchars($bad_utf8, ENT_NOQUOTES, 'UTF-8'));  // string(23) "An invalid UTF-8 string" 
*/