<?php

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Pedidos extends Model {

    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    const PEDIDO_FORMA_COMPRA_LOJA = 1;
    const PEDIDO_FORMA_COMPRA_SPONSORME = 2;
    const PEDIDO_FORMA_COMPRA_BARCODE = 4;

    private $_sql;

    public function __construct($sql = null) {
        $this->_sql = new Sql();
    }

    public static function listAll() {
        $sql = new Sql();
        $results = $sql->select(" SELECT pedidos.id as id_pedido
                                       , id_usuario_solicitante
                                       , usuario.no_nome
                                       , imagem.tx_path
                                       , id_usuario_recebido
                                       , dt_recebido
                                       , tx_justificativa
                                       , pedidos.dt_datetime
                                    FROM pedidos
                              INNER JOIN usuario ON usuario.id = id_usuario_solicitante
                              INNER JOIN imagem ON imagem.id = usuario.id_imagem
                                   WHERE pedidos.is_ativo = true
                              ", []);
        return $results;
    }

    public function listByUsuario(int $cdUsuario, array $arrPedidoFormaCompra) {
        
        $strPedidoFormaCompra = implode(",", array_map('intval', $arrPedidoFormaCompra));
    
        $query = " 

              SELECT pedidos.id as id_pedido
                   , pedidos.id_pedido_forma_compra as id_forma_compra
                   , pedido_forma_compra.no_forma_compra
                   , pedidos.id_usuario_solicitante
                   , usuario_solicitante.no_nome as no_usuario_solicitante

, (SELECT img.tx_path FROM usuario_imagem usu_img
LEFT OUTER JOIN imagem img ON img.id = usu_img.id_imagem
WHERE usu_img.id_usuario = pedidos.id_usuario_solicitante 
ORDER BY usu_img.dt_datetime ASC 
LIMIT 1) as tx_path_usuario

                   , pedidos.id_empresa
                   , pedidos.vl_total_compra
                   , pedidos.vl_total_frete
                   , ( SELECT SUM(carteira.vl_sponsor_me) 
                         FROM pedido_carteira_financeira carteira 
                        WHERE carteira.id_pedido = pedidos.id ) as vl_total_patrocinado
                   , CAST((( ( SELECT SUM(carteira.vl_sponsor_me) 
                                 FROM pedido_carteira_financeira carteira 
                                WHERE carteira.id_pedido = pedidos.id) * 100) / (pedidos.vl_total_compra + pedidos.vl_total_frete) ) as DECIMAL(10,2)) as nu_percente_total_patrocinado
                   , pedidos.is_ativo
                   , pedidos.dt_datetime
                   , (SELECT CAST((nu_percente / 100) as DECIMAL(10,2)) 
                        FROM pedido_frete pedido 
                  INNER JOIN andamento_frete andamento ON andamento.id = pedido.id_andamento_frete
                       WHERE pedido.id_pedido = pedidos.id
                    ORDER BY pedido.dt_datetime DESC 
                       LIMIT 1) AS nu_percente_frete
                   , pedidos.id_usuario_recebido
                   , usuario_recebido.no_nome as no_usuario_recebido
                   , pedidos.dt_recebido
                   , pedidos.tx_justificativa
                FROM pedidos 
          INNER JOIN pedido_forma_compra ON pedido_forma_compra.id = pedidos.id_pedido_forma_compra
          INNER JOIN usuario usuario_solicitante ON usuario_solicitante.id = pedidos.id_usuario_solicitante
     LEFT OUTER JOIN usuario usuario_recebido ON usuario_recebido.id = pedidos.id_usuario_recebido
               WHERE 1 = 1 
                 AND pedidos.id_usuario_solicitante = :cdUsuario
                 AND pedidos.id_pedido_forma_compra IN ({$strPedidoFormaCompra})
                 AND pedidos.is_ativo = 1
            ORDER BY pedidos.id DESC; ";

        $results = $this->_sql->select($query, [':cdUsuario' => $cdUsuario]);

        return $results;
    }
    
    public function listByOthersUsuario($objData, int $cdPedidoFormaCompra) {
        
        $query = " 

              SELECT pedidos.id as id_pedido
                   , pedidos.id_pedido_forma_compra as id_forma_compra
                   , pedido_forma_compra.no_forma_compra
                   , pedidos.id_usuario_solicitante
                   , usuario_solicitante.no_nome as no_usuario_solicitante

, (SELECT img.tx_path FROM usuario_imagem usu_img
LEFT OUTER JOIN imagem img ON img.id = usu_img.id_imagem
WHERE usu_img.id_usuario = pedidos.id_usuario_solicitante 
ORDER BY usu_img.dt_datetime ASC 
LIMIT 1) as tx_path_usuario

                   , pedidos.id_empresa
                   , pedidos.vl_total_compra
                   , pedidos.vl_total_frete
                   , ( SELECT SUM(carteira.vl_sponsor_me) 
                         FROM pedido_carteira_financeira carteira 
                        WHERE carteira.id_pedido = pedidos.id ) as vl_total_patrocinado
                   , CAST((( ( SELECT SUM(carteira.vl_sponsor_me) 
                                 FROM pedido_carteira_financeira carteira 
                                WHERE carteira.id_pedido = pedidos.id) * 100) / (pedidos.vl_total_compra + pedidos.vl_total_frete) ) as DECIMAL(10,2)) as nu_percente_total_patrocinado
                   , pedidos.is_ativo
                   , pedidos.dt_datetime
                   , (SELECT CAST((nu_percente / 100) as DECIMAL(10,2)) 
                        FROM pedido_frete pedido 
                  INNER JOIN andamento_frete andamento ON andamento.id = pedido.id_andamento_frete
                       WHERE pedido.id_pedido = pedidos.id
                    ORDER BY pedido.dt_datetime DESC 
                       LIMIT 1) AS nu_percente_frete
                   , pedidos.id_usuario_recebido
                   , usuario_recebido.no_nome as no_usuario_recebido
                   , pedidos.dt_recebido
                   , pedidos.tx_justificativa
                   , SQRT(POW((69.1 * (endereco.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (endereco.tx_longitude - :txLongitude)), 2)) AS distance 
                FROM pedidos 
          INNER JOIN pedido_forma_compra ON pedido_forma_compra.id = pedidos.id_pedido_forma_compra
          INNER JOIN usuario usuario_solicitante ON usuario_solicitante.id = pedidos.id_usuario_solicitante
     LEFT OUTER JOIN usuario usuario_recebido ON usuario_recebido.id = pedidos.id_usuario_recebido
     LEFT OUTER JOIN endereco AS endereco ON endereco.id_usuario = usuario_solicitante.id
               WHERE 1 = 1 
                 AND pedidos.id_usuario_solicitante != :cdUsuario
                 AND pedidos.id_pedido_forma_compra = :cdPedidoFormaCompra
                 AND pedidos.is_ativo = true
              HAVING nu_percente_total_patrocinado < 100 
            ORDER BY distance ASC, pedidos.id DESC; ";

        $results = $this->_sql->select($query, [
            ':cdUsuario' => $objData->cdUsuario
                , ':txLatitude' => $objData->txEnderecoLatitude
                , ':txLongitude' => $objData->txEnderecoLongitude
                , ':cdPedidoFormaCompra' => $cdPedidoFormaCompra]);
        return $results;
    }
    
    public function getByPedido(int $cdPedido) {

        $query = " 

              SELECT pedidos.id as id_pedido
                   , pedidos.id_pedido_forma_compra as id_forma_compra
                   , pedido_forma_compra.no_forma_compra
                   , pedidos.id_usuario_solicitante
                   , usuario_solicitante.no_nome as no_usuario_solicitante

, (SELECT img.tx_path FROM usuario_imagem usu_img
LEFT OUTER JOIN imagem img ON img.id = usu_img.id_imagem
WHERE usu_img.id_usuario = pedidos.id_usuario_solicitante 
ORDER BY usu_img.dt_datetime ASC 
LIMIT 1) as tx_path_usuario

                   , pedidos.id_empresa
                   , pedidos.vl_total_compra
                   , pedidos.vl_total_frete
                   , ( SELECT SUM(carteira.vl_sponsor_me) 
                         FROM pedido_carteira_financeira carteira 
                        WHERE carteira.id_pedido = pedidos.id ) as vl_total_patrocinado
                   , CAST((( ( SELECT SUM(carteira.vl_sponsor_me) 
                                 FROM pedido_carteira_financeira carteira 
                                WHERE carteira.id_pedido = pedidos.id) * 100) / (pedidos.vl_total_compra + pedidos.vl_total_frete) ) as DECIMAL(10,2)) as nu_percente_total_patrocinado
                   , pedidos.is_ativo
                   , pedidos.dt_datetime
                   , (SELECT CAST((nu_percente / 100) as DECIMAL(10,2)) 
                        FROM pedido_frete pedido 
                  INNER JOIN andamento_frete andamento ON andamento.id = pedido.id_andamento_frete
                       WHERE pedido.id_pedido = pedidos.id
                    ORDER BY pedido.dt_datetime DESC 
                       LIMIT 1) AS nu_percente_frete
                   , pedidos.id_usuario_recebido
                   , usuario_recebido.no_nome as no_usuario_recebido
                   , pedidos.dt_recebido
                   , pedidos.tx_justificativa
                FROM pedidos 
          INNER JOIN pedido_forma_compra ON pedido_forma_compra.id = pedidos.id_pedido_forma_compra
          INNER JOIN usuario usuario_solicitante ON usuario_solicitante.id = pedidos.id_usuario_solicitante
     LEFT OUTER JOIN usuario usuario_recebido ON usuario_recebido.id = pedidos.id_usuario_recebido
               WHERE 1 = 1 
                 AND pedidos.id = :cdPedido
                 AND pedidos.is_ativo = true
            ORDER BY pedidos.id DESC; ";

        $results = $this->_sql->select($query, [':cdPedido' => $cdPedido]);
        return $results;
    }

    public static function hasPedido(int $cdUsuario) {
        $sql = new Sql();
        $results = $sql->select("
                                  SELECT CASE WHEN COUNT(pedidos.id) > 0 
                                              THEN COUNT(pedidos.id) 
                                              ELSE 0 
                                               END AS has_pedido 
                                    FROM pedidos
                              INNER JOIN status on id_status = status.id
                                   WHERE pedidos.is_ativo = true
                                     AND status.cd_status != 3
                                     AND pedidos.id_usuario_solicitante = :cdUsuario
                              ", [':cdUsuario' => $cdUsuario]);
        return $results;
    }

    public function listProdutos(int $cdPedido) {
        $query = " SELECT pedido_produtos.id as id_pedido_produtos
                        , pedido_produtos.id_pedido
                        , pedido_produtos.id_produto
                        , pedido_produtos.vl_produto
                        , pedido_produtos.vl_frete
                        , produto.id_tipo_produto
                        , produto.nu_codigo
                        , produto.no_produto
                        , produto.ds_produto
                        , produto.nu_estoque
                        , (SELECT img.tx_path FROM produto_imagem prod_img 
                       INNER JOIN imagem img ON img.id = prod_img.id_imagem 
                            WHERE prod_img.id_produto = produto.id
                         ORDER BY prod_img.dt_datetime ASC 
                            LIMIT 1) as tx_path_produto 
                     FROM pedido_produtos
               INNER JOIN produto ON produto.id = pedido_produtos.id_produto
                    WHERE pedido_produtos.id_pedido = :cdPedido
                 ORDER BY pedido_produtos.vl_produto DESC; ";

        $results = $this->_sql->select($query, [':cdPedido' => $cdPedido]);
        return $results;
    }

    
    public function getByPedidoCarteiraFinanceira(int $cdPedidoCarteiraFinanceira) {
        $query = " SELECT carteira.id AS id_pedido_carteira_financeira
                        , usu.id as id_usuario
                        , usu.no_nome
                        , carteira.vl_sponsor_me

, (SELECT img.tx_path FROM usuario_imagem usu_img
LEFT OUTER JOIN imagem img ON img.id = usu_img.id_imagem
WHERE usu_img.id_usuario = carteira.id_usuario_patrocinador 
ORDER BY usu_img.dt_datetime ASC 
LIMIT 1) as tx_path_usuario

                     FROM pedido_carteira_financeira carteira
               INNER JOIN usuario usu ON carteira.id_usuario_patrocinador = usu.id
                    WHERE carteira.id = :cdPedidoCarteiraFinanceira
                 ORDER BY carteira.dt_datetime DESC;";

        $results = $this->_sql->select($query, [':cdPedidoCarteiraFinanceira' => $cdPedidoCarteiraFinanceira]);
        return $results;
    }
    
    public function listPatrocinadores(int $cdPedido) {
        $query = " SELECT carteira.id AS id_pedido_carteira_financeira
                        , usu.id as id_usuario
                        , usu.no_nome
                        , carteira.vl_sponsor_me

, (SELECT img.tx_path FROM usuario_imagem usu_img
LEFT OUTER JOIN imagem img ON img.id = usu_img.id_imagem
WHERE usu_img.id_usuario = carteira.id_usuario_patrocinador
ORDER BY usu_img.dt_datetime ASC 
LIMIT 1) as tx_path_patrocinador

                     FROM pedido_carteira_financeira carteira
               INNER JOIN usuario usu ON carteira.id_usuario_patrocinador = usu.id
                    WHERE carteira.id_pedido = :cdPedido
                 ORDER BY carteira.dt_datetime DESC;";

        $results = $this->_sql->select($query, [':cdPedido' => $cdPedido]);
        return $results;
    }


    public function listAndamentoFrete(int $cdPedido) {
        $query = " SELECT pedido.id_pedido
                        , pedido.dt_datetime
                        , no_frete
                        , CAST((nu_percente / 100) as DECIMAL(10,2)) as nu_percente
                     FROM pedido_frete pedido
               INNER JOIN andamento_frete andamento ON andamento.id = pedido.id_andamento_frete
                    WHERE pedido.id_pedido = :cdPedido
                 ORDER BY pedido.dt_datetime DESC
                  LIMIT 1;";

        $results = $this->_sql->select($query, [':cdPedido' => $cdPedido]);
        return $results;
    }

    public function savePedido($data) {
        $query = " INSERT INTO pedidos ( id_pedido_forma_compra
                                       , id_usuario_solicitante
                                       , vl_total_compra
                                       , vl_total_frete
                                       , id_empresa
                                       , is_termo_aceite
                                       , nu_cnpj_cpf_notafiscal
                                       , is_ativo
                                       , dt_datetime
                                    ) values (
                                         :cdPedidoFormaCompra
                                       , :cdUsuarioSolicitante
                                       , :vlTotalCompra
                                       , :vlTotalFrete
                                       , :cdEmpresa
                                       , :isTermoAceite
                                       , :nuCnpjCpfNotaFiscal
                                       , 1
                                       , CURRENT_TIMESTAMP()); ";

        $cdPedido = (int) $this->_sql->insert($query, [
                    ':cdPedidoFormaCompra' => $data->cdPedidoFormaCompra
                    , ':cdUsuarioSolicitante' => $data->cdUsuarioSolicitante
                    , ':vlTotalCompra' => $data->vlTotalCompra
                    , ':vlTotalFrete' => $data->vlTotalFrete
                    , ':cdEmpresa' => $data->cdEmpresa
                    , ':isTermoAceite' => $data->isTermoAceite
                    , ':nuCnpjCpfNotaFiscal' => $data->nuCnpjCpfNotaFiscal
                
        ]);
        return $cdPedido;
    }

    public function savePedidoProdutos($data) {
        $query = " INSERT INTO pedido_produtos ( id_pedido
                                               , id_produto
                                               , vl_produto
                                               , vl_frete
                                               , dt_datetime
                                      ) values (
                                               :cdPedido
                                             , :cdProduto
                                             , :vlProduto
                                             , :vlFrete
                                             , CURRENT_TIMESTAMP()); ";

        $cdPedidoProduto = $this->_sql->insert($query, [
            ':cdPedido' => $data->cdPedido
            , ':cdProduto' => $data->cdProduto
            , ':vlProduto' => $data->vlProduto
            , ':vlFrete' => $data->vlFrete
        ]);
        return $cdPedidoProduto;
    }

    public function savePedidoCarteiraFinanceira($data) {
        $query = " INSERT INTO pedido_carteira_financeira ( id_pedido
                                                          , id_usuario_patrocinador
                                                          , vl_sponsor_me
                                                          , dt_datetime
                                      ) values (
                                               :cdPedido
                                             , :cdUsuarioPatrocinador
                                             , :vlSponsorMe
                                             , CURRENT_TIMESTAMP()); ";

        $cdPedidoProduto = $this->_sql->insert($query, [
            ':cdPedido' => $data->cdPedido
            , ':cdUsuarioPatrocinador' => $data->cdUsuarioPatrocinador
            , ':vlSponsorMe' => $data->vlSponsorMe
        ]);

        return $cdPedidoProduto;
    }

    public function updatePedidoRecebido($data) {
        $query = " UPDATE pedidos SET id_usuario_recebido = :cdUsuario
                                    , dt_recebido = :dtRecebido
                                    , tx_justificativa = :txJustificativa
                                WHERE id = :cdPedido";

        $this->_sql->query($query, [':cdPedido' => $data->cdPedido
            , ':cdUsuario' => $data->cdUsuario
            , ':dtRecebido' => $data->dtRecebido
            , ':txJustificativa' => $data->txJustificativa]);
    }

    public function saveSponsorMe($data) {
        $query = " INSERT INTO pedido_carteira_financeira (id_pedido
            , id_usuario_patrocinador
            , vl_sponsor_me
            , dt_datetime 
            ) VALUES (:cdPedido
                    , :cdUsuario
                    , :vlSponsorMe
                    , CURRENT_TIMESTAMP() )";

        $id = $this->_sql->insert($query, [':cdPedido' => $data->cdPedido
                , ':cdUsuario' => $data->cdUsuario
                , ':vlSponsorMe' => $data->vlSponsorMe]);
        return $id;
    }
    
    public function updateUsuarioEmpresaFinalizado($data) {
        $query = " UPDATE pedidos SET id_usuario_empresa_finalizado = :cdUsuarioEmpresaFinalizado
                                    , dt_usuario_empresa_finalizado = CURRENT_TIMESTAMP()
                                    , tx_usuario_empresa_finalizado = :txUsuarioEmpresaFinalizado
                                WHERE id = :cdPedido";

        $this->_sql->query($query, [':cdPedido' => (int) $data->cdPedido
            , ':cdUsuarioEmpresaFinalizado' => (int) $data->cdUsuarioEmpresaFinalizado
            , ':txUsuarioEmpresaFinalizado' => $data->txUsuarioEmpresaFinalizado]);
    }

    public function deletePedido($cdPedido) {
        $query = "DELETE FROM pedido_produtos WHERE id_pedido = :cdPedido;
                  DELETE FROM pedido_carteira_financeira WHERE id_pedido = :cdPedido;
                  DELETE FROM pedido_frete WHERE id_pedido = :cdPedido;
                  DELETE FROM picos WHERE id_pedido = :cdPedido;
                  DELETE FROM pedidos WHERE id = :cdPedido;";

        $this->_sql->query($query, [':cdPedido' => $cdPedido]);
    }

    public function addPedidoAndamentoFrete($data)
    {
        $query = "INSERT INTO pedido_frete (id_pedido
                                          , id_andamento_frete
                                          ) VALUES (
                                          :cdPedido
                                        , :cdAndamentoFrete);";

        $id = $this->_sql->insert($query, [':cdPedido' => $data->cdPedido
                                         , ':cdAndamentoFrete' => $data->cdAndamentoFrete]);
        return $id;
    }

    public function updatePedidoAndamentoFrete($data) {
        //pedido_frete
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
