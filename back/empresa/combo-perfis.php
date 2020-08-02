<?php
/**
 * @author carloss
 * https://www.luzicity.com.br/public/i-pedidos/empresa/list-vendedor.php?cdEmpresa=1
 */
date_default_timezone_set('America/Sao_Paulo');
header("Content-Type: application/json; charset=UTF-8");

try {

	require '../config.php';
	if( !$conexao ) {
		echo "Não foi possivel conectar com Banco de Dados!";
	}

	$cdEmpresa = 0;
	if( $_GET['cdEmpresa'] ) {
    	$cdEmpresa = (int) $_GET['cdEmpresa'];
	}


    $sql = "        SELECT DISTINCT usu.id as id_usuario 
                                  , usu.no_nome 
                                  , usu.nu_cpf 
                                  , perempusu.id_empresa 
                                  , perempusu.id_perfil 
                                  , per.no_perfil
                               FROM usuario usu 
                         INNER JOIN perfil_empresa_usuario perempusu ON perempusu.id_usuario = usu.id 
                         INNER JOIN perfil per ON per.id = perempusu.id_perfil
                              WHERE usu.st_ativo = 1 
                                AND perempusu.id_perfil IN ( 1, 3 )
                                AND perempusu.id_empresa = {$cdEmpresa} ";


	$query = $conexao->prepare( $sql );

	$query->execute();
	$out = "[";
	while( $result = $query->fetch() ) {
		if ($out != "[") {
			$out .= ",";
		}
		$out .= '{"cdUsuario":"' . $result["id_usuario"] . '",';
		$out .=  '"noNome":"'    . $result["no_nome"]    . '",';
		$out .=  '"nuCpf":"'     . $result["nu_cpf"]     . '",';
		$out .=  '"cdEmpresa":"' . $result["id_empresa"] . '",';
		$out .=  '"cdPerfil":"'  . $result["id_perfil"]  . '",';
		$out .=  '"noPerfil":"'  . $result["no_perfil"]  . '"}';
	}
	$out .= "]";
	echo  $out;

} catch (Exception $e) {
	echo "Erro: ". $e->getMessage();
}