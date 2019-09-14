<?php

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Categoria extends Model {

    public static function listProdutos(int $cdCategoria, int $cdUsuario = 0) {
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
                                         imagem.tx_extensao,
                                         (select count(id) from pedidos where id_usuario_solicitante = :cdUsuario) as has_pedido
	                            FROM produto
                              INNER JOIN produto_categoria pc ON pc.id_produto = produto.id
                         LEFT OUTER JOIN imagem ON produto.id_imagem = imagem.id
                                   WHERE pc.id_categoria = :cdCategoria
                                   ", [':cdCategoria' => $cdCategoria, ':cdUsuario' => $cdUsuario]);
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
