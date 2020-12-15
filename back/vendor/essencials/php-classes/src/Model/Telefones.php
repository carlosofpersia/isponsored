<?php
namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Telefones extends Model {


    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        $this->_sql = new Sql();
    }

    public static function listAll() {
        $sql = new Sql();
        return $sql->select("");
    }

    public function get($id) {
        $sql = new Sql();
        $results = $sql->select("SELECT * FROM produtos WHERE id = :id", [
            ':id' => $id
        ]);
        $this->setData($results[0]);
    }

    private static $_SQL_ENDERECO = "SELECT  tel.id AS id_telefone
                                           , tel.id_usuario
                                           , tel.tx_ddd
                                           , tel.tx_telefone
                                           , tel.nu_ramal
                                           , tel.is_main
                                           , tel.dt_datetime 
                                        FROM telefone tel ";

    public static function getIsMainByCdUsuario($cdUsuario) {
        $query = self::$_SQL_ENDERECO;
        $query .= "    WHERE tel.id_usuario = :cdUsuario "
                . "      AND tel.is_main = true "
                . " ORDER BY tel.dt_datetime DESC "
                . "    LIMIT 1 ";
        $sql = new Sql();
        $results = $sql->select($query, [':cdUsuario' => $cdUsuario]);

        return $results;
    }

    public static function getCdUsuario($cdUsuario) {
        $query = self::$_SQL_ENDERECO;
        $query .= " WHERE tel.id_usuario = :cdUsuario ORDER BY tel.dt_datetime DESC";
        $sql = new Sql();
        $results = $sql->select($query, [':cdUsuario' => $cdUsuario]);

        return $results;
    }

    public static function getTelefonesByEmpresa( $cdCompany ) {
        $sql = new Sql();

        $query = " SELECT telefone.id as cd_telefone
                        , telefone.tx_ddd
                        , telefone.tx_telefone
                        , telefone.nu_ramal
                        , telefone.is_main
                        , usu.id as cd_usuario
                        , usu.no_nome
                     FROM telefone 
               INNER JOIN empresa_telefone empTel ON telefone.id = empTel.id_telefone
               INNER JOIN usuario usu ON usu.id = telefone.id_usuario
                    WHERE empTel.id_empresa = :cdCompany
                 ORDER BY telefone.id ASC ";

        $results = $sql->select($query, [':cdCompany'=>$cdCompany]);
        return $results;
    }
    
    public function saveTelefone($data) {

        $queryInsertTel = " INSERT INTO telefone (tx_ddd
                                                , tx_telefone
                                                , id_usuario
                                                , is_main
                                                , dt_datetime 
                                            ) VALUES (
                                                  :txDdd
                                                , :txTelefone
                                                , :cdUsuario
                                                , 1
                                                , CURRENT_TIMESTAMP() )";

        $cdTelefone = $this->_sql->insert($queryInsertTel, [
            ':txDdd' => $data['txDdd']
          , ':txTelefone' => $data['txTelefone']
          , ':cdUsuario' => $data['cdUsuario']
        ]);
        return $cdTelefone;
    }


    public function updateTelefone($cdTelefone, $data) {

        $query = " UPDATE telefone SET tx_ddd = :txDdd
                                              , tx_telefone = :txTelefone
                                              , id_usuario = :cdUsuario
                                              , dt_datetime = CURRENT_TIMESTAMP()
                                          WHERE id = :cdTelefone; ";

        $this->_sql->query($query, [
            ':txDdd' => $data['txDdd']
          , ':txTelefone' => $data['txTelefone']
          , ':cdUsuario' => $data['cdUsuario']
          , ':cdTelefone' => $cdTelefone
        ]);
    }

    public function deleteTelefone($cdTelefone)
    {
        $query = " DELETE FROM telefone WHERE id = :cdTelefone; ";
        $this->_sql->query($query, [':cdTelefone' => $cdTelefone]);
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

    public function getSqlTransaction()
    {
        return $this->_sql;
    }

}