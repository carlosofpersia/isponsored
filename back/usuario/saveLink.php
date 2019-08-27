<?php

/*
curl -H "Content-Type: application/json" -X POST -d '{ "letra":"A", "noNome":"Carlos Eduardo", "nuCpf":"97714267100", "dtNascimento":"07/12/1983"}' https://www.luzicity.com.br/public/i-pedidos/usuario/saveLink.php
*/

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

date_default_timezone_set('America/Sao_Paulo');

/*
$json = '{ 
    "title": "PHP", 
    "site": "GeeksforGeeks"
}'; 
$data = json_decode($json); 
echo $data->title; 
echo "\n"; 
echo $data->site; 
exit();
*/


$data = file_get_contents("php://input");
$objData = json_decode( $data );
var_dump($objData);
var_dump($objData->noNome);

exit();

/*
$data = file_get_contents("php://input");
$cleanData = preg_replace("([{}])", "$1", $data);
$explodeData = explode(',', $cleanData);
foreach( $explodeData as $key=> $values ) {
    var_dump(  explode(':', $values) );
}
*/


$objData = json_decode( $cleanData, true );
var_dump($objData)  ;
exit();
var_dump( $data );
var_dump( $data->letra );
var_dump( $data['letra'] );
$data = json_decode( $data, true );
var_dump( $data );
var_dump( $data->letra );
var_dump( $data['letra'] );
$tempData = str_replace("\\", "",$data);
$objData = json_decode( $tempData, true );
var_dump( $objData );



var_dump( $childs );
var_dump($objData->letra );
var_dump($objData['letra'] );

$postdata = http_build_query($data);

var_dump( $postdata );

$opts = array('http' =>
    array(
        'method'  => 'POST',
        'header'  => "Content-type: application/x-www-form-urlencoded\r\n",
        'content' => $postdata
    )
);
$context = stream_context_create($opts);
$a = new StdClass( $context );
print_r( $a );


exit();

$obj = new StdClass($data);
print_r ( [$obj] );



$objData = json_decode( $data );
print_r ( [$objData] );

exit();

$noNome = ( $objData->noNome != '' ) ? stripslashes( $objData->noNome ) : '';
$nuCpf = ( $objData->nuCpf != '' ) ? stripslashes( $objData->nuCpf ) : '';

$dtNascimento = ( $objData->dtNascimento != '' ) ? stripslashes( $objData->dtNascimento ) : '';
$dateFormat = date_format($dtNascimento, 'd/m/Y H:i:s');

$dtAtual = date("Y-m-d H:i:s");

//echo "[$data]";

echo "[{'a': $objData->nuCpf}]";



$valor = $objData->valor;
$descricao = $objData->descricao;
//$idempresa = $objData->idempresa;
$idusuario = $objData->idusuario;


$qtd = stripslashes($qtd);
//$foto = stripslashes($foto);
$valor = stripslashes($valor);
$descricao = stripslashes($descricao);
//$status = stripslashes($status);
//$idempresa = stripslashes($idempresa);
$idusuario = stripslashes($idusuario);

$nome = trim($nome);
$qtd = trim($qtd);
//$foto = trim($foto);
$valor = trim($valor);
$descricao = trim($descricao);
//$idempresa = trim($idempresa);
$idusuario = trim($idusuario);



require_once 'config.php';

if($conexao){

    $Sql = " insert into usuario 

        (

            no_nome
          , nu_cpf
          , dt_nascimento
          , st_ativo
          , dt_datetime

        ) values (

          '{$noNome}'
        , '{$nuCpf}'
        , '{$dtNascimento}'
        , true
        , {$dtAtual}

        )";

   printf($Sql);
    $query = $conexao->prepare($Sql);
    $query ->execute();

    echo 'dados inseridos com sucesso';
   
}else{
      $dados = array('mensage' => "Não foi possivel iserir os dados! Tente novamente mais tarde.");
      echo json_encode($dados);
};

/*
function file_post_contents($url, $data, $username = null, $password = null){
$postdata = http_build_query($data);

$opts = array('http' =>
    array(
        'method'  => 'POST',
        'header'  => "Content-type: application/x-www-form-urlencoded\r\n",
        'content' => $postdata
    )
);

if($username && $password)
{
    $opts['http']['header'] .= ("Authorization: Basic " . base64_encode("$username:$password")); // .= to append to the header array element
}

$context = stream_context_create($opts);
return file_get_contents($url, false, $context);}


*/

?>