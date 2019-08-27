<?php
/**
 * @file /public_html/public/i-pedidos/usuario/save-novo.php
 * @author carloss
 * ALTER TABLE exampletable RENAME TO new_table_name;
 * 
curl -H "Content-Type: application/json" -X POST -d '{"nome":"Sr. Donizildo", "telefone":"(61)99671-1594", "cpf":"97714267100","email":"carloseduardophp@gmail.com", "senha": "senha", "reSenha":"senha"}' https://www.luzicity.com.br/public/i-pedidos/usuario/save-novo.php

 * Nome
 * CPF
 * Telefone
 * E-mail
 * Senha

INSERT INTO `usuario_logins`(`id`, `id_usuario`, `id_auth_strategy_tipo`, `tx_email`, `tx_strategy_hash`, `tx_strategy_nome`, `tx_strategy_img`, `tx_login`, `tx_password`, `dt_datetime`) VALUES ([value-1],[value-2],[value-3],[value-4],[value-5],[value-6],[value-7],[value-8],[value-9],[value-10])

INSERT INTO `usuario`(`no_nome`, `nu_cpf`, , `tx_descricao`, `is_newsletter`, `st_ativo`, `dt_datetime`) VALUES ([value-1],[value-2],[value-3],[value-4],[value-5],[value-6],[value-7],[value-8],[value-9])

INSERT INTO `telefone`(`id`, `id_usuario`, `tx_ddd`, `tx_telefone`, `nu_ramal`, `dt_datetime`) VALUES ([value-1],[value-2],[value-3],[value-4],[value-5],[value-6])

usuario telefone
INSERT INTO `usuario_telefone`(`id_usuario`, `id_telefone`, `is_main`, `dt_datetime`) VALUES ([value-1],[value-2],[value-3],[value-4])
 * 
 * 

 */
date_default_timezone_set('America/Sao_Paulo');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: PUT, GET, POST, OPTIONS, DELETE");
header("Content-Type: application/json; charset=UTF-8");

try {

    $method = $_SERVER['REQUEST_METHOD'];
    if ('POST' === $method) {
        $_POST = file_get_contents( 'php://input' );
        $data = json_decode( $_POST );

        $nome      = stripslashes( $data->nome );
        $cpf       = stripslashes( $data->cpf );
        $telefone  = stripslashes( $data->telefone );
        $email     = stripslashes( $data->email );
        $senhaMd5  = stripslashes( $data->senha );
        $reSenhaMd5   = stripslashes( $data->resenha );
        //$oauth     = stripslashes( $data->oauth );
        $oauth = 1;
        //$dtAtual   = date("Y-m-d H:i:s");
        
        $telefone = preg_replace ("/[^0-9]/", '', $telefone);
        $cpf = preg_replace ("/[^0-9]/", '', $cpf);

        if( !!$cpf && !!$email && !!$telefone && !!$nome ) {
            //echo "[{'a':'b'}]";
        } else {
            throw new Exception("Faltam dados!");
        }

        if( strlen($telefone) < 10 || strlen($telefone) > 11 ) {
            throw new Exception("DDD + Telefone Obrigatórios!");
        }

        if( $senhaMd5 != $reSenhaMd5 ) {
            throw new Exception("Senha não confere!");
        } else {
            $senhaMd5 = md5($senhaMd5);
        }
//file_put_contents('./arquivo.log', $senhaMd5);
        require '../config.php';
        if( $conexao ) {
            

/* Novo Login */
/*
INSERT INTO table1 (title,userid) VALUES ('test', 1); 
SET @last_id_in_table1 = LAST_INSERT_ID();
INSERT INTO table2 (parentid,otherid,userid) VALUES (@last_id_in_table1, 4, 1);    

*/
try {

    $conexao->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $conexao->beginTransaction();

//email-login
try {
    $sqlLogin = " INSERT INTO `acesso_emails` (   id
                                                , id_auth_strategy_tipo 
                                                , tx_email 
                                                , tx_login 
                                                , tx_password 
                                     ) VALUES ( 
                                                  null
                                                , $oauth 
                                                , '{$email}' 
                                                , '{$email}' 
                                                , '{$senhaMd5}'
                                            ) ";
    $stmt  = $conexao->prepare( $sqlLogin );
    $resultLogin = $stmt->execute([]);
    $idLogin = $conexao->lastInsertId();
} catch(Excetpion $e) {
    throw new Exception($e);
}

//usuario
try {
    $sqlUsuario = " INSERT INTO `usuario` (     id
                                              , no_nome
                                              , nu_cpf
                                              , st_ativo
                                 ) VALUES (
                                                null
                                             , '{$nome}'
                                             , '{$cpf}'
                                             , 1
                                          )";
    $stmtUsuario  = $conexao->prepare( $sqlUsuario );
    $resultUsuario = $stmtUsuario->execute([]);
    $idUsuario = $conexao->lastInsertId();
    
} catch(Excetpion $e) {
    throw new Exception($e);
}

//usuario-logins
try {
    $sqlUsuarioLogin = " INSERT INTO `usuario_logins` (      id_usuario
                                                           , id_login
                                                           , is_main
                                            ) VALUES (      '{$idUsuario}'
                                                          , '{$idLogin}'
                                                          , 1
                                                    )";
    $stmtUsuarioLogin  = $conexao->prepare( $sqlUsuarioLogin );
    $resultUsuarioLogin = $stmtUsuarioLogin->execute([]);

} catch(Excetpion $e) {
    throw new Exception($e);
}

//telefone
try {
    $ddd = substr($telefone, 0, 2);
    $telefone =  substr($telefone, 2, strlen($telefone));
    /*
    INSERT INTO `telefone`(`id`, `id_usuario`, `tx_ddd`, `tx_telefone`, `nu_ramal`, `dt_datetime`) VALUES ([value-1],[value-2],[value-3],[value-4],[value-5],[value-6])
    */
    $sqlTelefone = " INSERT INTO `telefone` (      id
                                                     , id_usuario
                                                     , tx_ddd
                                                     , tx_telefone
                                       ) VALUES (      null
                                                    , '{$idUsuario}'
                                                    , '{$ddd}'
                                                    , '{$telefone}' 
                                                )";

    $stmtTelefone  = $conexao->prepare( $sqlTelefone );
    $resultTelefone = $stmtTelefone->execute([]);
    $idTelefone = $conexao->lastInsertId();

} catch(Excetpion $e) {
    throw new Exception($e);
}

//usuario-telefone
try {
    $ddd = substr($telefone, 0, 2);
    $telefone =  substr($telefone, 2, strlen($telefone));
    /*
INSERT INTO `usuario_telefone`(`id_usuario`, `id_telefone`, `is_main`, `dt_datetime`) VALUES ([value-1],[value-2],[value-3],[value-4])
    */
    $sqlUsuarioTelefone = " INSERT INTO `usuario_telefone` (  id_usuario
                                                     , id_telefone
                                                     , is_main
                                       ) VALUES (     '{$idUsuario}'
                                                    , '{$idTelefone}'
                                                    , 1
                                                )";
    $stmtUsuarioTelefone  = $conexao->prepare( $sqlUsuarioTelefone );
    $resultUsuarioTelefone = $stmtUsuarioTelefone->execute([]);
} catch(Excetpion $e) {
    throw new Exception($e);
}



file_put_contents('./arquivo.log', $idUsuario .' * '. $sqlUsuario . ' - ' . $idTelefone . '' . $ddd . '' . $telefone);

                $conexao->commit();  
                echo json_encode(['message'=>"Usuário criado com sucesso!", 'success'=>$idLogin .'-'. $idUsuario]);
            
} catch(Excetpion $e) {
    $conexao->rollback();  
    $err = $stmtLogin->errorInfo();
    echo json_encode(['message'=>"Problemas ao criar Login! " . $err[2], 'success'=>$rsLogin ]);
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
