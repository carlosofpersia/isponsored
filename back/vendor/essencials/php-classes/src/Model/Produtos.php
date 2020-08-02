<?php

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Produtos extends Model {
    /*
      INSERT INTO produto(id, id_empresa, id_usuario, id_imagem, nu_codigo, no_produto, nu_ncm, nu_codigo_barras, tx_referencia, tx_resumo, ds_produto, vl_produto, vl_promocional, vl_frete, largura, altura, comprimento, nu_peso, is_destaque, is_estoque, is_ativo, dt_datetime) VALUES ([value-1],[value-2],[value-3],[value-4],[value-5],[value-6],[value-7],[value-8],[value-9],[value-10],[value-11],[value-12],[value-13],[value-14],[value-15],[value-16],[value-17],[value-18],[value-19],[value-20],[value-21],[value-22])
     */

    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        $this->_sql = new Sql();
    }
    
    private static $_SQL_PRODUTO = " SELECT produto.id as id_produto, 
                                            produto.id_empresa,
                                            produto.id_usuario,
                                            produto.id_pedido_forma_compra,
                                            produto.nu_codigo,
                                            produto.no_produto,
                                            produto.tx_resumo,
                                            produto.ds_produto,
                                            produto.vl_produto,
                                            produto.vl_promocional,
                                            produto.vl_frete,
                                            produto.nu_estoque,
                                            produto.is_destaque,
                                            produto.nu_largura,
                                            produto.nu_altura,
                                            produto.nu_comprimento,
                                            produto.nu_peso,
                                            produto.is_ativo,
                                            pedido_forma_compra.no_forma_compra
                                       FROM produto 
                            LEFT OUTER JOIN pedido_forma_compra ON pedido_forma_compra.id = produto.id_pedido_forma_compra ";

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

    public static function listByEmpresa(int $cdEmpresa) {
        $query = self::$_SQL_PRODUTO;

        $sql = new Sql();
        $results = $sql->select(
                $query .= " WHERE produto.id_empresa = :cdEmpresa
		          ", [':cdEmpresa' => $cdEmpresa]);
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


    public static function listByProdutoCategoria(int $cdProduto) {
        $query = " SELECT produto_categoria.id_produto
                        , produto_categoria.id_categoria
                        , categoria.no_categoria 
                     FROM produto_categoria 
               INNER JOIN categoria 
                                ON categoria.id = produto_categoria.id_categoria 
                    WHERE produto_categoria.id_produto = :cdProduto ";

        $sql = new Sql();
        $results = $sql->select($query, [':cdProduto' => $cdProduto]);
        return $results;
    }

    public static function listByImagens(int $cdProduto) {
        $query = "SELECT produto_imagem.id as id_produto_imagem,
                         produto_imagem.id_produto
                       , produto_imagem.id_imagem
                       , produto_imagem.is_capa
                       , imagem.tx_path
                    FROM produto_imagem
              INNER JOIN imagem ON produto_imagem.id_imagem = imagem.id";

        $sql = new Sql();
        $results = $sql->select(
                $query .= " WHERE produto_imagem.id_produto = :cdProduto
		          ", [':cdProduto' => $cdProduto]);
        return $results;
    }

    public function saveProduto ($arrProduto, $cdEmpresa, $cdUsuario)
    {
        try {

            $query = " INSERT INTO produto (id_empresa
                                          , id_usuario
                                          , id_pedido_forma_compra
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
                                          , nu_largura
                                          , nu_altura
                                          , nu_comprimento
                                          , nu_peso
                                          , nu_estoque
                                          , is_destaque
                                          , is_ativo 
                                    ) VALUES (
                                            :id_empresa
                                          , :id_usuario
                                          , :id_pedido_forma_compra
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
                                          , :nu_largura
                                          , :nu_altura
                                          , :nu_comprimento
                                          , :nu_peso
                                          , :nu_estoque
                                          , :is_destaque
                                          , :is_ativo )";
            
            $id = $this->_sql->insert($query, [
                          ':id_empresa'             => (int) $cdEmpresa
                        , ':id_usuario'             => (int) $cdUsuario
                        , ':id_pedido_forma_compra' => $arrProduto['cdPedidoFormaCompra']
                        , ':nu_codigo'              => $arrProduto['cdProduto']
                        , ':no_produto'             => $arrProduto['noProduto']
                        , ':nu_ncm'                 => ''
                        , ':nu_codigo_barras'       => ''
                        , ':tx_referencia'          => $arrProduto['cdProduto']
                        , ':tx_resumo'              => $arrProduto['txResumo']
                        , ':ds_produto'             => $arrProduto['txDescricao']
                        , ':vl_produto'             => $arrProduto['vlProduto']
                        , ':vl_promocional'         => $arrProduto['vlPromocional']
                        , ':vl_frete'               => $arrProduto['vlFrete']
                        , ':nu_largura'             => 0
                        , ':nu_altura'              => 0
                        , ':nu_comprimento'         => 0
                        , ':nu_peso'                => 0
                        , ':nu_estoque'             => (int) $arrProduto['nuEstoque']
                        , ':is_destaque'            => $arrProduto['isDestaque'] ? 1: 0
                        , ':is_ativo'               => $arrProduto['isAtivo']
            ]);
            return $id;
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function saveProdutoCategoria ($cdProduto, $cdCategoria) {
        try {
            $query = " INSERT INTO produto_categoria (id_produto, id_categoria) VALUES (:id_produto, :id_categoria)";
            $id = $this->_sql->insert($query, [
                          ':id_produto'   => (int) $cdProduto
                        , ':id_categoria' => (int) $cdCategoria
            ]);
            return ['cdProduto'=>$cdProduto, 'cdCategoria'=>$cdCategoria];
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function saveProdutoImagem ($cdProduto, $cdEmpresa, $extensao, $pathFull, $isPhotoCapa) {

        try {
            
            $imagem = new Imagem($this->_sql);
            $cdImagem = $imagem->saveImage($extensao, $pathFull);

            $query = " INSERT INTO produto_imagem (id_produto, id_imagem, is_capa) VALUES (:id_produto, :id_imagem, :is_capa) ";
            $id = $this->_sql->insert($query, [
                          ':id_produto'   => (int) $cdProduto
                        , ':id_imagem' => (int) $cdImagem
                        , ':is_capa' => $isPhotoCapa ? 1 : 0
            ]);
            return $id;
        } catch (\Exception $ex) {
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
