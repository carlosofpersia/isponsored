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

	$sql = $conexao->prepare(" SELECT ( SELECT count(*) FROM `pedidos` WHERE dt_recebido is not null ) as qtd_geral_pedidos_recebidos , ( SELECT count(*) FROM `pedidos` WHERE dt_recebido is null ) as qtd_geral_pedidos_aberto , ( SELECT count(*) FROM `pedidos` WHERE id_perfil_usuario_vendedor = {$cdUsuario} and dt_recebido is not null ) as qtd_pedidos_recebidos , ( SELECT count(*) FROM `pedidos` WHERE id_perfil_usuario_vendedor = {$cdUsuario} and dt_recebido is null ) as qtd_pedidos_aberto
 "); 

	$sql->execute();

    $outp = "";
    if( $rs = $sql->fetch() ) {
        
        $isAtivo = ($rs["st_ativo"]==1)?true:false;
        $isLoginMain = ($rs["is_login_main"]==1)?true:false;
        if ($outp != "") {
            $outp .= ",";
        }
        $outp .= '{"idLogin":         "' . $rs["id_login"]    . '",';
        $outp .= '"isLoginMain":      "' . $isLoginMain       . '",';
        $outp .= '"idUsuario":        "' . $rs["id_usuario"]  . '",';
        $outp .= '"noNome":           "' . $rs["no_nome"]     . '",';
        $outp .= '"nuCpf":            "' . $rs["nu_cpf"]      . '",';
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
