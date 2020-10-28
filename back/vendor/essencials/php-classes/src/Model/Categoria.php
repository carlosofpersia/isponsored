<?php

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Categoria extends Model {

    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        $this->_sql = new Sql();
    }
    
    public static function getCategoriaByEmpresa( $cdEmpresa ) {
        $sql = new Sql();

        $query = " SELECT categoria.id as cd_categoria
                                       , categoria.id_pai as cd_categoria_pai
                                       , categoria.id_empresa as cd_empresa
                                       , categoria.no_categoria
                                    FROM categoria
                                   WHERE is_ativo = 1
                                     AND id_empresa = :cdEmpresa
                                ORDER BY no_categoria ASC ";
        
        $results = $sql->select($query, ['cdEmpresa'=>$cdEmpresa]);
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
