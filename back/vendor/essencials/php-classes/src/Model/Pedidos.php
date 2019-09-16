<?php 

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Pedidos extends Model {

	public static function listAll()
	{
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

	public static function listByUsuario(int $cdUsuario)
	{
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
                                       AND pedidos.id_usuario_solicitante = :cdUsuario
                                  ", [':cdUsuario'=>$cdUsuario]);
            return $results;
	}

	public static function hasPedido(int $cdUsuario)
	{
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
                                  ", [':cdUsuario'=>$cdUsuario]);
            return $results;
	}

	public static function listProdutos( int $cdPedido )
	{
            $sql = new Sql();
            $results = $sql->select("SELECT id_pedido
                                          , id_produto
                                          , produto.no_produto
                                          , pedido.vl_produto
                                          , pedido.vl_frete
                                          , pedido.dt_datetime
                                       FROM pedido_produtos pedido
                                 INNER JOIN produto ON produto.id = id_produto
                                      WHERE pedido.id_pedido = :cdPedido
                                      ", [':cdPedido'=>$cdPedido]);
            return $results;
        }
	

	public static function listPatrocinadores( int $cdPedido )
	{
            $sql = new Sql();
            $results = $sql->select("SELECT id_pedido
                                          , id_usuario_patrocinador
                                          , usuario.no_nome
                                          , imagem.tx_path
                                          , vl_patrocinio
                                          , patrocinadores.dt_datetime
                                       FROM pedido_patrocinadores patrocinadores
                                 INNER JOIN usuario ON usuario.id = id_usuario_patrocinador
                            LEFT OUTER JOIN imagem ON imagem.id = usuario.id_imagem
                                      WHERE patrocinadores.id_pedido = :cdPedido
                                         ", [':cdPedido'=>$cdPedido]);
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