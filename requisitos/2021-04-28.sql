

SELECT * FROM u573575673_ispon.pedidos;
delete FROM u573575673_ispon.pedidos where id > 193;

SELECT * FROM u573575673_ispon.pedido_produtos;
delete FROM u573575673_ispon.pedido_produtos where id_pedido > 193;

SELECT * FROM u573575673_ispon.pedido_carteira_financeira;
delete FROM u573575673_ispon.pedido_carteira_financeira where id_pedido > 193;