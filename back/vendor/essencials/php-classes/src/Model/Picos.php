<?php

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Picos extends Model {

    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        if( $sql ) {
            $this->_sql = $sql;
        } else {
            $this->_sql = new Sql();
        }
        
    }
    
    public static function getPicoAllGeoLocalizacao($cdUsuario, $txLatitude, $txLongitude) {

         /* 1 => empresa, 2 => picos , 3 => usuarios , 4 => eu mesmo */

        $query = " WITH RECURSIVE sponsorme AS ( 
                   ( SELECT empresa.id as id
                         , 1 as id_pico_tipo
                         , empresa.no_razao_social as no_nome
                         , empresa.tx_inscricao as tx_descricao
                         , endereco.tx_latitude
                         , endereco.tx_longitude
                         , empresa.dt_datetime 
                         , 1 as is_visibilidade
                         , SQRT(POW((69.1 * (endereco.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (endereco.tx_longitude - :txLongitude)), 2)) AS distance 
                      FROM empresa 
                INNER JOIN empresa_endereco emp_end ON (emp_end.id_empresa = empresa.id AND emp_end.is_main = true)
                INNER JOIN endereco ON endereco.id = emp_end.id_endereco
                     WHERE empresa.is_ativo = true

                ) UNION ( 

                    SELECT id
                         , 2 as id_pico_tipo
                         , no_nome
                         , tx_descricao
                         , tx_latitude
                         , tx_longitude
                         , dt_datetime 
                         , 1 as is_visibilidade
                         , SQRT(POW((69.1 * (tx_latitude - :txLatitude)) , 2 ) + POW((53 * (tx_longitude - :txLongitude)), 2)) AS distance 
                      FROM picos 
                     WHERE is_ativo = 1
              ) UNION ( 

                    SELECT pi.id_usuario as id
                         , 3 as id_pico_tipo
                         , usuario.no_nome
                         , null as tx_descricao
                         , pi.tx_latitude
                         , pi.tx_longitude
                         , pi.dt_datetime
                         , pi.is_visibilidade
                         , SQRT(POW((69.1 * (pi.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (pi.tx_longitude - :txLongitude)), 2)) AS distance 
                      FROM picos_usuarios pi
                INNER JOIN usuario ON usuario.id = pi.id_usuario
                     WHERE usuario.id <> :cdUsuario 
                       AND usuario.is_ativo = 1 
                       AND pi.is_visibilidade <> false 

              ) UNION ( 

                    SELECT pi.id_usuario as id
                         , 4 as id_pico_tipo
                         , usuario.no_nome
                         , null as tx_descricao
                         , pi.tx_latitude
                         , pi.tx_longitude
                         , pi.dt_datetime
                         , pi.is_visibilidade
                         , SQRT(POW((69.1 * (pi.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (pi.tx_longitude - :txLongitude)), 2)) AS distance 
                      FROM picos_usuarios pi
                INNER JOIN usuario ON usuario.id = pi.id_usuario
                WHERE pi.id_usuario = :cdUsuario 
                  AND usuario.is_ativo = 1 )

            ) SELECT * FROM sponsorme ORDER BY id_pico_tipo ASC, distance ASC ";
        
        $sql = new Sql();
        $results = $sql->select($query, [
            ':cdUsuario' => $cdUsuario,
            ':txLatitude' => $txLatitude, 
            ':txLongitude' => $txLongitude]);
        return $results;
    }

    public function changeVisibilityRemote ($cdUsuario, $isVisibilidade) {
        try {
            $query = " UPDATE picos_usuarios SET is_visibilidade = :isVisibilidade, dt_datetime = CURRENT_TIMESTAMP() WHERE id_usuario = :cdUsuario ";
            $this->_sql->query($query, [
                      ':cdUsuario'   => (int) $cdUsuario
                    , ':isVisibilidade' => (int) $isVisibilidade]);
            return true;
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }
    

    public function savePicoGeoLocalizacao ($cdUsuario, $txLatitude, $txLongitude, $isVisibilidade) {
        try {
            
            $this->getBegin();

            $queryDelete = " DELETE FROM picos_usuarios WHERE id_usuario = :cdUsuario ";
            $this->_sql->query($queryDelete, [':cdUsuario' => (int) $cdUsuario]);

            $queryInsert = " INSERT INTO picos_usuarios (id_usuario
                                                       , tx_latitude
                                                       , tx_longitude
                                                       , dt_datetime
                                                       , is_visibilidade
                                                ) VALUES ( 
                                                        :cdUsuario
                                                      , :txLatitude
                                                      , :txLongitude
                                                      , CURRENT_TIMESTAMP()
                                                      , :isVisibilidade ) ";

            $id = $this->_sql->insert($queryInsert, [':cdUsuario' => (int) $cdUsuario, ':txLatitude'     => $txLatitude, ':txLongitude'    => $txLongitude, ':isVisibilidade' => (int) $isVisibilidade]);
            $this->getCommit();
            return $id;

        } catch (\Exception $ex) {

            $this->getRollback();
            throw new \Exception($ex->getMessage());
        }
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
