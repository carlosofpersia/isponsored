<?php

/**
 * @author carloss
 * @file /public_html/public/i-pedidos/pedido/combo-clientes.php
 * @date 04/07/2019
 * https://www.luzicity.com.br/public/i-pedidos/pedido/combo-clientes.php?cdEmpresa=1
 */ 

try {

	$cdEmpresa = 0;
	if( $_GET['cdEmpresa'] ) {
    	$cdEmpresa = (int) $_GET['cdEmpresa'];
	} else {
	    throw new Exception("Empresa Obrigatoria!");
	}

	require '../config.php';
	if( !$conexao ) {
		throw new Exception("Não foi possivel conectar com Banco de Dados!");
	}

    $sqlC = " SELECT usu.id as id_usuario, 
                     usu.no_nome, 
                     usu.nu_cpf, 
                     pil.id as id_perfil, 
                     pil.no_perfil 
                FROM usuario usu
          INNER JOIN perfil_empresa_usuario peu ON usu.id = peu.id_usuario
          INNER JOIN perfil pil                 ON peu.id_perfil = pil.id
               WHERE pil.id_empreendimento = 2 
                 AND pil.id = 2 
                 AND peu.id_empresa = {$cdEmpresa} 
                 AND usu.st_ativo = true";

	$queryC = $conexao->prepare( $sqlC );
	$queryC->execute();

	$i = 0;
	$outC = '';
	while( $resultC = $queryC->fetch() ) {
		if ($i > 0) {
			$outC .= ",";
		}
		$outC .= '{"idUsuario" : "' . $resultC["id_usuario"] . '",';
		$outC .= '"noUsuario"  : "' . $resultC["no_nome"]    . '",';
		$outC .= '"nuCpf"      : "' . $resultC["nu_cpf"]     . '",';
		$outC .= '"idPerfil"   : "' . $resultC["id_perfil"]  . '",';
		$outC .= '"noPerfil"   : "' . $resultC["no_perfil"]  . '"}';
		$i++;
	}

/***********************************************/

    $sqlPO = " SELECT partOp.id as id_particularidade_opcao 
                    , partOp.no_opcao 
                 FROM `particularidade` part
           INNER JOIN particularidade_opcoes partOp ON partOp.id_particularidade = part.id
                WHERE part.id_empreendimento = 2";

	$queryPO = $conexao->prepare( $sqlPO );
	$queryPO->execute();

	$i = 0;
	$outPO = '';
	while( $resultPO = $queryPO->fetch() ) {
		if ($i > 0) {
			$outPO .= ",";
		}
		$outPO .= '{"idParcela" : "' . $resultPO["id_particularidade_opcao"] . '",';
		$outPO .= '"noOpcao"   : "' . $resultPO["no_opcao"]  . '"}';
		$i++;
	}

    $out = '{"clientes":['. $outC .'], "parcelas":['. $outPO .']}';
	echo ($out);

} catch (Exception $e) {
	echo "Error: ". $e->getMessage();
}