

-- salva nóis
-- não será por usuário, será por geolocalização do app + geolocalização da empresa








-- ********************************** -- -- ********************************** -- -- ********************************** -- 


SELECT pedidos.id as id_pedido,
       pedidos.id_pedido_forma_compra as id_forma_compra,
       pedido_forma_compra.no_forma_compra,
       pedidos.id_usuario_solicitante,
       usuario_solicitante.no_nome as no_usuario_solicitante,
       img.tx_path,
       pedidos.id_empresa,
       pedidos.vl_total_compra,
       pedidos.vl_total_frete,
       ( SELECT SUM(carteira.vl_sponsor_me) FROM pedido_carteira_financeira carteira WHERE carteira.id_pedido = pedidos.id ) as vl_total_patrocinado,
	   CAST((( ( SELECT SUM(carteira.vl_sponsor_me) FROM pedido_carteira_financeira carteira WHERE carteira.id_pedido = pedidos.id) * 100) / (pedidos.vl_total_compra + pedidos.vl_total_frete) ) as DECIMAL(10,2)) as nu_percente_total_patrocinado,
       -- 2
       pedidos.is_ativo,
       pedidos.dt_datetime,
	   (SELECT CAST((nu_percente / 100) as DECIMAL(10,2)) 
          FROM u573575673_ispon.pedido_frete pedido 
    INNER JOIN u573575673_ispon.andamento_frete andamento ON andamento.id = pedido.id_andamento_frete
         WHERE pedido.id_pedido = pedidos.id
      ORDER BY pedido.dt_datetime DESC
         LIMIT 1
    ) AS nu_percente_frete,
	   -- 3
       pedidos.id_usuario_recebido,
       usuario_recebido.no_nome as no_usuario_recebido,
       pedidos.dt_recebido,
       pedidos.tx_justificativa
FROM u573575673_ispon.pedidos 

INNER JOIN u573575673_ispon.pedido_forma_compra ON pedido_forma_compra.id = pedidos.id_pedido_forma_compra
INNER JOIN u573575673_ispon.usuario usuario_solicitante ON usuario_solicitante.id = pedidos.id_usuario_solicitante
LEFT OUTER JOIN u573575673_ispon.usuario usuario_recebido ON usuario_recebido.id = pedidos.id_usuario_recebido
LEFT OUTER JOIN u573575673_ispon.usuario_imagem usu_img ON usu_img.id_usuario = usuario_solicitante.id
LEFT OUTER JOIN u573575673_ispon.imagem img ON img.id = usu_img.id_imagem

WHERE 1 = 1 
AND pedidos.id_usuario_solicitante = 14 
AND pedidos.id_pedido_forma_compra = 2
AND pedidos.is_ativo = true
ORDER BY pedidos.id DESC;



-- **************************************** -- 




SELECT 
pedido_produtos.id as id_pedido_produtos,
pedido_produtos.id_pedido,
pedido_produtos.id_produto,
pedido_produtos.vl_produto,
pedido_produtos.vl_frete,
produto.nu_codigo,
produto.no_produto,
produto.ds_produto,
produto.nu_estoque,

( select img.tx_path
from u573575673_ispon.produto_imagem prod_img
INNER JOIN u573575673_ispon.imagem img ON img.id = prod_img.id_imagem limit 1
) as tx_path 

FROM u573575673_ispon.pedido_produtos 
INNER JOIN u573575673_ispon.produto ON produto.id = pedido_produtos.id_produto
WHERE pedido_produtos.id_pedido = 124
ORDER BY pedido_produtos.vl_produto DESC;


-- **************************************** -- 



-- list patrocinadores
SELECT 
carteira.id AS id_pedido_carteira_financeira,
usu.id as id_usuario, 
usu.no_nome,
carteira.vl_sponsor_me,
img.id as id_imagem,
img.tx_path
FROM u573575673_ispon.pedido_carteira_financeira carteira 
INNER JOIN u573575673_ispon.usuario usu ON carteira.id_usuario_patrocinador = usu.id
LEFT OUTER JOIN u573575673_ispon.usuario_imagem usu_img ON usu_img.id_usuario = usu.id
LEFT OUTER JOIN u573575673_ispon.imagem img ON img.id = usu_img.id_imagem
WHERE carteira.id_pedido = 124;


-- **************************************** -- 




SELECT no_frete, CAST((nu_percente / 100) as DECIMAL(10,2)) as nu_percente
, true as is_frete
, pedido.dt_datetime
FROM u573575673_ispon.pedido_frete pedido
INNER JOIN u573575673_ispon.andamento_frete andamento ON andamento.id = pedido.id_andamento_frete
WHERE pedido.id_pedido = 124
ORDER BY pedido.dt_datetime DESC;






-- ********************************** -- -- ********************************** -- -- ********************************** -- 

SELECT * FROM u573575673_ispon.usuario_carteira;

SELECT * FROM u573575673_ispon.tipo_gasto;

SELECT * FROM u573575673_ispon.usuario_carteira_financeira;

SELECT * FROM u573575673_ispon.pagseguro_order_status;
SELECT * FROM u573575673_ispon.pagseguro_order_valor;
SELECT * FROM u573575673_ispon.pagseguro_order;
SELECT * FROM u573575673_ispon.pagseguro_order_items;


-- Pedidos Venda Direta + Adicao de grana.



------------------------------------------
-- Pedidos Venda Direta

SELECT * FROM u573575673_ispon.pedido_forma_compra;

SELECT 
	   pedidos.id,
       pedidos.id_pedido_forma_compra,
       pedidos.id_usuario_solicitante,
       pedidos.vl_total_compra,
       pedidos.vl_total_frete,
       pedidos.id_empresa,
       -- 2
       pedidos.is_ativo,
       pedidos.dt_datetime,
	   -- 3
       pedidos.id_usuario_recebido,
       pedidos.dt_recebido,
       pedidos.tx_justificativa
FROM u573575673_ispon.pedidos;


SELECT pedido_produtos.id,
    pedido_produtos.id_pedido,
    pedido_produtos.id_produto,
    pedido_produtos.vl_produto,
    pedido_produtos.vl_frete,
    pedido_produtos.dt_datetime
FROM u573575673_ispon.pedido_produtos;

