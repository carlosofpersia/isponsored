<?php

/*
  SELECT `id`, `id_usuario`, `no_razao_social`, `no_fantasia`, `nu_cnpj_cpf`, `nu_prazo_maximo`, `vl_minimo`, `tx_inscricao`, `ds_email_xml`, `is_ativo`, `dt_datetime` FROM `empresa` WHERE 1
 */

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class PedidoFormaCompra extends Model {

    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        $this->_sql = new Sql();
    }

    public static function comboAll() {
        $sql = new Sql();

        $query = " SELECT id as id_pedido_forma_compra
                            , is_combo
                            , no_forma_compra
                            , ds_forma_compra
                            , dt_datetime
                         FROM pedido_forma_compra ";
        $results = $sql->select($query, []);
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
}