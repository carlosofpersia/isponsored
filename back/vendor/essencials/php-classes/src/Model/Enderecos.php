<?php
namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Enderecos extends Model {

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

    private static $_SQL_ENDERECO = "SELECT  end.id as id_endereco
                                           , end.id_usuario
                                           , end.tx_latitude
                                           , end.tx_longitude
                                           , end.nu_cep
                                           , end.tx_endereco
                                           , end.tx_endereco_resumido
                                           , end.tx_numero
                                           , end.tx_complemento
                                           , end.tx_bairro
                                           , end.tx_cidade
                                           , end.tx_uf
                                           , end.tx_pais
                                           , end.is_envio_correios
                                           , end.is_main
                                           , end.dt_datetime
                                      FROM endereco end ";

    public static function getIsMainByCdUsuario($cdUsuario) {
        $query = self::$_SQL_ENDERECO;

        $query .= "     WHERE end.id_usuario = :cdUsuario "
               . "        AND end.is_main = true "
               . "   ORDER BY end.dt_datetime DESC "
               . "      LIMIT 1";

        $sql = new Sql();
        $results = $sql->select($query, [':cdUsuario' => $cdUsuario]);

        return $results;
    }

    public static function getCdUsuario($cdUsuario) {
        $query = self::$_SQL_ENDERECO;
        $query .= " WHERE end.id_usuario = :cdUsuario ";
        $sql = new Sql();
        $results = $sql->select($query, [':cdUsuario' => $cdUsuario]);
        return $results;
    }
}
