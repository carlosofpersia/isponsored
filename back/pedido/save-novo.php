<?php
/**
 * @file /public_html/public/i-pedidos/pedido/save.php
 * @author carloss
 */
date_default_timezone_set('America/Sao_Paulo');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: PUT, GET, POST, OPTIONS, DELETE");
header("Content-Type: application/json; charset=UTF-8");

/*
curl -H "Content-Type: application/json" -X POST -d '{"empresa":{"idEmpresa":"1", "idParcela":"1","vlMinimo":"2000", "nuPrazoMaximo":5, "dsEmailXml": "<xml/>"},"cliente":{"idUsuario":"18"},"categoria":{"idCategoria":null},"produtos":[{"id":"12806","quantidade":4000},{"id":"12807","quantidade":78},{"id":"12808","quantidade":237}]}' https://www.luzicity.com.br/public/i-pedidos/pedido/save-novo.php?cdUsuario=14*/

try {
    $cdUsuarioVendedor = 0;
    if( $_GET['cdUsuario'] ) {
        $cdUsuarioVendedor = (int) $_GET['cdUsuario'];
    } else {
        throw new Exception ("Vendedor Obrigatório!");
    }
    $method = $_SERVER['REQUEST_METHOD'];
    if ('POST' === $method) {
        $_PUT = file_get_contents( 'php://input' );
        $data = json_decode( $_PUT );
        $empresa = $data->empresa;
        $idEmpresa = (int) $empresa->idEmpresa;
        $nuPrazoMaximo = (int) $empresa->nuPrazoMaximo;
        $dsEmailXml = stripslashes( $empresa->dsEmailXml );
        $cliente = $data->cliente;
        $idUsuarioCliente = $cliente->idUsuario;
        $parcela = $data->parcela;
        $idParticularidadeOpcoes = (int) $parcela->idParcela;
        $dtAtual = date("Y-m-d H:i:s");
        $produtos = $data->produtos;
        
        
                //file_put_contents('./arquivo.log', json_encode($data));

        
        require '../config.php';
	    $out = "[";
        if( $conexao ) {
            //salvar pedido
            $sqlPedido = "INSERT INTO `pedidos` ( id_empresa,
                                                id_particularidade_opcoes,
                                                id_perfil_usuario_vendedor, 
                                                id_perfil_usuario_cliente, 
                                                nu_prazo, 
                                                ds_email_xml
                                   ) VALUES ( {$idEmpresa},
                                              {$idParticularidadeOpcoes},
                                              {$cdUsuarioVendedor}, 
                                              {$idUsuarioCliente},
                                              {$nuPrazoMaximo},
                                              '{$dsEmailXml}'
                                            ) ";
            $statementP = $conexao->prepare( $sqlPedido );
            $rs = $statementP->execute([]);
            $lastIdP = $conexao->lastInsertId();
            //salvar pedido_produtos
            foreach( $produtos as $indice => $key ) {
                $idProduto  = (int) $key->idProduto;
                $quantidade = (int) $key->nuQuantidade;
                
                if( $idProduto > 0 && $quantidade > 0) {
                    $sqlPedidoProduto = "INSERT INTO `pedido_produtos` ( id_pedido, 
                                                                        id_produto,
                                                                        nu_quantidade,
                                                                        dt_datetime
                                                                      ) VALUES ( {$lastIdP},
                                                                                 {$idProduto},
                                                                                 {$quantidade},
                                                                                 '{$dtAtual}'
                                                                     )";
                    $stmtPP = $conexao->prepare( $sqlPedidoProduto );
                    $rs = $stmtPP->execute([]);
                    $lastIdPP = $conexao->lastInsertId();
                }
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
	                                    CASE WHEN pedido.id_usuario_recebido IS NOT NULL 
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
	                                AND pedido.id_perfil_usuario_vendedor = {$cdUsuarioVendedor} 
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
		$out .= '{ "idPedido"       : "' . $result["id_pedido"]             . '",';
		$out .= '  "idEmpresa"      : "' . $result["id_empresa"]           . '",';
		$out .= '  "noFantasia"     : "' . $result["no_fantasia"]           . '",';
		$out .= '  "idParcela"      : "' . $result["id_particularidade_opcoes"]           . '",';
		$out .= '  "noOpcao"        : "' . $result["no_opcao"]           . '",';
		$out .= '  "nuPrazo"          : "' . $result["nu_prazo"]              . '",';
		$out .= '  "noVendedor"      : "' . $result["no_vendedor"]           . '",';
		$out .= '  "noCliente"       : "' . $result["no_cliente"]            . '",';
		$out .= '  "vlTotalPedido"  : "' . $vlTotalPedido       . '",';
		$out .= '  "dtDatetime"      : "' . date("d/m/Y H:i:s", $dtPedido)   . '",';
		$out .= '  "isRecebido"      : "' . $result["is_recebido"]           . '",';
		$out .= '  "noRecebido"      : "' . $result["no_recebido"]           . '",';
		$out .= '  "dtRecebido"      : "' . $dtRecebido                      . '",';
		$out .= '  "nuDiasAtraso"   : "' . $nuDiasAtraso                    . '",';
		$out .= '  "txJustificativa" : "' . $result["tx_justificativa"]      . '"}';
	}
	$out .= "]";

	//echo utf8_encode($out);

        } else {
            throw new Exception("Problema ao conectar com o Banco de Dados! Tente novamente.");
        }
        echo json_encode( ["message"=>"Pedido salvo com sucesso!", "success"=>true, "idPedido"=>$lastIdP, "list"=>json_decode($out)] );
    } else {
        throw new Exception("Informações não enviadas.");

    }

} catch (Exception $e) {
	echo json_encode(["message"=>$e->getMessage(), "success"=>false]);
}

/*
$statementP->bindParam(':idEmpresa'        , $idEmpresa        , PDO::PARAM_INT);
$statementP->bindParam(':cdUsuarioVendedor', $cdUsuarioVendedor, PDO::PARAM_INT);
$statementP->bindParam(':cdUsuarioCliente' , $idUsuario        , PDO::PARAM_INT);
$statementP->bindParam(':nuPrazoMaximo'    , $nuPrazoMaximo    , PDO::PARAM_INT);
$statementP->bindParam(':dsEmailXml'       , $dsEmailXml       , PDO::PARAM_STR);
*/