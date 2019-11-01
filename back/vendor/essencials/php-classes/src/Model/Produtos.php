<?php

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Produtos extends Model {
    /*
      INSERT INTO `produto`(`id`, `id_empresa`, `id_usuario`, `id_imagem`, `nu_codigo`, `no_produto`, `nu_ncm`, `nu_codigo_barras`, `tx_referencia`, `tx_resumo`, `ds_produto`, `vl_produto`, `vl_promocional`, `vl_frete`, `largura`, `altura`, `comprimento`, `nu_peso`, `nu_destaque`, `is_estoque`, `is_ativo`, `dt_datetime`) VALUES ([value-1],[value-2],[value-3],[value-4],[value-5],[value-6],[value-7],[value-8],[value-9],[value-10],[value-11],[value-12],[value-13],[value-14],[value-15],[value-16],[value-17],[value-18],[value-19],[value-20],[value-21],[value-22])
     */

    
    
    private static $_SQL_PRODUTO = " SELECT produto.id as id_produto, 
                                            produto.nu_codigo,
                                            produto.no_produto,
                                            produto.tx_resumo,
                                            produto.ds_produto,
                                            produto.vl_produto,
                                            produto.vl_promocional,
                                            produto.vl_frete,
                                            produto.is_estoque,
                                            produto.is_ativo,
                                            imagem.tx_path, 
                                            imagem.tx_extensao
                                       FROM produto
                            LEFT OUTER JOIN imagem ON produto.id_imagem = imagem.id ";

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

}
