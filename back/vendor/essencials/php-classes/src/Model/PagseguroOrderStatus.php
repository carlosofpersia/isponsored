<?php 

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class PagseguroOrderStatus extends Model {

    const STATUS_AGUARDANDO_PAGAMENTO = 1;
    const STATUS_EM_ANALISE = 2;
    const STATUS_PAGA = 3;
    const STATUS_DISPONIVEL = 4;
    const STATUS_EM_DISPUTA = 5;
    const STATUS_DEVOLVIDA = 6;
    const STATUS_CANCELADA = 7;

    const TIPO_GASTO_RECEITA = 1;
    const TIPO_GASTO_DESPESA = 2;

    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        $this->_sql = ($sql != null) ? $sql: new Sql();
    }

    public function getListStatusByUsuario($cdUsuario)
    {
        $query = " SELECT 

          ostatus.id_pagseguro_order
        , ostatus.tx_reference
        , ( SELECT id_pagseguro_status 
              FROM pagseguro_order_status ostatusAux 
             WHERE ostatusAux.tx_reference = ostatus.tx_reference
          ORDER BY ostatusAux.id DESC 
             LIMIT 1) as cd_status

        , (SELECT no_status 
             FROM pagseguro_status pstatus 
            WHERE pstatus.id = ( 
            SELECT id_pagseguro_status 
              FROM pagseguro_order_status ostatusAux 
             WHERE ostatusAux.tx_reference = ostatus.tx_reference 
          ORDER BY ostatusAux.id DESC 
             LIMIT 1 )) as no_status


       , ( SELECT dt_datetime 
              FROM pagseguro_order_status ostatusAux 
             WHERE ostatusAux.tx_reference = ostatus.tx_reference
          ORDER BY ostatusAux.id DESC 
             LIMIT 1) as dt_status

        , valor.vlgrossamount

        , valor.vlfeeamount

        , valor.vlnetamount
        
        , ( SELECT CAST( SUM(valor.vlgrossamount) AS DECIMAL(10,2) )
              FROM pagseguro_order_valor valor
        INNER JOIN pagseguro_order_status stt 
                            ON valor.tx_reference = stt.tx_reference
        INNER JOIN ( SELECT MAX(dt_datetime) AS dt_datetime
                          , tx_reference
                       FROM pagseguro_order_status 
                      WHERE id_usuario = :cdUsuario 
                   GROUP BY tx_reference 
                   ORDER BY dt_datetime DESC ) tblStt 
                                ON ( tblStt.tx_reference = stt.tx_reference 
                                 AND tblStt.dt_datetime = stt.dt_datetime) 
                WHERE valor.id_usuario = :cdUsuario 
        AND ( stt.id_pagseguro_status = ".PagseguroOrderStatus::STATUS_PAGA."
     || stt.id_pagseguro_status = ".PagseguroOrderStatus::STATUS_DISPONIVEL." ) 
         ) as vl_credito_pago

        , (SELECT CAST(SUM(carteira.vl_sponsor_me) AS DECIMAL(10,2) ) 
             FROM pedido_carteira_financeira carteira 
            WHERE carteira.id_usuario_patrocinador = :cdUsuario
            ) as vl_gasto_carteira

        , valor.id as id_pagseguro_valor
        , valor.despaymentlink
        
 

            FROM pagseguro_order_status ostatus 

        INNER JOIN pagseguro_status pstatus 
              ON ostatus.id_pagseguro_status = pstatus.cd_status 

        INNER JOIN ( SELECT MAX(dt_datetime) AS dt_datetime
                        , tx_reference
                     FROM pagseguro_order_status 
                    WHERE id_usuario = :cdUsuario
                 GROUP BY tx_reference
                 ORDER BY dt_datetime DESC
                 ) st ON (st.dt_datetime = ostatus.dt_datetime 
                                AND ostatus.tx_reference = st.tx_reference)
        INNER JOIN pagseguro_order_valor valor 
              ON ostatus.tx_reference = valor.tx_reference
           WHERE ostatus.id_usuario = :cdUsuario
        ORDER BY ostatus.dt_datetime DESC;";

        $results = $this->_sql->select($query, [':cdUsuario' => $cdUsuario]);

        return $results;
    }
    
    public function getValorTotalByUsuario($cdUsuario)
    {

        $query = " SELECT CAST(sum(valor.vlgrossamount) as DECIMAL(10,2) ) as vl_credito_pago
            , (SELECT CAST(SUM(carteira.vl_sponsor_me) as DECIMAL(10,2) )
                             FROM pedido_carteira_financeira carteira
                            WHERE carteira.id_usuario_patrocinador = :cdUsuario) AS vl_gasto_carteira
                        , ( CAST( sum(valor.vlgrossamount) - ( 
                        SELECT SUM(carteira.vl_sponsor_me)
                          FROM pedido_carteira_financeira carteira
                         WHERE carteira.id_usuario_patrocinador = :cdUsuario) as DECIMAL(10,2) ))  as vl_saldo_liquido
                         , CAST(SUM(valor.vlfeeamount) AS DECIMAL(10,2) ) AS vl_juros_cobrado
                         , CAST(SUM(valor.vlnetamount) AS DECIMAL(10,2) ) AS vl_liquido_receber
                      FROM pagseguro_order_valor valor
                INNER JOIN pagseguro_order_status stt ON valor.tx_reference = stt.tx_reference
                INNER JOIN ( SELECT MAX(dt_datetime) AS dt_datetime
                                  , tx_reference
                               FROM pagseguro_order_status 
                              WHERE id_usuario = :cdUsuario
                           GROUP BY tx_reference
                           ORDER BY dt_datetime DESC) tblStt 
                                 ON (tblStt.tx_reference = stt.tx_reference 
                                AND tblStt.dt_datetime = stt.dt_datetime)
                              WHERE valor.id_usuario = :cdUsuario
                                AND (stt.id_pagseguro_status = " . PagseguroOrderStatus::STATUS_PAGA . "
           || stt.id_pagseguro_status = " . PagseguroOrderStatus::STATUS_DISPONIVEL . ");";

        $results = $this->_sql->select($query, [':cdUsuario' => $cdUsuario]);
        return $results[0];
    }
    
    
    public function getBegin() {
        return $this->_sql->transactionBegin();
    }

    public function getCommit() {
        return $this->_sql->commit();
    }

    public function getRollback() {
        return $this->_sql->rollback();
    }

    public function getSqlTransaction() {
        return $this->_sql;
    }

}
