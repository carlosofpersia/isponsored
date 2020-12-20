<?php

try {

	require '../config.php';
	if( !$conexao ) {
		echo "Não foi possivel conectar com Banco de Dados!";
	}
	//https://www.luzicity.com.br/public/i-pedidos/pedido/list-produtos.php?cdEmpresa=1&cdCategoria=1
	$cdEmpresa = 0;
	if( $_GET['cdEmpresa'] ) {
    	$cdEmpresa = (int) $_GET['cdEmpresa'];
	    //var_dump( $cdEmpresa );
	}
	/*
	if( $_GET['cdCategoria'] ) {
    	$idCategoria = $_GET['cdCategoria'];
	    var_dump( $idCategoria );
	}
	echo '<br/>';
	*/
	$idProduto = 0;
	if( $_GET['cdProduto'] ) {
    	$idProduto = (int) $_GET['cdProduto'];
	    //var_dump( $idProduto );
	}

	$cdPedido = 0;
	if( $_GET['cdPedido'] ) {
    	$cdPedido = (int) $_GET['cdPedido'];
	    //var_dump( $cdPedido );
	}


$sql = "

 SELECT  produto.id as id_produto, 
	                                        produto.nu_codigo,
	                                        produto.no_produto,
	                                        produto.nu_ncm,
	                                        produto.nu_codigo_barras,
	                                        produto.tx_resumo,
	                                        produto.ds_produto,
                                                produto.vl_produto,
                                                produto.vl_promocional,
                                                produto.vl_frete,
                                                produto.vl_entrada_minima,
	                                        produto.is_ativo,
	                                        imagem.tx_path, 
	                                        imagem.tx_extensao,
                                            pp.id_pedido,
                                            pp.nu_quantidade,
                                             pp.dt_datetime as dt_pedido
	                                   FROM `produto`
	                        LEFT OUTER JOIN `imagem` ON produto.id_imagem = imagem.id
	                        LEFT OUTER JOIN `pedido_produtos` pp on (produto.id = pp.id_produto and pp.id_pedido = {$cdPedido})
	                                  WHERE produto.id_empresa = {$cdEmpresa}
	                                    
        ";

if( $cdPedido > 0 ) {
    
    	                        $sql .= " and (pp.id_pedido = {$cdPedido}) ";

}



	                               $sql .= " ORDER BY produto.no_produto ASC ";



	$query = $conexao->prepare( $sql );
	$query->execute();
	$out = "[";
	while( $result = $query->fetch() ) {
	    
	    $vlUnidadeProduto = ($result["vl_produto"]) ? number_format($result["vl_produto"], 2, ',', '.') : 0;
	    $vlPromocional = ($result["vl_promocional"]) ? number_format($result["vl_promocional"], 2, ',', '.') : 0;
	    $vlFrete = ($result["vl_frete"]) ? number_format($result["vl_frete"], 2, ',', '.') : 0;

		if ($out != "[") {
			$out .= ",";
		}
		$out .= '{"idProduto"    : "' . $result["id_produto"]       . '",';
		$out .= '"codigo"        : "' . $result["nu_codigo"]        . '",';
		$out .= '"nome"          : "' . $result["no_produto"]       . '",';
		$out .= '"ncm"           : "' . $result["nu_ncm"]           . '",';
		$out .= '"codigo_barras" : "' . $result["nu_codigo_barras"] . '",';
		$out .= '"resumo"        : "' . $result["tx_resumo"]        . '",';
		$out .= '"descricao"     : "' . $result["ds_produto"]       . '",';
		$out .= '"valor"         : "' . $vlUnidadeProduto           . '",';
		$out .= '"vlPromocional" : "' . $vlPromocional              . '",';
		$out .= '"vlFrete"       : "' . $vlFrete                    . '",';
                $out .= '"vlEntradaMinima": "' . $result["vl_entrada_minima"] . '",';
		$out .= '"cdPedido"      : "' . $result["id_pedido"]        . '",';
		$out .= '"nuQuantidade"  : "' . $result["nu_quantidade"]    . '",';
		$out .= '"dtPedido"      : "' . $result["dt_pedido"]        . '",';
		$out .= '"imagem"        : "' . $result["tx_path"]          . '",';
		$out .= '"situacao"      : "' . $result["is_ativo"]         . '"}';
		//$out .= '"foto"        : \'' . $result["foto_prod"]       . '\',';
	}
	$out .= "]";
	//echo utf8_encode($out);
	echo $out;

} catch (Exception $e) {
	echo "Erro: ". $e->getMessage();
}