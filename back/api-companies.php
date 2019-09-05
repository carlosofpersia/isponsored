<?php

/**
 * /pages/api-companies.php
 * 
 */
use \Essencials\Model\Empresa;

$app->get('/companies/list/id-usuario/{idUsuario}', function($request, $response, $params) use ($app) {
    try {
        
        $idUsuario = (int) $params['idUsuario'];
        $empresas = Empresa::listByPerfilUsuario($idUsuario);
        echo json_encode($empresas);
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