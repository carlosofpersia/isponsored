

SELECT CAST(sum(valor.vlgrossamount) as DECIMAL(10,2) ) as vl_credito_pago
, (SELECT CAST(SUM(carteira.vl_sponsor_me) as DECIMAL(10,2) )

	FROM pedido_carteira_financeira carteira
    WHERE carteira.id_usuario_patrocinador = 14) AS vl_gasto_carteira
    , ( CAST( sum(valor.vlgrossamount) - (  
    
    SELECT SUM(carteira.vl_sponsor_me)
    FROM pedido_carteira_financeira carteira
    WHERE carteira.id_usuario_patrocinador = 14) as DECIMAL(10,2) )
    )  as vl_saldo_liquido
                         , CAST(SUM(valor.vlfeeamount) AS DECIMAL(10,2) ) AS vl_juros_cobrado
                         , CAST(SUM(valor.vlnetamount) AS DECIMAL(10,2) ) AS vl_liquido_receber
                      FROM pagseguro_order_valor valor
                INNER JOIN pagseguro_order_status stt ON valor.tx_reference = stt.tx_reference
                INNER JOIN ( SELECT MAX(dt_datetime) AS dt_datetime
                                  , tx_reference
                               FROM pagseguro_order_status 
                              WHERE id_usuario = 14
                           GROUP BY tx_reference
                           ORDER BY dt_datetime DESC) tblStt 
                                 ON (tblStt.tx_reference = stt.tx_reference 
                                AND tblStt.dt_datetime = stt.dt_datetime)
                              WHERE valor.id_usuario = 0
                                AND (stt.id_pagseguro_status = 3
           || stt.id_pagseguro_status = 4);





SELECT * FROM u573575673_ispon.pedidos;
delete FROM u573575673_ispon.pedidos where id > 0;

SELECT * FROM u573575673_ispon.pedido_produtos;
delete FROM u573575673_ispon.pedido_produtos where id > 0;

SELECT * FROM u573575673_ispon.pedido_carteira_financeira;
delete FROM u573575673_ispon.pedido_carteira_financeira where id > 0;

