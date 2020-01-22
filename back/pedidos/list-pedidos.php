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

	

//https://luzicity.com.br/app-sponsored/pedidos/list-pedidos.php?cdUsuario=14                                        
                                      
$sql = "
    

SELECT 
pedidos.id as id_pedido, 
pedidos.id_pedido_forma_compra, 
pfc.no_forma_compra,
pedidos.id_usuario_solicitante, 
case when pedidos.vl_total_compra > 0 
		then pedidos.vl_total_compra 
     else 
		(
			select sum(produto.vl_produto) 
			from produto 
			inner join pedido_produtos as pepr on produto.id = pepr.id_produto 
			where pepr.id_pedido = pedidos.id
		) end vl_sum_produto,

case when pedidos.vl_total_frete > 0 
		then pedidos.vl_total_frete 
     else 
		(
			select sum(produto.vl_frete) 
			from produto 
			inner join pedido_produtos as pepr on produto.id = pepr.id_produto 
			where pepr.id_pedido = pedidos.id
		) end vl_sum_frete, 

pedidos.nu_cep, 
pedidos.is_ativo, 
pedidos.dt_datetime, 
pedidos.id_usuario_recebido, 
pedidos.dt_recebido, 
pedidos.tx_justificativa 
FROM pedidos 
inner join pedido_forma_compra as pfc on pfc.id = pedidos.id_pedido_forma_compra
where 1=1
and pedidos.id_usuario_solicitante = $cdUsuario
   AND pedidos.is_ativo = 1 
ORDER BY pedidos.dt_datetime DESC 
";

$query = $conexao->prepare( $sql);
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