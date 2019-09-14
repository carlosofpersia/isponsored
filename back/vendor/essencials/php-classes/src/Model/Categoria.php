<?php

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Categoria extends Model {

    public static function listProdutos(int $cdCategoria) {
        $sql = new Sql();
        $results = $sql->select("SELECT  produto.id as id_produto, 
                                         produto.nu_codigo,
                                         produto.no_produto,
                                         produto.nu_ncm,
                                         produto.nu_codigo_barras,
                                         produto.tx_resumo,
                                         produto.ds_produto,
                                         produto.vl_produto,
                                         produto.is_ativo,
                                         imagem.tx_path, 
                                         imagem.tx_extensao
	                            FROM produto
                              INNER JOIN produto_categoria pc ON pc.id_produto = produto.id
                         LEFT OUTER JOIN imagem ON produto.id_imagem = imagem.id
                                   WHERE pc.id_categoria = :cdCategoria
                                   ", [':cdCategoria' => $cdCategoria]);
        return $results;
    }

    /*
      public function get($id)
      {
      $sql = new Sql();
      $results = $sql->select("SELECT * FROM produtos WHERE id = :id", [
      ':id'=>$cdUsuario
      ]);
      $this->setData($results[0]);
      }
     */
}
