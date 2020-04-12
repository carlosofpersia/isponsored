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

    public static function getListStatusByUsuario($cdUsuario)
    {
        $query = "WITH tbl_status AS (SELECT MAX(dt_datetime) AS dt_datetime, tx_reference
                                        FROM pagseguro_order_status 
                                       WHERE id_usuario = :cdUsuario
                                    GROUP BY tx_reference),
           tbl_carteira_pagseguro AS (SELECT CAST(SUM(valor.vlgrossamount) AS DECIMAL(10,2) ) AS vl_credito_pago
                                        FROM pagseguro_order_valor valor
                                  INNER JOIN pagseguro_order_status stt ON valor.tx_reference = stt.tx_reference
                                  INNER JOIN tbl_status tblStt ON (tblStt.tx_reference = stt.tx_reference AND tblStt.dt_datetime = stt.dt_datetime)
                                       WHERE valor.id_usuario = :cdUsuario
                                         AND stt.id_pagseguro_status = ".PagseguroOrderStatus::STATUS_PAGA."),
          tbl_carteira_financeira AS (SELECT CAST(SUM(carteira.vl_gasto) AS DECIMAL(10,2) ) AS vl_gasto_carteira 
                                        FROM usuario_carteira_financeira carteira
                                       WHERE carteira.id_tipo_gasto = ".PagseguroOrderStatus::TIPO_GASTO_DESPESA."  
                                         AND carteira.id_usuario_patrocinador = :cdUsuario )

                        SELECT ostatus.id_pagseguro_order
                             , ostatus.tx_reference
                             , pstatus.cd_status
                             , pstatus.no_status
                             , valor.vlgrossamount
                             , valor.vlfeeamount
                             , valor.vlnetamount
                             , (SELECT vl_credito_pago FROM tbl_carteira_pagseguro) as vl_credito_pago
                             , (SELECT vl_gasto_carteira FROM tbl_carteira_financeira) as vl_gasto_carteira
                             , valor.id as id_pagseguro_valor
                             , valor.despaymentlink
                          FROM pagseguro_order_status ostatus 
                    INNER JOIN pagseguro_status pstatus ON ostatus.id_pagseguro_status = pstatus.cd_status
                    INNER JOIN tbl_status st ON (st.dt_datetime = ostatus.dt_datetime AND ostatus.tx_reference = st.tx_reference)
                    INNER JOIN pagseguro_order_valor valor ON ostatus.tx_reference = valor.tx_reference
                        WHERE ostatus.id_usuario = :cdUsuario
                     ORDER BY ostatus.dt_datetime DESC";

        $sql = new Sql();
        $results = $sql->select($query, [':cdUsuario' => $cdUsuario]);

        return $results;
    }
    
    const QUERY_VALOR_SALDO = " WITH tbl_status AS ( SELECT MAX(dt_datetime) AS dt_datetime
                                             , tx_reference
                                          FROM pagseguro_order_status 
                                         WHERE id_usuario = :cdUsuario
                                      GROUP BY tx_reference ),
           tbl_carteira_financeira as ( SELECT CAST(SUM(carteira.vl_gasto) as DECIMAL(10,2) ) as vl_gasto_carteira 
                                          FROM usuario_carteira_financeira carteira
                                         WHERE carteira.id_tipo_gasto = ".PagseguroOrderStatus::TIPO_GASTO_DESPESA." 
                                           AND carteira.id_usuario_patrocinador = :cdUsuario )
                    SELECT CAST(sum(valor.vlgrossamount) as DECIMAL(10,2) ) as vl_credito_pago
                         , (SELECT vl_gasto_carteira 
                              FROM tbl_carteira_financeira) AS vl_gasto_carteira
                         , (CAST(sum(valor.vlgrossamount) - (SELECT vl_gasto_carteira FROM tbl_carteira_financeira) as DECIMAL(10,2)))  as vl_saldo_liquido
                         , CAST(SUM(valor.vlfeeamount) AS DECIMAL(10,2) ) AS vl_juros_cobrado
                         , CAST(SUM(valor.vlnetamount) AS DECIMAL(10,2) ) AS vl_liquido_receber
                      FROM pagseguro_order_valor valor
                INNER JOIN pagseguro_order_status stt ON valor.tx_reference = stt.tx_reference
                INNER JOIN tbl_status tblStt ON (tblStt.tx_reference = stt.tx_reference AND tblStt.dt_datetime = stt.dt_datetime)
                     WHERE valor.id_usuario = :cdUsuario
                       AND stt.id_pagseguro_status = " . PagseguroOrderStatus::STATUS_PAGA;
    
    public static function getValorTotalByUsuario($cdUsuario)
    {
        $query = SELF::QUERY_VALOR_SALDO;

        $sql = new Sql();
        $results = $sql->select($query, [':cdUsuario' => $cdUsuario]);

        return $results[0];
    }
}
