<?php
namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Endereco extends Model {

    public static function listAll() {
        $sql = new Sql();
        return $sql->select("");
    }

    public function get($id) {
        $sql = new Sql();
        $results = $sql->select("SELECT * FROM produtos WHERE id = :id", [
            ':id' => $id
        ]);
        $this->setData($results[0]);
    }

    private static $_SQL_PRODUTO = "SELECT produto.id as id_produto, 
                                           produto.nu_codigo,
                                           produto.no_produto,
                                           produto.nu_ncm,
                                           produto.nu_codigo_barras,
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
                           LEFT OUTER JOIN imagem ON produto.id_imagem = imagem.id";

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
