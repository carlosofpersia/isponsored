<?php

    /**
     * 
     * https://www.luzicity.com.br/public/i-pedidos/usuario/login.php?email=carloseduardophp@gmail.com&password=skater
     * 
     */

    if(isset($_GET["email"]) || isset($_GET["email"]) ){
        if(!empty($_GET["password"]) || !empty($_GET["password"])  ){
    
	require '../config.php';
	if( !$conexao ) {
		echo "Não foi possivel conectar com Banco de Dados!";
	}

    $email    = stripslashes( $_GET["email"] );
    $password = stripslashes( $_GET["password"] );
    $password = md5( $password );

	$sql = $conexao->prepare(" SELECT log.id as id_login, 
                                      log.tx_email, 
                                      usu.id as id_usuario, 
                                      usu.no_nome, 
                                      usu.nu_cpf, 
                                      usu.tx_sobremim,
                                      usu.is_ativo, 
                                      usuLog.is_main as is_login_main
                                 FROM acesso_emails log 
                           INNER JOIN usuario_logins usuLog ON usuLog.id_login = log.id 
                           INNER JOIN usuario usu           ON usuLog.id_usuario = usu.id 
                                WHERE log.tx_login    = '{$email}' 
                                  AND log.tx_password = '{$password}'
                                  AND usuLog.is_main     = true "); 

	$sql->execute();
    
    $outp = "";
    if( $rs = $sql->fetch() ) {
        
        $isAtivo = ($rs["is_ativo"]==1)?true:false;
        $isLoginMain = ($rs["is_login_main"]==1)?true:false;
        if ($outp != "") {
            $outp .= ",";
        }
        $outp .= '{"idLogin":         "' . $rs["id_login"]    . '",';
        $outp .= '"isLoginMain":      "' . $isLoginMain       . '",';
        $outp .= '"idUsuario":        "' . $rs["id_usuario"]  . '",';
        $outp .= '"noNome":           "' . $rs["no_nome"]     . '",';
        $outp .= '"nuCpf":            "' . $rs["nu_cpf"]      . '",';
        $outp .= '"txSobremim":       "' . $rs["tx_sobremim"] . '",';
        $outp .= '"isAtivo":          "' . $isAtivo           . '",';
        $outp .= '"txEmail":          "' . $rs["tx_email"]    . '"}';

        $outp ='{"result": {"success": true, "message": "Logado com sucesso!"}, "dados": '.$outp.'}';
    } else {
        $outp ='{"result": {"success": false, "message": "Usuario ou Senha invalidos!"}, "dados": {'.$outp.'}}';
    }

    echo utf8_encode($outp); 
    //echo $outp; 
    }
}
