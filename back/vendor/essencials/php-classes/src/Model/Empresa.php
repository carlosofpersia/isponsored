<?php

/*
  SELECT `id`, `id_usuario`, `no_razao_social`, `no_fantasia`, `nu_cnpj_cpf`, `nu_prazo_maximo`, `vl_minimo`, `tx_inscricao`, `ds_email_xml`, `is_ativo`, `dt_datetime` FROM `empresa` WHERE 1
 */

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Empresa extends Model {

    public static function listAll() {
        $sql = new Sql();
        $results = $sql->select("SELECT id as id_empresa
                                              , no_razao_social
                                              , no_fantasia
                                              , nu_cnpj_cpf
                                           FROM empresa 
                                          WHERE is_ativo = true
                                          ", []);
        return $results;
    }

    public static function comboAll() {
        $sql = new Sql();
        $results = $sql->select("SELECT id as id_empresa
                                              , no_razao_social
                                              , no_fantasia
                                              , nu_cnpj_cpf
                                           FROM empresa 
                                          WHERE is_ativo = true
                                          ", []);
        return $results;
    }

    public static function listCategorias(int $cdEmpresa) {
        $sql = new Sql();
        $results = $sql->select("SELECT id AS id_categoria
                                      , id_pai
                                      , id_empresa
                                      , no_categoria
                                   FROM categoria
                                  WHERE is_ativo = true
                                    AND id_empresa = :cdEmpresa
                                    ", [':cdEmpresa' => $cdEmpresa]);
        return $results;
    }

    public static function listProdutos(int $cdEmpresa, int $cdUsuario = 0) {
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
                         LEFT OUTER JOIN imagem ON produto.id_imagem = imagem.id
                                   WHERE produto.id_empresa = :cdEmpresa
		", [':cdEmpresa' => $cdEmpresa, ':cdUsuario'=>$cdUsuario]);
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
