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
        $this->_sql = ($sql != null) ? $sql: new Sql();
    }
    
    public static function getPicoAllGeoLocalizacao($cdUsuario, $txLatitude, $txLongitude) {

         /* 1 => empresa, 2 => picos , 3 => usuarios , 4 => eu mesmo */

        $query = " SELECT id
                        , id_pico_tipo
                        , no_pico
                        , tx_descricao
                        , tx_latitude
                        , tx_longitude
                        , dt_datetime
                        , is_visibilidade
                        , id_usuario
                        , no_usuario
                        , distance
                     FROM ( 
                     
                    ( SELECT empresa.id as id
                         , 1 as id_pico_tipo
                         , empresa.no_razao_social as no_pico
                         , empresa.tx_inscricao as tx_descricao
                         , endereco.tx_latitude
                         , endereco.tx_longitude
                         , empresa.dt_datetime 
                         , 1 as is_visibilidade
                         , usuario.id as id_usuario
                         , usuario.no_nome as no_usuario
                         , SQRT(POW((69.1 * (endereco.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (endereco.tx_longitude - :txLongitude)), 2)) AS distance 
                      FROM empresa 
                INNER JOIN usuario ON empresa.id_usuario = usuario.id
                INNER JOIN empresa_endereco emp_end ON (emp_end.id_empresa = empresa.id AND emp_end.is_main = true)
                INNER JOIN endereco ON endereco.id = emp_end.id_endereco
                     WHERE empresa.is_ativo = 1

                ) UNION ( 

                    SELECT picos.id
                         , 2 as id_pico_tipo
                         , picos.no_nome as no_pico
                         , picos.tx_descricao
                         , picos.tx_latitude
                         , picos.tx_longitude
                         , picos.dt_datetime 
                         , 1 as is_visibilidade
                         , picos.id_usuario
                         , usuario.no_nome as no_usuario
                         , SQRT(POW((69.1 * (tx_latitude - :txLatitude)) , 2 ) + POW((53 * (tx_longitude - :txLongitude)), 2)) AS distance 
                      FROM picos as picos 
                INNER JOIN usuario as usuario ON picos.id_usuario = usuario.id
                     WHERE picos.is_ativo = 1
              ) UNION ( 

                    SELECT pi.id_usuario as id
                         , 3 as id_pico_tipo
                         , usuario.no_nome as no_pico
                         , '' as tx_descricao
                         , pi.tx_latitude
                         , pi.tx_longitude
                         , pi.dt_datetime
                         , pi.is_visibilidade
                         , '' as id_usuario
                         , '' as no_usuario
                         , SQRT(POW((69.1 * (pi.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (pi.tx_longitude - :txLongitude)), 2)) AS distance 
                      FROM picos_usuarios pi
                INNER JOIN usuario ON usuario.id = pi.id_usuario
                     WHERE usuario.id <> :cdUsuario 
                       AND usuario.is_ativo = 1 
                       AND pi.is_visibilidade <> 0 

              ) UNION ( 

                    SELECT pi.id_usuario as id
                         , 4 as id_pico_tipo
                         , usuario.no_nome as no_pico
                         , '' as tx_descricao
                         , pi.tx_latitude
                         , pi.tx_longitude
                         , pi.dt_datetime
                         , pi.is_visibilidade
                         , '' as id_usuario
                         , '' as no_usuario
                         , SQRT(POW((69.1 * (pi.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (pi.tx_longitude - :txLongitude)), 2)) AS distance 
                      FROM picos_usuarios pi
                INNER JOIN usuario ON usuario.id = pi.id_usuario
                WHERE pi.id_usuario = :cdUsuario 
                  AND usuario.is_ativo = 1 )

            ) AS sponsorme ORDER BY id_pico_tipo ASC, distance ASC ";
        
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
    
    public function listPicosByPedido($cdPedido) {

        $query = " SELECT id as id_pico
                         , 2 as id_pico_tipo
                         , no_nome
                         , tx_descricao
                         , tx_latitude
                         , tx_longitude
                         , dt_datetime 
                         , is_ativo
                      FROM picos 
                      WHERE id_pedido = :cdPedido; ";

        $results = $this->_sql->select($query, [':cdPedido' => $cdPedido]);
        return $results;
    }

    public function savePico($data) {
        $query = " INSERT INTO picos (no_nome
                                    , tx_descricao
                                    , tx_latitude
                                    , tx_longitude
                                    , id_usuario
                                    , id_pedido
                                    , is_ativo
                                    , dt_datetime
                                            ) VALUES ( 
                                              :noNome
                                            , :txDescricao
                                            , :txLatitude
                                            , :txLongitude
                                            , :cdUsuario
                                            , :cdPedido
                                            , :isAtivo
                                            , CURRENT_TIMESTAMP() ) ";

        $id = $this->_sql->insert($query, [
              ':noNome' => $data->noNome
            , ':txDescricao' => $data->txDescricao
            , ':txLatitude' => $data->txLatitude
            , ':txLongitude'=> $data->txLongitude
            , ':cdUsuario' => (int) $data->cdUsuario
            , ':cdPedido' => (int) $data->cdPedido
            , ':isAtivo' => $data->isAtivo ]);
        return $id;
    }

    public function updatePico($data) {
        $query = " UPDATE picos SET no_nome = :noPico
                                  , tx_descricao = :txDescricao
                                  , tx_latitude = :txLatitude
                                  , tx_longitude = :txLongitude
                                  , is_ativo = :isAtivo
                                  , dt_datetime = CURRENT_TIMESTAMP()
                              WHERE id = :cdPico
                                AND id_pedido = :cdPedido; ";

        $this->_sql->query($query, [
              ':cdPico' => $data->cdPico
            , ':cdPedido' => $data->cdPedido
            , ':noPico' => $data->noPico
            , ':txDescricao' => $data->txDescricao
            , ':txLatitude' => $data->txLatitude
            , ':txLongitude'=> $data->txLongitude
            , ':isAtivo' => $data->isAtivo ]);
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
