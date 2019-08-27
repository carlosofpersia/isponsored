<?php

try {

	require '../config.php';
	if( !$conexao ) {
		echo "Não foi possivel conectar com Banco de Dados!";
	}
	
	$cdEmpresa = 0;
	if( $_GET['cdEmpresa'] ) {
    	$cdEmpresa = (int) $_GET['cdEmpresa'];
	    var_dump( $cdEmpresa );
	}

	$query = $conexao->prepare( " SELECT usu.id as id_usuario, 
	                                     usu.no_nome, 
	                                     usu.nu_cpf, 
	                                     pil.id as id_perfil, 
	                                     pil.no_perfil 
	                                FROM usuario usu
	                          INNER JOIN perfil_empresa_usuario peu ON usu.id = peu.id_usuario
	                          INNER JOIN perfil pil                 ON peu.id_perfil = pil.id
	                               WHERE pil.id_empreendimento = 2
	                                 AND pil.id = 2
	                                 AND peu.id_empresa <> {$cdEmpresa}
	                                 AND usu.st_ativo = true

                                " );
	$query->execute();
	$out = "[";
	while( $result = $query->fetch() ) {
		if ($out != "[") {
			$out .= ",";
		}
		$out .= '{"idUsuario"           : "' . $result["id_usuario"]      . '",';
		$out .= '"noUsuario"     : "' . $result["no_nome"]        . '",';
		$out .= '"nuCpf"          : "' . $result["nu_cpf"]       . '",';
		$out .= '"idPerfil"         : "' . $result["id_perfil"]       . '",';
		$out .= '"noPerfil"      : "' . $result["no_perfil"]        . '"}';
	}
	$out .= "]";
	echo $out;

} catch (Exception $e) {
	echo "Erro: ". $e->getMessage();
}