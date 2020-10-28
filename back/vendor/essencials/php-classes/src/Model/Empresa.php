<?php

/*
  SELECT `id`, `id_usuario`, `no_razao_social`, `no_fantasia`, `nu_cnpj_cpf`, `nu_prazo_maximo`, `vl_minimo`, `tx_inscricao`, `ds_email_xml`, `is_ativo`, `dt_datetime` FROM `empresa` WHERE 1
 */

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Empresa extends Model {

    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        $this->_sql = new Sql();
    }
    
    public static function listAll() {
        $sql = new Sql();
        $results = $sql->select("SELECT id as id_empresa
                                      , no_razao_social
                                      , no_fantasia
                                      , nu_cnpj_cpf
                                   FROM empresa 
                                  WHERE is_ativo = true
                                    ", []);
        return $results;
    }

    public static function comboAll() {
        $sql = new Sql();
        $results = $sql->select("SELECT id as id_empresa
                                      , no_razao_social
                                      , no_fantasia
                                      , nu_cnpj_cpf
                                   FROM empresa 
                                  WHERE is_ativo = true
                                    ", []);
        return $results;
    }

    public static function listByUser($cdUser) {

        $sql = new Sql();

        $query = "  SELECT DISTINCT emp.id as cd_empresa
                            , CASE WHEN (emp.id_usuario = :cdUser) THEN true else false END is_diretor
                            , emp.id_usuario as cd_usuario
            	            , emp.no_fantasia
                            , emp.no_razao_social
                            , emp.nu_cnpj_cpf
                            , emp.nu_prazo_maximo
                            , emp.vl_minimo
                            , emp.tx_inscricao as tx_resumo
                            , emp.ds_email_xml as tx_descricao
                         FROM empresa emp 
              LEFT OUTER JOIN  perfil_empresa_usuario peu ON emp.id = peu.id_empresa 
                        WHERE emp.is_ativo = 1
                          AND ( emp.id_usuario = :cdUser
                             OR peu.id_usuario = :cdUser )  ";

        $results = $sql->select($query, [':cdUser' => $cdUser]);
        return $results;
    }

    public static function getDetailById( $cdCompany ) {
        $sql = new Sql();

        $queryDetail = " SELECT emp.id as cd_empresa
                              , emp.no_razao_social
                              , emp.no_fantasia
                              , emp.nu_cnpj_cpf
                              , emp.id_usuario as cd_usuario
                              , usu.no_nome
                              , emp.nu_prazo_maximo
                              , emp.vl_minimo
                              , emp.tx_inscricao as tx_resumo
                              , emp.ds_email_xml as tx_descricao
                              , emp.nu_ordem
                              , emp.is_ativo
                           FROM empresa emp
                     INNER JOIN usuario usu ON emp.id_usuario = usu.id
                          WHERE emp.id = :cdCompany
                       ORDER BY emp.dt_datetime DESC ";

        $results = $sql->select($queryDetail, [':cdCompany'=>$cdCompany]);
        return $results;
    }

    public static function comboAllGeoLocalizacao($txLatitude = '', $txLongitude = '') {
        $sql = new Sql();

        $query = " WITH RECURSIVE my_cte AS (
			     (SELECT empresa.id as cd_empresa
				  , empresa.id_usuario
				  , empresa.no_razao_social
				  , empresa.no_fantasia
				  , empresa.nu_cnpj_cpf
				  , empresa.nu_ordem
				  , endereco.tx_latitude
				  , endereco.tx_longitude
				  , SQRT(POW((69.1 * (endereco.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (endereco.tx_longitude - :txLongitude)), 2)) AS distance 
			       FROM empresa 
	            LEFT OUTER JOIN empresa_endereco emp_end 
				 ON emp_end.id_empresa = empresa.id
		INNER JOIN endereco ON endereco.id = emp_end.id_endereco
		              WHERE emp_end.is_main = true
				AND nu_ordem < 100
				AND empresa.is_ativo = true
		              ORDER BY nu_ordem ASC) 
                              UNION 
                            (SELECT empresa.id as cd_empresa
				  , empresa.id_usuario
				  , empresa.no_razao_social
				  , empresa.no_fantasia
				  , empresa.nu_cnpj_cpf
				  , empresa.nu_ordem
				  , endereco.tx_latitude
				  , endereco.tx_longitude
				  , SQRT(POW((69.1 * (endereco.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (endereco.tx_longitude - :txLongitude)), 2)) AS distance 
			       FROM empresa 
	            LEFT OUTER JOIN empresa_endereco emp_end 
				 ON emp_end.id_empresa = empresa.id
                         INNER JOIN endereco ON endereco.id = emp_end.id_endereco
			      WHERE emp_end.is_main = true
				AND empresa.is_ativo = true
		           ORDER BY distance ASC )) SELECT * FROM my_cte ";

        $results = $sql->select($query, [':txLatitude'=>$txLatitude, ':txLongitude'=>$txLongitude]);
        return $results;
    }

    public static function listCategorias(int $cdEmpresa) {
        $sql = new Sql();
        $results = $sql->select(" SELECT id AS id_categoria
                                       , id_pai
                                       , id_empresa
                                       , no_categoria
                                    FROM categoria
                                   WHERE is_ativo = true
                                     AND id_empresa = :cdEmpresa 
                                ORDER BY no_categoria ASC ", [':cdEmpresa' => $cdEmpresa]);
        return $results;
    }
    
    
    
    public function getBegin()
    {
        return $this->_sql->transactionBegin();
    }

    public function getCommit()
    {
        return $this->_sql->commit();
    }

    public function getRollback()
    {
        return $this->_sql->rollback();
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



/*
$query = "SELECT empresa.id as cd_empresa
               , empresa.id_usuario
               , empresa.no_razao_social
               , empresa.no_fantasia
               , empresa.nu_cnpj_cpf
               , endereco.tx_latitude
               , endereco.tx_longitude
               , nu_ordem
               , SQRT(POW((69.1 * (endereco.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (endereco.tx_longitude - :txLongitude)), 2)) AS distance 
            FROM empresa 
 LEFT OUTER JOIN empresa_endereco emp_end 
               ON empEnd.id_empresa = empresa.id
       INNER JOIN endereco ON endereco.id = emp_end.id_endereco
            WHERE emp_end.is_main = true
              AND empresa.is_ativo = true
         ORDER BY nu_ordem, distance ASC";
*/