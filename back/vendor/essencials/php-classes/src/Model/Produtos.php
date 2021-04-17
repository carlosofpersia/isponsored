<?php

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Produtos extends Model {

    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        $this->_sql = ($sql != null) ? $sql: new Sql();
    }
    
    private static $_SQL_PRODUTO = " SELECT produto.id as id_produto, 
                                            produto.id_empresa,
                                            produto.id_usuario,
                                            produto.id_pedido_forma_compra,
                                            pedido_forma_compra.no_forma_compra,
                                            produto.id_tipo_produto,
                                            tipo_produto.no_tipo_produto,
                                            produto.nu_codigo,
                                            produto.no_produto,
                                            produto.nu_ncm,
                                            produto.nu_codigo_barras,
                                            produto.tx_resumo,
                                            produto.ds_produto,
                                            produto.vl_produto,
                                            produto.vl_promocional,
                                            produto.vl_frete,
                                            produto.vl_entrada_minima,
                                            produto.nu_estoque,
                                            produto.is_destaque,
                                            produto.nu_largura,
                                            produto.nu_altura,
                                            produto.nu_comprimento,
                                            produto.nu_peso,
                                            produto.tx_email_only_user,
                                            produto.is_ativo
                                       FROM produto 
                            LEFT OUTER JOIN pedido_forma_compra ON pedido_forma_compra.id = produto.id_pedido_forma_compra 
                            LEFT OUTER JOIN tipo_produto ON tipo_produto.id = produto.id_tipo_produto ";

    public static function listAll($numPagina = 0) {
        $query = self::$_SQL_PRODUTO . " WHERE produto.is_ativo = true ORDER BY produto.no_produto ASC LIMIT 10 OFFSET {$numPagina} ";
        $sql = new Sql();
        return $sql->select($query);
    }

    public static function get($id) {
        $sql = new Sql();
        $results = $sql->select("SELECT * FROM produtos WHERE id = :id", [
            ':id' => $id
        ]);
        $this->setData($results[0]);
    }

    public function getByCodBarras(string $nuCodigoBarras)
    {
        $query = self::$_SQL_PRODUTO . " WHERE produto.is_ativo = true AND produto.nu_codigo_barras = :nuCodigoBarras LIMIT 1 OFFSET 0; ";

        $results = $this->_sql->select($query, [':nuCodigoBarras' => $nuCodigoBarras]);
        return $results[0];
    }

    public static function listByEmpresa(int $cdEmpresa, int $cdUsuario = 0) {
        $query = self::$_SQL_PRODUTO;

        $sql = new Sql();
        $results = $sql->select(
                $query .= " WHERE produto.id_empresa = :cdEmpresa
                              AND ( produto.tx_email_only_user IN (
                                                SELECT tx_email 
                                                  FROM acesso_emails 
                                                WHERE id_usuario = :cdUsuario
                                                                    )
                                 OR produto.id_usuario = :cdUsuario
                                 OR produto.tx_email_only_user is null );
		          ", [':cdEmpresa' => $cdEmpresa
                            , ':cdUsuario' => $cdUsuario]);
        return $results;
    }

    
    public static function listAllByEmpresa(int $cdEmpresa) {
        $query = self::$_SQL_PRODUTO;

        $sql = new Sql();
        $results = $sql->select(
                $query .= " WHERE produto.id_empresa = :cdEmpresa;"
                         , [':cdEmpresa' => $cdEmpresa]);
        return $results;
    }
    
    public static function listByCategoria(int $cdCategoria) {
        $query = self::$_SQL_PRODUTO;
        $sql = new Sql();
        $results = $sql->select(
                $query .= " INNER JOIN produto_categoria pc ON pc.id_produto = produto.id
                              WHERE pc.id_categoria = :cdCategoria
                       ", [':cdCategoria' => $cdCategoria]);
        return $results;
    }


    public static function listByProdutoCategoria($cdProduto) {
        $query = " SELECT produto_categoria.id_produto
                        , produto_categoria.id_categoria
                        , categoria.no_categoria 
                     FROM produto_categoria 
               INNER JOIN categoria ON categoria.id = produto_categoria.id_categoria 
                    WHERE produto_categoria.id_produto = :cdProduto ";

        $sql = new Sql();
        $results = $sql->select($query, [':cdProduto' => $cdProduto]);
        return $results;
    }

    public function listByImagens($cdProduto)
    {
        $query = "SELECT produto_imagem.id as id_produto_imagem,
                         produto_imagem.id_produto
                       , produto_imagem.id_imagem
                       , produto_imagem.is_capa
                       , imagem.tx_path
                    FROM produto_imagem
              INNER JOIN imagem ON produto_imagem.id_imagem = imagem.id
                   WHERE produto_imagem.id_produto = :cdProduto; ";

        $results = $this->_sql->select($query, [':cdProduto' => $cdProduto]);
        return $results;
    }

    public function saveProduto ($arrProduto, $cdEmpresa, $cdUsuario)
    {
        try {

            $query = " INSERT INTO produto (id_empresa
                                          , id_usuario
                                          , id_pedido_forma_compra
                                          , id_tipo_produto
                                          , nu_codigo
                                          , no_produto
                                          , nu_ncm
                                          , nu_codigo_barras
                                          , tx_referencia
                                          , tx_resumo
                                          , ds_produto
                                          , vl_produto
                                          , vl_promocional
                                          , vl_frete
                                          , vl_entrada_minima
                                          , nu_largura
                                          , nu_altura
                                          , nu_comprimento
                                          , nu_peso
                                          , nu_estoque
                                          , is_destaque
                                          , tx_email_only_user
                                          , is_ativo 
                                    ) VALUES (
                                            :id_empresa
                                          , :id_usuario
                                          , :id_pedido_forma_compra
                                          , :id_tipo_produto
                                          , :nu_codigo
                                          , :no_produto
                                          , :nu_ncm
                                          , :nu_codigo_barras
                                          , :tx_referencia
                                          , :tx_resumo
                                          , :ds_produto
                                          , :vl_produto
                                          , :vl_promocional
                                          , :vl_frete
                                          , :vl_entrada_minima
                                          , :nu_largura
                                          , :nu_altura
                                          , :nu_comprimento
                                          , :nu_peso
                                          , :nu_estoque
                                          , :is_destaque
                                          , :tx_email_only_user
                                          , :is_ativo )";
            
            $id = $this->_sql->insert($query, [
                          ':id_empresa'             => (int) $cdEmpresa
                        , ':id_usuario'             => (int) $cdUsuario
                        , ':id_pedido_forma_compra' => (int) $arrProduto['cdPedidoFormaCompra']
                        , ':id_tipo_produto'        => (int) $arrProduto['cdTipoProduto']
                        , ':nu_codigo'              => $arrProduto['cdProduto']
                        , ':no_produto'             => $arrProduto['noProduto']
                        , ':nu_ncm'                 => $arrProduto['nuNcm']
                        , ':nu_codigo_barras'       => $arrProduto['nuCodigoBarras']
                        , ':tx_referencia'          => $arrProduto['cdProduto']
                        , ':tx_resumo'              => $arrProduto['txResumo']
                        , ':ds_produto'             => $arrProduto['txDescricao']
                        , ':vl_produto'             => $arrProduto['vlProduto']
                        , ':vl_promocional'         => $arrProduto['vlPromocional']
                        , ':vl_frete'               => $arrProduto['vlFrete']
                        , ':vl_entrada_minima'      => $arrProduto['vlEntradaMinima']
                        , ':nu_largura'             => 0
                        , ':nu_altura'              => 0
                        , ':nu_comprimento'         => 0
                        , ':nu_peso'                => 0
                        , ':nu_estoque'             => (int) $arrProduto['nuEstoque']
                        , ':is_destaque'            => $arrProduto['isDestaque']
                        , ':tx_email_only_user'     => $arrProduto['txEmailOnlyUser']
                        , ':is_ativo'               => $arrProduto['isAtivo']
            ]);
            return $id;
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function saveProdutoCategoria ($cdProduto, $cdCategoria) {
        try {
            $query = " INSERT INTO produto_categoria (id_produto, id_categoria, dt_datetime) VALUES (:cdProduto, :cdCategoria, CURRENT_TIMESTAMP())";
            $this->_sql->query($query, [
                          ':cdProduto'   => (int) $cdProduto
                        , ':cdCategoria' => (int) $cdCategoria
            ]);
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function saveProdutoImagem ($cdProduto, $extensao, $pathFull, $isPhotoCapa) {

        try {

            $imagem = new Imagem($this->_sql);
            $cdImagem = $imagem->saveImage($extensao, $pathFull);

            $query = " INSERT INTO produto_imagem (id_produto, id_imagem, is_capa) VALUES (:id_produto, :id_imagem, :is_capa) ";
            $id = $this->_sql->insert($query, [
                          ':id_produto'   => (int) $cdProduto
                        , ':id_imagem' => (int) $cdImagem
                        , ':is_capa' => $isPhotoCapa ? 1 : 0
            ]);
            return $cdImagem;
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }        
    }

    public function updateProduto ($objProduto) {

        try {
            /*
            $imagem = new Imagem($this->_sql);
            $cdImagem = $imagem->saveImage($extensao, $pathFull);
            */

            $query = " UPDATE produto SET id_empresa = :cdEmpresa
                                        , id_usuario = :cdUsuario
                                        , id_pedido_forma_compra = :cdPedidoFormaCompra
                                        , id_tipo_produto = :cdTipoProduto
                                        , nu_codigo = :nuCodigo
                                        , no_produto = :noProduto
                                        , nu_ncm = :nuNcm
                                        , nu_codigo_barras = :nuCodigoBarras
                                        , tx_referencia = :nuCodigo
                                        , tx_resumo = :txResumo
                                        , ds_produto = :txDescricao
                                        , vl_produto = :vlProduto
                                        , vl_promocional = :vlPromocional
                                        , vl_frete = :vlFrete
                                        , vl_entrada_minima = :vlEntradaMinima
                                        , nu_largura = :nuLargura
                                        , nu_altura = :nuAltura
                                        , nu_comprimento = :nuComprimento
                                        , nu_peso = :nuPeso
                                        , nu_estoque = :nuEstoque
                                        , is_destaque = :isDestaque
                                        , tx_email_only_user = :txEmailOnlyUser
                                        , is_ativo = :isAtivo
                                        , dt_datetime = CURRENT_TIMESTAMP()
                                    WHERE 1=1
                                      AND id = :cdProduto ";

            $this->_sql->query($query, [
                      ':cdProduto'   => (int) $objProduto->cdProduto
                    , ':cdEmpresa' => (int) $objProduto->cdEmpresa
                    , ':cdUsuario' => (int) $objProduto->cdUsuario
                    , ':isAtivo' => $objProduto->isAtivo
                    , ':isDestaque' => $objProduto->isDestaque
                    , ':nuEstoque' => (int) $objProduto->nuEstoque
                    , ':nuPeso' => (int) $objProduto->nuPeso
                    , ':nuComprimento' => (int) $objProduto->nuComprimento
                    , ':nuAltura' => (int) $objProduto->nuAltura
                    , ':nuLargura' => (int) $objProduto->nuLargura
                    , ':txDescricao' => $objProduto->txDescricao
                    , ':txResumo' => $objProduto->txResumo
                    , ':nuCodigo' => $objProduto->nuCodigo
                    , ':noProduto' => $objProduto->noProduto
                    , ':nuNcm' => $objProduto->nuNcm
                    , ':nuCodigoBarras' => $objProduto->nuCodigoBarras
                    , ':cdPedidoFormaCompra' => (int) $objProduto->cdPedidoFormaCompra
                    , ':cdTipoProduto' => (int) $objProduto->cdTipoProduto
                    , ':vlProduto' => (float) $objProduto->vlProduto
                    , ':vlPromocional' => (float) $objProduto->vlPromocional
                    , ':vlFrete' => (float) $objProduto->vlFrete
                    , ':vlEntradaMinima' => (float) $objProduto->vlEntradaMinima
                    , ':txEmailOnlyUser' => $objProduto->txEmailOnlyUser
                ]);

        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }        
    }

    public function deleteProdutoCategoria ($cdProduto) {
        try {
            $query = " DELETE FROM produto_categoria WHERE id_produto = :cdProduto ";
            $this->_sql->query($query, [
                ':cdProduto' => (int) $cdProduto
            ]);
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function updateImagemPhotoCapa ($cdProduto, $cdImagem) {
        try {
            $query = " UPDATE produto_imagem SET is_capa = 0 
                        WHERE id_produto = :cdProduto ";
            $this->_sql->query($query, [
                ':cdProduto' => (int) $cdProduto
            ]);
            $queryImagem = " UPDATE produto_imagem SET is_capa = 1 
                              WHERE id_produto = :cdProduto
                                AND id_imagem = :cdImagem ";

            $this->_sql->query($queryImagem, [
                ':cdProduto' => (int) $cdProduto,
                ':cdImagem' => (int) $cdImagem
            ]);
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function deleteProdutoImagem ($cdProduto, $cdImagem) {
        try {
            $query = " DELETE FROM produto_imagem 
                             WHERE id_produto = :cdProduto
                               AND id_imagem = :cdImagem ";
            $this->_sql->query($query, [
                ':cdProduto' => (int) $cdProduto,
                ':cdImagem' => (int) $cdImagem
            ]);

            $imagem = new Imagem($this->_sql);
            $imagem->excluirImage($cdImagem);

        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function deleteProduto ($cdEmpresa, $cdProduto) {
        try {
            $query = " DELETE FROM produto 
                             WHERE id_empresa = :cdEmpresa
                               AND id = :cdProduto 
                               AND is_ativo = 0; ";

            $this->_sql->query($query, [
                ':cdEmpresa' => (int) $cdEmpresa,
                ':cdProduto' => (int) $cdProduto
            ]);
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public static function listTipoProduto(int $cdEmpresa) {

        $query = " SELECT tipo_produto.id as id_tipo_produto
                       , tipo_produto.no_tipo_produto
                    FROM tipo_produto
              INNER JOIN empresa_tipo_produto ON (empresa_tipo_produto.id_tipo_produto = tipo_produto.id)
                   WHERE empresa_tipo_produto.id_empresa = :cdEmpresa; ";
        $sql = new Sql();
        $results = $sql->select($query, [':cdEmpresa' => $cdEmpresa]);
        return $results;
    }

    public function listPedidoProduto(int $cdProduto)
    {
        $query = " SELECT id_pedido, id_produto 
                     FROM pedido_produtos 
                    WHERE id_produto = :cdProduto; ";
        $results = $this->_sql->select($query, [':cdProduto' => $cdProduto]);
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
