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
$ curl -H "Content-Type: application/json" -X PUT -d '{"idPedido":"21", "isRecebido":true}' https://www.luzicity.com.br/public/i-pedidos/pedido/recebido.php?cdUsuario=18
*/

try {
    $cdUsuario = 0;
    if( $_GET['cdUsuario'] ) {
        $cdUsuario = (int) $_GET['cdUsuario'];
    } else {
        throw new Exception ("Usuário Obrigatório!");
    }
    $method = $_SERVER['REQUEST_METHOD'];
    if ('PUT' === $method) {

        $_PUT = file_get_contents( 'php://input' );
        $data = json_decode( $_PUT );
        
        //file_put_contents('./arquivo.log', json_encode($data));
        $idPedido = (int) $data->idPedido;
        $isRecebido = (bool) $data->isRecebido;

        $dtAtual = date("Y-m-d H:i:s");
        if($isRecebido == false) {
            $dtAtual = null;
        }
        
        //$txJustificativa = $data->txJustificativa;
        
        require '../config.php';

        if( $conexao ) {

            //receber pedido
    
                    $sqlPedido = " UPDATE `pedidos` SET id_usuario_recebido={$cdUsuario},
                                                dt_recebido='{$dtAtual}'
                                          WHERE id = {$idPedido} ";
    
    
        if($isRecebido == false) {

      $sqlPedido = " UPDATE `pedidos` SET id_usuario_recebido={$cdUsuario},
                                                dt_recebido = NULL 
                                          WHERE id = {$idPedido} ";
    
            
        } 
          

                                          

            $statementP = $conexao->prepare( $sqlPedido );
            $rsPedido = $statementP->execute([]);

            if( $rsPedido ) {
if( $isRecebido ) {
                    $idPedido = str_pad($data->idPedido, 6, 0, STR_PAD_LEFT);
                    echo json_encode(['message'=>"Pedido [{$idPedido}] recebido com sucesso!",
                                      'success'=>'true'
                                     ]);
} else {
                    $idPedido = str_pad($data->idPedido, 6, 0, STR_PAD_LEFT);
                    echo json_encode(['message'=>"Pedido [{$idPedido}] desistiu de ser recebido!",
                                      'success'=>'true'
                                     ]);
}
                
            }
    
            
        } else {
            throw new Exception("Problema ao conectar com o Banco de Dados! Tente novamente.");
        }
    } else {
        throw new Exception("Problemas tecnicos, Informações não enviadas.");
    }
} catch (Exception $e) {
	echo json_encode(["message"=>$e->getMessage(), "success"=>false]);
}
