<?php 

/*
SELECT `id`, `id_usuario`, `no_razao_social`, `no_fantasia`, `nu_cnpj_cpf`, `nu_prazo_maximo`, `vl_minimo`, `tx_inscricao`, `ds_email_xml`, `is_ativo`, `dt_datetime` FROM `empresa` WHERE 1
*/

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Empresa extends Model {

	public static function listByPerfilUsuario( int $cdUsuario )
	{
		$sql = new Sql();
		$results = $sql->select("
    		SELECT DISTINCT emp.id as id_empresa
                                , CASE WHEN (emp.id_usuario = :cdUsuario ) THEN true else false END is_diretor
                	            , emp.no_fantasia
                                , emp.nu_cnpj_cpf
                                , emp.nu_prazo_maximo
                                , emp.vl_minimo
                                , emp.ds_email_xml
                                , per.id as id_perfil
                                , per.no_perfil
                             FROM empresa emp 
                  LEFT OUTER JOIN perfil_empresa_usuario peu ON emp.id = peu.id_empresa 
                  LEFT OUTER JOIN perfil per ON per.id = peu.id_perfil 
                            WHERE emp.is_ativo = 1
                              AND ( emp.id_usuario = :cdUsuario
                                 OR peu.id_usuario = :cdUsuario )
		", [
			':cdUsuario'=>$cdUsuario
		]);
		return $results;
	}
/*
	public function get($id)
	{
		$sql = new Sql();
		$results = $sql->select("SELECT * FROM produtos WHERE id = :id", [
			':id'=>$cdUsuario
		]);
		$this->setData($results[0]);
	}
*/


}