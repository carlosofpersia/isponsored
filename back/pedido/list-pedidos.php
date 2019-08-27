<?php

try {

//https://www.luzicity.com.br/public/i-pedidos/pedido/list-pedidos.php?cdUsuario=14

	$cdUsuario = 0;
	if( $_GET['cdUsuario'] ) {
    	$cdUsuario = (int) $_GET['cdUsuario'];
	    //var_dump( $cdUsuario );
	}

	require '../config.php';
	if( !$conexao ) {
		echo "Não foi possivel conectar com Banco de Dados!";
	}

	$query = $conexao->prepare( "SELECT pedido.id AS id_pedido,
	                                    empresa.id as id_empresa,
	                                    empresa.no_fantasia,
	                                    pedido.nu_prazo,
	                                    pedido.id_particularidade_opcoes,
	                                    parcelas.no_opcao,
	                                    vendedor.no_nome AS no_vendedor,
	                                    cliente.no_nome AS no_cliente,
	                                        (SELECT sum(nu_quantidade * vl_produto) 
	                                           FROM `pedido_produtos` pp
	                                     INNER JOIN produto ON pp.id_produto = produto.id
	                                          WHERE pp.id_pedido = pedido.id) AS vl_total_pedido,
	                                    pedido.dt_datetime,
	                                    CASE WHEN pedido.dt_recebido IS NOT NULL 
	                                         THEN true ELSE false END is_recebido,
	                                    recebido.no_nome AS no_recebido,
	                                    pedido.dt_recebido,
	                                    pedido.tx_justificativa
	                               FROM `pedidos` pedido
	                         INNER JOIN `empresa` AS empresa  ON pedido.id_empresa = empresa.id
	                    LEFT OUTER JOIN `particularidade_opcoes` AS parcelas ON parcelas.id = pedido.id_particularidade_opcoes
	                         INNER JOIN `usuario` AS vendedor ON pedido.id_perfil_usuario_vendedor = vendedor.id
	                         INNER JOIN `usuario` AS cliente  ON pedido.id_perfil_usuario_cliente = cliente.id
	                    LEFT OUTER JOIN `usuario` as recebido on pedido.id_usuario_recebido = recebido.id
	                              WHERE 1=1
	                                AND pedido.id_perfil_usuario_vendedor = {$cdUsuario} 
	                                AND pedido.is_ativo = 1 
	                           ORDER BY pedido.dt_datetime DESC ");

	$query->execute();
    $out = "[";
	while( $result = $query->fetch() ) {
	    $nuDiasAtraso = 0;
	    $dtPedido     = strtotime($result["dt_datetime"]);
	    $dtRecebido   = strtotime($result["dt_recebido"]);
        if( $dtRecebido ) {
                $dt = localtime($dtRecebido, true);
                $unixnewtime = mktime( 
                    $dt['tm_hour'], 
                    $dt['tm_min'], 
                    $dt['tm_sec'], 
                    $dt['tm_mon']+1, 
                    $dt['tm_mday'], 
                    $dt['tm_year']+1900
                ); 
            //1 day = 86400 seconds
            $nuDias = floor(($dtRecebido - $dtPedido)/60/60/24);
            $nuDiasAtraso = $nuDias > $result["nu_prazo"] ? $nuDias - $result["nu_prazo"] : 0;
            $dtRecebido = date("d/m/Y H:i:s", $dtRecebido);
        }
        
         $vlTotalPedido = $result["vl_total_pedido"] > 0 ? number_format($result["vl_total_pedido"], 2, ",", ".") : 0;
        
		if ($out != "[") {
			$out .= ",";
		}
		$out .= '{ "idPedido"        : "' . $result["id_pedido"]                 . '",';
		$out .= '  "idEmpresa"       : "' . $result["id_empresa"]                . '",';
		$out .= '  "idParcela"       : "' . $result["id_particularidade_opcoes"] . '",';
		$out .= '  "noOpcao"         : "' . stripslashes ( $result["no_opcao"] )                 . '",';
		$out .= '  "noFantasia"      : "' . $result["no_fantasia"]               . '",';
		$out .= '  "nuPrazo"         : "' . $result["nu_prazo"]                  . '",';
		$out .= '  "noVendedor"      : "' . $result["no_vendedor"]               . '",';
		$out .= '  "noCliente"       : "' . $result["no_cliente"]                . '",';
		$out .= '  "vlTotalPedido"   : "' . $vlTotalPedido                       . '",';
		$out .= '  "dtDatetime"      : "' . date("d/m/Y H:i:s", $dtPedido)       . '",';
		$out .= '  "isRecebido"      : "' . $result["is_recebido"]               . '",';
		$out .= '  "noRecebido"      : "' . $result["no_recebido"]               . '",';
		$out .= '  "dtRecebido"      : "' . $dtRecebido                          . '",';
		$out .= '  "nuDiasAtraso"    : "' . $nuDiasAtraso                        . '",';
		$out .= '  "txJustificativa" : "' . $result["tx_justificativa"]          . '"}';
	}
	$out .= "]";

    echo utf8_encode($out);

} catch (Exception $e) {
	echo "Erro: ". $e->getMessage();
}