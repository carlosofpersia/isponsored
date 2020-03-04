
SELECT id FROM u573575673_ispon.pagseguro_order where Referencia = 'V0FMTEVULjE1ODE0NzcxNDQuMTQ=';

SELECT * FROM u573575673_ispon.pagseguro_order where id >= 1;
delete FROM u573575673_ispon.pagseguro_order where id >= 1;

SELECT * FROM u573575673_ispon.pagseguro_order_items;
delete FROM u573575673_ispon.pagseguro_order_items where id >= 1;

SELECT * FROM u573575673_ispon.pagseguro_order_valor where id >= 1;
delete FROM u573575673_ispon.pagseguro_order_valor where id >= 1;

SELECT * FROM u573575673_ispon.pagseguro_order_status where id >= 1;
delete FROM u573575673_ispon.pagseguro_order_status where id >= 1;

/******************************************/

SELECT 
	max(ostatus.id_pagseguro_order), ostatus.id_pagseguro_status, pstatus.no_status, ostatus.tx_reference 
FROM u573575673_ispon.pagseguro_order_status ostatus
inner join u573575673_ispon.pagseguro_status pstatus on ostatus.id_pagseguro_status = pstatus.cd_status
where ostatus.id >= 1
group by ostatus.id_pagseguro_status, pstatus.no_status, ostatus.tx_reference 
order by ostatus.id_pagseguro_order asc, ostatus.id_pagseguro_status asc;


SELECT * FROM u573575673_ispon.pagseguro_order_status where id >= 1;
SELECT * FROM u573575673_ispon.pagseguro_status where id >= 1;



/******************************************/

select *, (saldo_real - vl_gasto) as saldo_liquido from (
SELECT 
SUM(VLNETAMOUNT) saldo_real,
(SELECT sum(carteira.vl_gasto) as vl_gasto FROM u573575673_ispon.usuario_carteira_financeira carteira
inner join u573575673_ispon.pedidos as pedidos on carteira.id_pedido = pedidos.id
where id_tipo_gasto = 2
and pedidos.id_usuario_solicitante = 14) as vl_gasto
 FROM u573575673_ispon.pagseguro_order_valor valor 
where 1=1
AND valor.tx_reference IN (
	SELECT distinct status.tx_reference 
	FROM u573575673_ispon.pagseguro_order_status status
	WHERE 1=1 
	AND (status.id_pagseguro_status = 3 OR status.id_pagseguro_status = 4) 
	AND status.id_usuario = 14 
	ORDER BY status.dt_datetime DESC
)
AND id_usuario = 14) as X;

/******************************************/


SELECT sum(carteira.vl_gasto) as vl_gasto FROM u573575673_ispon.usuario_carteira_financeira carteira
inner join u573575673_ispon.pedidos as pedidos on carteira.id_pedido = pedidos.id
where id_tipo_gasto = 2
and pedidos.id_usuario_solicitante = 14
;

SELECT distinct status.tx_reference 
FROM u573575673_ispon.pagseguro_order_status status
WHERE 1=1 
AND (status.id_pagseguro_status = 3 OR status.id_pagseguro_status = 4) 
AND status.id_usuario = 14 
ORDER BY status.dt_datetime DESC;


SELECT * FROM u573575673_ispon.pagseguro_order_status where id >= 1;


SELECT * FROM u573575673_ispon.pagseguro_status where id >= 1;

SELECT * FROM u573575673_ispon.pedidos where id >= 1;
SELECT * FROM u573575673_ispon.pedido_forma_compra where id >= 1;
SELECT * FROM u573575673_ispon.usuario_carteira where id >= 1;

SELECT * FROM u573575673_ispon.pedidos where id >= 1;

select * FROM u573575673_ispon.usuario_carteira_financeira where id >= 1;



/*
INSERT INTO `u573575673_ispon`.`usuario_carteira_financeira`
(`id_pedido`,
`id_usuario_patrocinador`,
`id_tipo_gasto`,
`cd_hash`,
`vl_gasto`,
`vl_saldo_atualizado`,
`dt_datetime`)
VALUES
(
95,
17,
2,
"",
62.7,
0.0,
current_timestamp());
*/

SELECT * FROM u573575673_ispon.usuario  where id >= 1;

SELECT * FROM u573575673_ispon.tipo_gasto where id >= 1;

SELECT * FROM u573575673_ispon.pagseguro_order_status where id >= 1;

trunk pagseguro_order_status
ALTER TABLE pagseguro_order_status 
ADD UNIQUE INDEX status_unique_reference (tx_reference, id_pagseguro_status) 

SELECT * FROM u573575673_ispon.pagseguro_order  where id >= 1;

SELECT po.* FROM u573575673_ispon.pagseguro_order po WHERE po.Referencia = 'V0FMTEVULjE1ODE0NzM3NTcuMTQ=' ORDER BY po.dt_datetime DESC LIMIT 1;

SELECT id FROM pagseguro_order WHERE Referencia = 'V0FMTEVULjE1ODE0NzcwOTguMTQ=' ORDER BY DataTransacao DESC LIMIT 1;

SELECT id FROM pagseguro_order WHERE Referencia = ':Referencia' ORDER BY DataTransacao DESC LIMIT 1


SELECT `pagseguro_order_status`.`id`,
    `pagseguro_order_status`.`id_pagseguro_order`,
    `pagseguro_order_status`.`id_pagseguro_status`,
    `pagseguro_order_status`.`dt_datetime`
FROM `u573575673_ispon`.`pagseguro_order_status`;



SELECT id,
    id_pagseguro_order,
    id_pagseguro_status,
    dt_datetime
FROM pagseguro_order_status;




	SELECT * FROM pagseguro_order 
	where  1=1
	and Referencia = 'V0FMTEVULjE1ODE0NzYwMzYuMTQ='

{"notificationCode":"16DEF1-7B803D803D5E-0444F27F9A22-CBADC0","notificationType":"transaction"}





