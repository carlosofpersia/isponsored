<?php
/**
 * @file /public_html/public/i-pedidos/pedido/save.php
 * @author carloss
 * 
 * curl -H "Content-Type: application/json" -X POST -d '{"cdUsuario":17, "cdEmpresa":1, "cdPerfil":1}' https://www.luzicity.com.br/public/i-pedidos/empresa/vendedor/associar-usuario.php?cdUsuario=14
 * 
 *  * curl -H "Content-Type: application/json" -X DELETE -d '{"cdUsuario":17, "cdEmpresa":1}' https://www.luzicity.com.br/public/i-pedidos/empresa/vendedor/associar-usuario.php?cdUsuario=14
 */
date_default_timezone_set('America/Sao_Paulo');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: PUT, GET, POST, OPTIONS, DELETE");
header("Content-Type: application/json; charset=UTF-8");

try {

    $cdUsuario = 0;
    if( $_GET['cdUsuario'] ) {
        $cdUsuario = (int) $_GET['cdUsuario'];
    } else {
        throw new Exception ("Usuário Obrigatório!");
    }
    require '../../config.php';
    $method = $_SERVER['REQUEST_METHOD'];
    if ('POST' === $method) {

        $_POST = file_get_contents( 'php://input' );
        $data = json_decode( $_POST );

        //file_put_contents('./arquivo.log', json_encode($data));
        $cdVendedor = (int) $data->cdUsuario;
        $cdEmpresa = (int) $data->cdEmpresa;
        $cdPerfil = (int) $data->cdPerfil;
        //$dtAtual = date("Y-m-d H:i:s");

        if( $conexao ) {

//associar vendedor
            $sql = " INSERT INTO `perfil_empresa_usuario` 
                        ( id_usuario, id_empresa, id_perfil ) 
                        VALUES 
                        ( {$cdVendedor}, {$cdEmpresa}, {$cdPerfil} )
           ";
            $stmt  = $conexao->prepare( $sql );
            $rs = $stmt ->execute([]);
            if( $rs == true ) {
                    echo json_encode(['message'=>"Usuário associado com sucesso!",
                                      'success'=>$rs
                                     ]);
            } else {

$err = $stmt->errorInfo();

                    echo json_encode(['message'=>"Problemas ao associar usuário! " . $err[2],
                                      'success'=>$rs
                                     ]);
            }
    
        } else {
            throw new Exception("Não foi possivel receber os dados! Tente novamente.");
        }
    } else if ('DELETE' === $method) {

        $_DELETE = file_get_contents( 'php://input' );
        $data = json_decode( $_DELETE );
        
        //file_put_contents('./arquivo.log', json_encode($data));
        $cdVendedor = (int) $data->cdUsuario;
        $cdEmpresa = (int) $data->cdEmpresa;
        $cdPerfil = (int) $data->cdPerfil;
        //$dtAtual = date("Y-m-d H:i:s");
        
        if( $conexao ) {

//desassociar vendedor
    $sql = " DELETE FROM `perfil_empresa_usuario` 
                    WHERE id_usuario = {$cdVendedor} 
                      AND id_empresa = {$cdEmpresa} 
                      AND id_perfil = {$cdPerfil}
           ";

            $statementP = $conexao->prepare( $sql );
            $rs = $statementP->execute([]);

            if( $rs == true ) {
                    echo json_encode(['message'=>"Usuário desassociado com sucesso!",
                                      'success'=>$rs
                                     ]);
            } else {
                $err = $stmt->errorInfo();
                echo json_encode(['message'=>"Problemas ao deassociar usuário!".$err[2],'success'=>$rs]);
            }
        } else {
            throw new Exception("Não foi possivel receber os dados! Tente novamente.");
        }
    } else {
        throw new Exception("Problemas tecnicos, Informações não enviadas.");
    }
} catch (Exception $e) {
	echo json_encode(["message"=>$e->getMessage(), "success"=>false]);
}

exit();