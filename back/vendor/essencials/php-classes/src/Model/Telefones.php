<?php
namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Telefones extends Model {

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
}