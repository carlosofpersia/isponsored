<?php
/**
 * @author carloss
 * 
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
		echo "";
		throw new Exception ("Não foi possivel conectar com Banco de Dados!");
	}

	$sql = "   SELECT emp.id as id_empresa
                    , CASE WHEN (emp.id_usuario = {$cdUsuario}) THEN true else false END is_diretor
    	            , emp.no_fantasia
                    , emp.nu_cnpj_cpf
                    , emp.nu_prazo_maximo
                    , emp.vl_minimo
                    , emp.ds_email_xml as tx_descricao
                    , pil.id as id_perfil
    	            , pil.no_perfil
                    , empdmt.id as id_empreendimento
                    , empdmt.no_empreendimento
                 FROM empresa emp 
           INNER JOIN  perfil_empresa_usuario peu ON emp.id = peu.id_empresa 
           INNER JOIN perfil pil                  ON pil.id = peu.id_perfil 
           INNER JOIN empreendimento empdmt       ON pil.id_empreendimento = empdmt.id 
                WHERE 1=1
                  AND pil.id_empreendimento = 2 
                  AND (pil.id = 1 or pil.id = 3)
                  AND emp.is_ativo = 1
                  AND peu.id_usuario = {$cdUsuario} ";

	$query = $conexao->prepare( $sql );
	$query->execute();

	$out = "[";
	while( $result = $query->fetch() ) {
	    
	     $vlMinimo = ($result["vl_minimo"]) ? number_format($result["vl_minimo"], 2, ',', '.') : 0;
	    
		if ($out != "[") {
			$out .= ",";
		}
		$out .= '{"cdEmpresa":"' . $result["id_empresa"]           . '",';
		$out .= '"noFantasia":"' . $result["no_fantasia"]          . '",';
		$out .= '"nuCnpjCpf":"' . $result["nu_cnpj_cpf"]          . '",';
		$out .= '"nuPrazoMaximo":"' . $result["nu_prazo_maximo"]      . '",';
		$out .= '"vlMinimo":"' . $result["vl_minimo"]            . '",';
				$out .= '"vlMinimoReais":"' . $vlMinimo           . '",';

		$out .= '"txDescricao":"' . $result["tx_descricao"]. '",';
		$out .= '"idPerfil":"' . $result["id_perfil"]            . '",';
		$out .= '"noPerfil":"' . $result["no_perfil"]            . '"}';
	}
	$out .= "]";
	echo  $out;

} catch (Exception $e) {
	echo "Erro: ". $e->getMessage();
}

/*
$bad_utf8 = mb_convert_encoding($result["tx_descricao"], 'UTF-8'
 * , mb_detect_encoding($result["tx_descricao"]));
$bad_utf8 = htmlentities(htmlspecialchars($bad_utf8, ENT_NOQUOTES, 'UTF-8'));
//var_dump(htmlspecialchars($bad_utf8, ENT_NOQUOTES, 'UTF-8')); 
 *  // string(23) "An invalid UTF-8 string" 
*/