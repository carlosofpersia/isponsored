<?php

ini_set('error_reporting', E_ALL);
ini_set('display_errors', true);

require_once __DIR__ . '/../../config.php';
require_once __DIR__.'/../src/SimpleXLSX.php';

$html = '<h1>Parse file.xslx</h1>';

$html .= "<form method='post'>";



$html .= "<label for='idUsuario'>Usuário: </label>";
$html .= "<select name='idUsuario' id='idUsuario'>";


if( $conexao ) {
    $smtp = $conexao->prepare("
                                    SELECT 
                                            u.id
                                            , CONCAT( u.nu_cpf, '-', u.no_nome ) as no_nome
                                    FROM usuario u
                                inner join perfil_empresa_usuario peu on u.id = peu.id_usuario
                                inner join perfil p on peu.id_perfil = p.id
                                    where p.id_empreendimento = 2
                                    order by no_nome ASC");

    $smtp->execute();
    while ( $data = $smtp->fetch() ) {
        $html .= "<option value='{$data['id']}'>{$data['no_nome']}</option>";
    }
}

$html .= "</select>";
$html .= "<br/><br/>";
$html .= "<label for='idEmpresa'>Empresa: </label>";
$html .= "<select name='idEmpresa' id='idEmpresa'>";

if( $conexao ) {
    $smtp = $conexao->prepare("SELECT id, nu_cnpj_cpf FROM empresa order by no_razao_social asc,no_fantasia asc");
    $smtp->execute();
    while ( $data = $smtp->fetch() ) {
        $html .= "<option value='{$data['id']}'>{$data['nu_cnpj_cpf']}</option>";
    }
}

$html .= <<<HTML
</select>
        <br/>
        <br/>
        <br/>
        <br/>
        <input id="btnImportar" type="submit" name="salvar" value="Importar" />

    </form>

HTML;

echo $html;

// The request is using the POST method
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $idUsuario = $_POST['idUsuario'];
    var_dump( "Usuário id: " . $idUsuario );
    echo '<br/>';
    $idEmpresa = $_POST['idEmpresa'];
    var_dump( "Empreda id: " . $idEmpresa );
    echo '<br/>';
    echo '<br/>';
    

	if ( $xlsx = SimpleXLSX::parse('76449.xlsx') ) {

		$rows = $xlsx->rows();
		$count = 0;
		foreach( $rows as $row ) {
			if( $row[0] > 0 && is_int($row[0]) ) {
				$valor = preg_replace( '/[.]/', '', $row[4] );
				$valor = preg_replace( '/[,]/', '.', $row[4] );
				var_dump( "{$row[0]}, {$row[1]}, {$row[2]}, {$row[3]}, {$row[4]}, {$valor}"  );
				$dados;
				if( $conexao ) {
					$query = $conexao->prepare( " select id from produto where nu_codigo = {$row[0]} " );
					$query->execute();
					$result = $query->fetch();
					if( $result && $result['id'] > 0 ) {
					    echo "* ALTERADO ";

						//@todo carloss, parei aqui!
						//$valor += 3;
						$sql = " UPDATE produto SET id_empresa       = {$idEmpresa}, 
													id_usuario       = 14, 
													no_produto       = '{$row[1]}',
													nu_ncm           = '{$row[2]}', 
													nu_codigo_barras = '{$row[3]}',
													vl_produto       = '{$valor}'
											  WHERE id = {$result['id']}";
					} else {
					    echo "* INSERIDO ";

						$sql = "insert into produto ( id_empresa, 
													  id_usuario, 
													  nu_codigo, 
													  no_produto, 
													  nu_ncm, 
													  nu_codigo_barras, 
													  vl_produto
													) values( {$idEmpresa}, 
													          14, 
															  '{$row[0]}', 
															  '{$row[1]}', 
															  '{$row[2]}', 
															  '{$row[3]}', 
															  '{$valor}')";
					}

					//printf($sql);

					$query = $conexao->prepare($sql);
					$query ->execute();
					
					echo ' com sucesso<br/>';
					echo '<br/>';
					echo '<br/>';
				} else {
					$dados = array('mensage' => "Não foi possivel iserir os dados! Tente novamente mais tarde.");
					echo json_encode($dados);
				};
                $count++;
            }
        }
    	print_r( $count );

    } else {
    	echo SimpleXLSX::parseError();
    }
}

echo '<br/>';