<?php
/**
 * @file /public_html/public/i-pedidos/pedido/delete.php
 * @author carloss
 */
date_default_timezone_set('America/Sao_Paulo');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: PUT, GET, POST, OPTIONS, DELETE");
header("Content-Type: application/json; charset=UTF-8");

/*
curl -H "Content-Type: application/json" -X DELETE https://www.luzicity.com.br/public/i-pedidos/pedido/delete.php?cdPedido=14

*/

try {
    $cdPedido = 0;
    if( $_GET['cdPedido'] ) {
        $cdPedido = (int) $_GET['cdPedido'];
    } else {
        throw new Exception ("Pedido Obrigatorio!");
    }

    $method = $_SERVER['REQUEST_METHOD'];
    if ('DELETE' === $method) {
        require '../config.php';
        if( $conexao ) {

            //excluir pedido_produtos
            $sqlPedidoProduto = " DELETE FROM `pedido_produtos` WHERE id_pedido = {$cdPedido} ";
            $statementPP = $conexao->prepare( $sqlPedidoProduto );
            $rsPedidoProduto = $statementPP->execute([]);
            if( $rsPedidoProduto ) {
                //excluir pedido
                $sqlPedido = " DELETE FROM `pedidos` WHERE id = {$cdPedido} ";
                $statementP = $conexao->prepare( $sqlPedido );
                $rsPedido = $statementP->execute([]);
                if( $rsPedido ) {
                    $cdPedido = str_pad($cdPedido, 6, 0, STR_PAD_LEFT);
                    echo json_encode(['message'=>"Pedido [{$cdPedido}] excluido com sucesso!",
                                      'success'=>'true'
                                     ]);
                } else {
                    throw new Exception("Não foi possivel remover o Pedido! Tente novamente.");
                }
            } else {
                throw new Exception("Não foi possivel remover os Produtos do Pedido! Tente novamente.");
            }
        } else {
            throw new Exception("Não foi possivel iserir os dados! Tente novamente.");
        }
    } else {
        throw new Exception("Informações não enviadas.");

    }
} catch (Exception $e) {
	echo json_encode(["message"=>$e->getMessage(), "success"=>false]);
}

exit();