<?php
/**
 * @author carloss
 * https://www.luzicity.com.br/app-sponsored/empresa/list.php?cdUsuario=14
 */
date_default_timezone_set('America/Sao_Paulo');
header("Content-Type: application/json; charset=UTF-8");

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

    $sql = " SELECT DISTINCT emp.id as id_empresa
                            , CASE WHEN (emp.id_usuario = {$cdUsuario} ) THEN true else false END is_diretor
                            , emp.id_usuario
            	            , emp.no_fantasia
                            , emp.no_razao_social
                            , emp.nu_cnpj_cpf
                            , emp.tx_coordinates_position
                            , emp.nu_prazo_maximo
                            , emp.vl_minimo
                            , emp.tx_inscricao
                            , emp.ds_email_xml
                         FROM empresa emp 
              LEFT OUTER JOIN  perfil_empresa_usuario peu ON emp.id = peu.id_empresa 
                        WHERE emp.is_ativo = 1
                          AND ( emp.id_usuario = {$cdUsuario}
                             OR peu.id_usuario = {$cdUsuario} ) ";

	$query = $conexao->prepare($sql);
	$query->execute();
	$out = "[";
	while( $result = $query->fetch() ) {

	    $vlMinimo = ($result["vl_minimo"]) ? number_format($result["vl_minimo"], 2, ',', '.') : 0;


		if ($out != "[") {
			$out .= ",";
		}
		$out .= '{"cdEmpresa":"'    . $result["id_empresa"]      . '",';
                $out .= '"cdUsuario":"'     . $result["id_usuario"]      . '",';
		$out .= '"isDiretor":"'     . $result["is_diretor"]      . '",';
		$out .= '"noFantasia":"'    . $result["no_fantasia"]     . '",';
                $out .= '"noRazaoSocial":"' . $result["no_razao_social"] . '",';
		$out .= '"nuCnpjCpf":"'     . $result["nu_cnpj_cpf"]     . '",';
                $out .= '"txCoordinatesPosition":"'     . $result["tx_coordinates_position"]     . '",';
		$out .= '"nuPrazoMaximo":"' . $result["nu_prazo_maximo"] . '",';
		$out .= '"vlMinimo":"'      . $vlMinimo                  . '",';
                $out .= '"txInscricao":"'   . $result["tx_inscricao"]    . '",';
		$out .= '"dsEmailXml":"'    . $result["ds_email_xml"]    . '",';
		$out .= '"cdPerfil":"'      . $result["id_perfil"]       . '",';
		$out .= '"noPerfil":"'      . $result["no_perfil"]       . '"}';
	}
	$out .= "]";
	echo  $out;

} catch (Exception $e) {
	echo "Error: ". $e->getMessage();
}

/*
$bad_utf8 = mb_convert_encoding($result["ds_email_xml"], 'UTF-8', mb_detect_encoding($result["ds_email_xml"]));
$bad_utf8 = htmlentities(htmlspecialchars($bad_utf8, ENT_NOQUOTES, 'UTF-8'));
var_dump(htmlspecialchars($bad_utf8, ENT_NOQUOTES, 'UTF-8'));  // string(23) "An invalid UTF-8 string" 
*/