<?php

/**
 * @author carloss
 * https://www.luzicity.com.br/app-sponsored/empresa/detail.php?cdEmpresa=1&cdUsuario=17
 */
date_default_timezone_set('America/Sao_Paulo');
header("Content-Type: application/json; charset=UTF-8");

try {

	$cdEmpresa = 0;
	if( $_GET['cdEmpresa'] ) {
    	$cdEmpresa = (int) $_GET['cdEmpresa'];
	} else {
	    throw new Exception ("Empresa obrigatoria");
	}
	$cdUsuario = 0;
	if( $_GET['cdUsuario'] ) {
    	$cdUsuario = (int) $_GET['cdUsuario'];
	} else {
	    throw new Exception ("Usuario obrigatorio");
	}
	require '../config.php';
	if( !$conexao ) {
		echo "Não foi possivel conectar com Banco de Dados!";
	}

    /*** DADOS BASICOS EMPRESA *******************************************************************/

    $sqlDetalhes = " SELECT emp.id as id_empresa
                            , CASE WHEN (emp.id_usuario = {$cdUsuario} ) THEN true else false END is_diretor
                            , emp.id_usuario
            	            , emp.no_fantasia
            	            , emp.no_razao_social
                            , emp.nu_cnpj_cpf
                            , emp.tx_coordinates_position
                            , emp.nu_prazo_maximo
                            , emp.vl_minimo
                            , emp.tx_inscricao as tx_resumo
                            , emp.ds_email_xml as tx_descricao
                         FROM empresa emp 
                        WHERE emp.is_ativo = 1
                          AND emp.id = {$cdEmpresa} ";

	$query = $conexao->prepare( $sqlDetalhes );
	$query->execute();
	$resultDados = $query->fetch();

    $vlMinimo = ($resultDados["vl_minimo"]) ? number_format($resultDados["vl_minimo"], 2, ',', '.') : 0;

	$objDados .= '{"cdEmpresa":"'    . $resultDados["id_empresa"]       . '",';
	$objDados .= '"isDiretor":"'     . $resultDados["is_diretor"]       . '",';
	$objDados .= '"cdUsuario":"'     . $resultDados["id_usuario"]       . '",';
	$objDados .= '"noFantasia":"'    . $resultDados["no_fantasia"]      . '",';
	$objDados .= '"noRazaoSocial":"' . $resultDados["no_razao_social"]  . '",';
	$objDados .= '"nuCnpjCpf":"'     . $resultDados["nu_cnpj_cpf"]      . '",';
	$objDados .= '"nuPrazoMaximo":"' . $resultDados["nu_prazo_maximo"]  . '",';
	$objDados .= '"vlMinimo":"'      . $vlMinimo                        . '",';
	$objDados .= '"txResumo":"'   . $resultDados["tx_resumo"]     . '",';
    $objDados .= '"txDescricao":"'    . $resultDados["tx_descricao"]     . '"}';

    /*** TELEFONES *******************************************************************/

    $sqlTelefones =  " SELECT tel.id as id_telefone,
                              tel.tx_ddd,
                              tel.tx_telefone,
                              tel.nu_ramal,
                              emp.id as id_empresa,
                              emp_tel.is_main
                         FROM empresa emp 
              LEFT OUTER JOIN empresa_telefone emp_tel ON emp.id = emp_tel.id_empresa
              LEFT OUTER JOIN telefone tel ON tel.id = emp_tel.id_telefone
                        WHERE 1=1
                          AND id_empresa = {$cdEmpresa} ";

	$query = $conexao->prepare( $sqlTelefones );
	$query->execute();

	$objTel = "[";
	$countTel = 0;
	while( $resultTelefones = $query->fetch() ) {
		if( $countTel > 0 ) {
			$objTel .= ",";
		}
		$objTel .= '{"idTelefone":"' . $resultTelefones["id_telefone"] . '",';
		$objTel .=  '"txDdd":"'      . $resultTelefones["tx_ddd"]      . '",';
		$objTel .=  '"txTelefone":"' . $resultTelefones["tx_telefone"] . '",';
		$objTel .=  '"nuRamal":"'    . $resultTelefones["nu_ramal"]    . '",';
		$objTel .=  '"isMain":"'     . $resultTelefones["is_main"]    . '",';
		$objTel .=  '"cdEmpresa":"'  . $resultTelefones["id_empresa"]     . '"}';
		$countTel++;
	}
	$objTel .= "]";

    /*** ENDERECOS *******************************************************************/

    $sqlEnderecos =  "   SELECT endrc.id as id_endereco,
                                endrc.tx_localizacao_mapa,
                                endrc.nu_cep,
                                endrc.tx_endereco,
                                endrc.tx_endereco_resumido,
                                endrc.tx_numero,
                                endrc.tx_complemento,
                                endrc.tx_bairro,
                                endrc.tx_cidade,
                                endrc.tx_uf,
                                endrc.tx_pais,
                                endrc.is_envio_correios,
                                emp.id as id_empresa,
                                emp_end.is_main
                           FROM empresa emp 
                LEFT OUTER JOIN empresa_endereco emp_end ON emp.id = emp_end.id_empresa
                LEFT OUTER JOIN endereco endrc ON endrc.id = emp_end.id_endereco
                          WHERE 1=1
                            AND id_empresa = {$cdEmpresa} ";

	$query = $conexao->prepare( $sqlEnderecos );
	$query->execute();

	$objEnd = "[";
	$countTel = 0;
	while( $resultEnd = $query->fetch() ) {
	    
	    $isEnvioCorreios = ($resultEnd["is_envio_correios"] == 1) ? true : false; 
	    
		if( $countTel > 0 ) {
			$objEnd .= ",";
		}
		$objEnd .= '{"txLocalizacaoMapa":"'  . $resultEnd["tx_localizacao_mapa"]  . '",';
		$objEnd .=  '"":"'         . $resultEnd["id_endereco"]          . '",';
		$objEnd .=  '"nuCep":"'              . $resultEnd["nu_cep"]               . '",';
		$objEnd .=  '"txEndereco":"'         . $resultEnd["tx_endereco"]          . '",';
		$objEnd .=  '"txEnderecoResumido":"' . $resultEnd["tx_endereco_resumido"] . '",';
		$objEnd .=  '"txNumero":"'           . $resultEnd["tx_numero"]            . '",';
		$objEnd .=  '"txComplemento":"'      . $resultEnd["tx_complemento"]       . '",';
		$objEnd .=  '"txBairro":"'           . $resultEnd["tx_bairro"]            . '",';
		$objEnd .=  '"txCidade":"'           . $resultEnd["tx_cidade"]            . '",';
		$objEnd .=  '"txUf":"'               . $resultEnd["tx_uf"]                . '",';
		$objEnd .=  '"txPais":"'             . $resultEnd["tx_pais"]              . '",';
		$objEnd .=  '"isEnvioCorreios":"'    . $isEnvioCorreios                   . '",';
		$objEnd .=  '"cdEmpresa":"'          . $resultEnd["id_empresa"]           . '",';
		$objEnd .=  '"isMain":"'             . $resultEnd["is_main"]              . '"}';
		$countTel++;
	}
	$objEnd .= "]";

    /*** VENDEDORES *******************************************************************/

    $sqlVendedores = "        SELECT DISTINCT usu.id as id_usuario 
                                  , usu.no_nome 
                                  , usu.nu_cpf 
                                  , perempusu.id_empresa 
                                  , perempusu.id_perfil 
                                  , per.no_perfil
                               FROM usuario usu 
                         INNER JOIN perfil_empresa_usuario perempusu ON perempusu.id_usuario = usu.id 
                         INNER JOIN perfil per ON per.id = perempusu.id_perfil
                              WHERE usu.st_ativo = 1 
                                AND perempusu.id_perfil IN ( 1, 3 )
                                AND perempusu.id_empresa = {$cdEmpresa} ";

	$queryVendedores = $conexao->prepare( $sqlVendedores );
	$queryVendedores->execute();

	$objVendedores = "[";
	while( $resultVendedores = $queryVendedores->fetch() ) {
		if ( $objVendedores != "[") {
			 $objVendedores .= ",";
		}
		$objVendedores .= '{"cdUsuario":"'  . $resultVendedores["id_usuario"] . '",';
		$objVendedores .=  '"idVendedor":"' . $resultVendedores["id_usuario"] . '",';
		$objVendedores .=  '"noUsuario":"'  . $resultVendedores["no_nome"]    . '",';
		$objVendedores .=  '"nuCpf":"'      . $resultVendedores["nu_cpf"]     . '",';
		$objVendedores .=  '"cdEmpresa":"'  . $resultVendedores["id_empresa"] . '",';
		$objVendedores .=  '"cdPerfil":"'   . $resultVendedores["id_perfil"]  . '",';
		$objVendedores .=  '"noPerfil":"'   . $resultVendedores["no_perfil"]  . '"}';
	}
	$objVendedores .= "]";

    /*** CLIENTES *******************************************************************/

    $sqlCliente = "        SELECT DISTINCT usu.id as id_usuario 
                                  , usu.no_nome 
                                  , usu.nu_cpf 
                                  , perempusu.id_empresa 
                                  , perempusu.id_perfil 
                                  , per.no_perfil
                               FROM usuario usu 
                         INNER JOIN perfil_empresa_usuario perempusu ON perempusu.id_usuario = usu.id 
                         INNER JOIN perfil per ON per.id = perempusu.id_perfil
                              WHERE usu.st_ativo = 1 
                                AND perempusu.id_perfil IN ( 2 )
                                AND perempusu.id_empresa = {$cdEmpresa} ";

	$queryCliente = $conexao->prepare( $sqlCliente );
	$queryCliente->execute();

	$objCliente = "[";
	while( $resultCliente = $queryCliente->fetch() ) {
		if ($objCliente != "[") {
			$objCliente .= ",";
		}
		$objCliente .= '{"cdUsuario":"' . $resultCliente["id_usuario"] . '",';
		$objCliente .=  '"cdCliente":"' . $resultCliente["id_usuario"]    . '",';
		$objCliente .=  '"noUsuario":"' . $resultCliente["no_nome"]    . '",';
		$objCliente .=  '"nuCpf":"'     . $resultCliente["nu_cpf"]     . '",';
		$objCliente .=  '"cdEmpresa":"' . $resultCliente["id_empresa"] . '",';
		$objCliente .=  '"cdPerfil":"'  . $resultCliente["id_perfil"]  . '",';
		$objCliente .=  '"noPerfil":"'  . $resultCliente["no_perfil"]  . '"}';
	}
	$objCliente .= "]";

    
    /*** CATEGORIAS *******************************************************************/

    $sqlCategorias = " SELECT categoria.id as id_categoria
                            , categoria.id_pai
                            , categoria.id_empresa
                            , categoria.no_categoria
                         FROM categoria
                        WHERE is_ativo = 1
                          AND id_empresa = {$cdEmpresa}
                     ORDER BY no_categoria ASC ";

	$queryCategoria = $conexao->prepare( $sqlCategorias );
	$queryCategoria->execute();
        $objCategorias = "[";
	while( $resultCategorias = $queryCategoria->fetch() ) {
		if ($objCategorias != "[") {
			$objCategorias .= ",";
		}
                $cdCategoria = (int) $resultCategorias["id_categoria"];
                $objCategorias .= '{"cdCategoria":' . $cdCategoria . ',';
                $objCategorias .= '"cdPai":"'        . $resultCategorias["id_pai"]       . '",';
                $objCategorias .= '"noCategoria":"'  . $resultCategorias["no_categoria"] . '"}';
        }
        $objCategorias .= "]";

        
    /*** PEDIDO-FORMA-COMPRA *******************************************************************/

    $sqlPedidoFormaCompra = " SELECT id as id_pedido_forma_compra
                                   , is_combo
                                   , no_forma_compra
                                   , ds_forma_compra
                                   , dt_datetime
                                FROM pedido_forma_compra ";

	$queryPedidoFormaCompra = $conexao->prepare( $sqlPedidoFormaCompra );
	$queryPedidoFormaCompra->execute();
        $objPedidoFormaCompra = "[";
	while( $resultPedidoFormaCompra = $queryPedidoFormaCompra->fetch() ) {
		if ($objPedidoFormaCompra != "[") {
			$objPedidoFormaCompra .= ",";
		}
                $cdPedidoFormaCompra = (int) $resultPedidoFormaCompra["id_pedido_forma_compra"];
                $objPedidoFormaCompra .= '{"cdPedidoFormaCompra":' . $cdPedidoFormaCompra . ',';
                $objPedidoFormaCompra .= '"isCombo":"'        . $resultPedidoFormaCompra["is_combo"]       . '",';
                $objPedidoFormaCompra .= '"noPedidoFormaCompra":"'        . $resultPedidoFormaCompra["no_forma_compra"]       . '",';
                $objPedidoFormaCompra .= '"dsPedidoFormaCompra":"'  . $resultPedidoFormaCompra["ds_forma_compra"] . '"}';
        }
        $objPedidoFormaCompra .= "]";

        /*****************************************************************/
        
	echo  "{\"dados\":$objDados,\"telefones\":$objTel,\"enderecos\":$objEnd,\"vendedores\": $objVendedores,\"clientes\":$objCliente,\"categorias\":$objCategorias,\"pedidoFormaCompras\":$objPedidoFormaCompra}";

} catch (Exception $e) {
	echo "Erro: ". $e->getMessage();
}