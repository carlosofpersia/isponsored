<?php

/*
  SELECT id, id_usuario, no_razao_social, no_fantasia, nu_cnpj_cpf, nu_prazo_maximo, vl_minimo, tx_inscricao, ds_email_xml, is_ativo, dt_datetime FROM empresa WHERE 1
 */

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Empresa extends Model {

    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        $this->_sql = ($sql != null) ? $sql: new Sql();
    }
    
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

    public static function listByUser($cdUser) {

        $sql = new Sql();

        $query = "  SELECT DISTINCT emp.id as cd_empresa
                            , CASE WHEN (emp.id_usuario = :cdUser) THEN true else false END is_diretor
                            , emp.id_usuario as cd_usuario
            	            , emp.no_fantasia
                            , emp.no_razao_social
                            , emp.nu_cnpj_cpf
                            , emp.nu_prazo_maximo
                            , emp.vl_minimo
                            , emp.is_ativo
                            , emp.tx_inscricao as tx_resumo
                            , emp.ds_email_xml as tx_descricao
                         FROM empresa emp 
              LEFT OUTER JOIN  perfil_empresa_usuario peu ON emp.id = peu.id_empresa 
                        WHERE 1=1
                          AND ( emp.id_usuario = :cdUser
                             OR peu.id_usuario = :cdUser )  ";

        $results = $sql->select($query, [':cdUser' => $cdUser]);
        return $results;
    }
    
    public function listByPedido($cdPedido)
    {
        $query = "  SELECT emp.id as id_empresa
                         , emp.id_pedido
            	         , emp.no_fantasia
                         , emp.no_razao_social
                         , emp.is_ativo
                      FROM empresa emp 
                     WHERE 1=1
                       AND emp.id_pedido = :cdPedido; ";

        $results = $this->_sql->select($query, [':cdPedido' => $cdPedido]);
        return $results;
    }

    public static function getDetailById( $cdCompany ) {
        $sql = new Sql();

        $queryDetail = " SELECT emp.id as cd_empresa
                              , emp.no_razao_social
                              , emp.no_fantasia
                              , emp.nu_cnpj_cpf
                              , emp.id_usuario as cd_usuario
                              , emp.tx_coordinates_position
                              , usu.no_nome
                              , emp.nu_prazo_maximo
                              , emp.vl_minimo
                              , emp.tx_inscricao as tx_resumo
                              , emp.ds_email_xml as tx_descricao
                              , emp.nu_ordem
                              , emp.is_ativo
                           FROM empresa emp
                     INNER JOIN usuario usu ON emp.id_usuario = usu.id
                          WHERE emp.id = :cdCompany
                       ORDER BY emp.dt_datetime DESC ";

        $results = $sql->select($queryDetail, [':cdCompany'=>$cdCompany]);
        return $results;
    }

    public static function comboAllGeoLocalizacao($txLatitude = '', $txLongitude = '') {
        $sql = new Sql();

        $query = " WITH RECURSIVE my_cte AS (
			     (SELECT empresa.id as cd_empresa
				  , empresa.id_usuario
				  , empresa.no_razao_social
				  , empresa.no_fantasia
				  , empresa.nu_cnpj_cpf
				  , empresa.nu_ordem
				  , endereco.tx_latitude
				  , endereco.tx_longitude
				  , SQRT(POW((69.1 * (endereco.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (endereco.tx_longitude - :txLongitude)), 2)) AS distance 
			       FROM empresa 
	            LEFT OUTER JOIN empresa_endereco emp_end 
				 ON emp_end.id_empresa = empresa.id
                    LEFT OUTER JOIN endereco 
                                 ON (endereco.id = emp_end.id_endereco AND emp_end.is_main = true)
		              WHERE empresa.nu_ordem < 100
				AND empresa.is_ativo = true
		              ORDER BY empresa.nu_ordem ASC) 
                              UNION 
                            (SELECT empresa.id as cd_empresa
				  , empresa.id_usuario
				  , empresa.no_razao_social
				  , empresa.no_fantasia
				  , empresa.nu_cnpj_cpf
				  , empresa.nu_ordem
				  , endereco.tx_latitude
				  , endereco.tx_longitude
				  , SQRT(POW((69.1 * (endereco.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (endereco.tx_longitude - :txLongitude)), 2)) AS distance 
			       FROM empresa 
	            LEFT OUTER JOIN empresa_endereco emp_end 
				 ON emp_end.id_empresa = empresa.id
                    LEFT OUTER JOIN endereco 
                                 ON (endereco.id = emp_end.id_endereco AND emp_end.is_main = true)
			      WHERE empresa.is_ativo = true
		           ORDER BY distance ASC )) SELECT * FROM my_cte ";

        $results = $sql->select($query, [':txLatitude'=>$txLatitude, ':txLongitude'=>$txLongitude]);
        return $results;
    }

    public static function listCategorias(int $cdEmpresa) {
        $sql = new Sql();
        $results = $sql->select(" SELECT id AS id_categoria
                                       , id_pai
                                       , id_empresa
                                       , no_categoria
                                    FROM categoria
                                   WHERE is_ativo = true
                                     AND id_empresa = :cdEmpresa 
                                ORDER BY no_categoria ASC ", [':cdEmpresa' => $cdEmpresa]);
        return $results;
    }

    public function saveEmpresa ($data)
    {
        try {

            $query = " INSERT INTO empresa (id_usuario
                                          , id_pedido
                                          , no_razao_social
                                          , no_fantasia
                                          , nu_cnpj_cpf
                                          , nu_prazo_maximo
                                          , vl_minimo
                                          , tx_inscricao
                                          , ds_email_xml
                                          , nu_ordem
                                          , is_ativo
                                          ) VALUES ( 
                                          :id_usuario
                                        , :id_pedido
                                        , :no_razao_social
                                        , :no_fantasia
                                        , :nu_cnpj_cpf
                                        , :nu_prazo_maximo
                                        , :vl_minimo
                                        , :tx_inscricao
                                        , :ds_email_xml
                                        , :nu_ordem
                                        , :is_ativo ); ";

            $id = $this->_sql->insert($query, [
                ':id_usuario' => (int) $data['cdUsuario']
               , ':id_pedido' => $data['cdPedido']
               , ':no_razao_social' => $data['noRazaoSocial']
               , ':no_fantasia' => $data['noFantasia']
               , ':nu_cnpj_cpf' => $data['nuCnpjCpf']
               , ':nu_prazo_maximo' => 0
               , ':vl_minimo' => 0
               , ':tx_inscricao' => $data['txInscricao']
               , ':ds_email_xml' => $data['dsEmailXml']
               , ':nu_ordem' => 100
               , ':is_ativo' => 0]);

            return $id;
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function updateEmpresa($data, $cdEmpresa) {

        try {
            $query = " UPDATE empresa SET id_usuario = :cdUsuario
                            , no_razao_social = :noRazaoSocial
                            , no_fantasia = :noFantasia
                            , nu_cnpj_cpf = :nuCnpjCpf
                            , tx_inscricao = :txInscricao
                            , ds_email_xml = :dsEmailXml
                            , is_ativo = :isAtivo
                            , dt_datetime = CURRENT_TIMESTAMP()
                        WHERE id = :cdEmpresa ";

            $this->_sql->query($query, [
                      ':cdUsuario'   => (int) $data['cdUsuario']
                    , ':noRazaoSocial' => $data['noRazaoSocial']
                    , ':noFantasia' => $data['noFantasia']
                    , ':nuCnpjCpf' => $data['nuCnpjCpf']
                    , ':txInscricao' => $data['txInscricao']
                    , ':dsEmailXml' => $data['dsEmailXml']
                    , ':isAtivo' => $data['isAtivo']
                    , ':cdEmpresa' => (int) $cdEmpresa
                ]);
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }
    
    public function saveEmpresaTelefone($cdEmpresa, $cdTelefone, $cdUsuario) {

        try {

            $query = " INSERT INTO empresa_telefone (id_empresa
                                                   , id_telefone
                                                   , id_usuario
                                                   , is_main
                                                   , dt_datetime
                                                ) VALUES (
                                                     :cdEmpresa
                                                   , :cdTelefone
                                                   , :cdUsuario
                                                   , 1
                                                   , CURRENT_TIMESTAMP());";

            $id = $this->_sql->insert($query, [
                ':cdEmpresa' => (int) $cdEmpresa,
                ':cdTelefone' => (int) $cdTelefone,
                ':cdUsuario' => (int) $cdUsuario]);
            return $id;
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function deleteEmpresaTelefone($cdEmpresa, $cdTelefone)
    {
        try {
            $query = " DELETE FROM empresa_telefone 
                        WHERE id_empresa = :cdEmpresa 
                          AND id_telefone = :cdTelefone; ";

            $this->_sql->query($query, [
                ':cdEmpresa' => (int) $cdEmpresa,
                ':cdTelefone' => (int) $cdTelefone]);

        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function saveEmpresaEndereco($cdEmpresa, $cdEndereco, $cdUsuario) {

        try {

            $query = " INSERT INTO empresa_endereco (id_empresa
                                                   , id_endereco
                                                   , id_usuario
                                                   , is_main
                                                   , dt_datetime
                                                ) VALUES (
                                                     :cdEmpresa
                                                   , :cdEndereco
                                                   , :cdUsuario
                                                   , 1
                                                   , CURRENT_TIMESTAMP());";

            $this->_sql->insert($query, [
                ':cdEmpresa' => (int) $cdEmpresa,
                ':cdEndereco' => (int) $cdEndereco,
                ':cdUsuario' => (int) $cdUsuario
                    ]);

        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function deleteEmpresaEndereco($cdEmpresa, $cdEndereco)
    {
        try {
            $query = " DELETE FROM empresa_endereco 
                        WHERE id_empresa = :cdEmpresa 
                          AND id_endereco = :cdEndereco; ";

            $this->_sql->query($query, [
                ':cdEmpresa' => (int) $cdEmpresa,
                ':cdEndereco' => (int) $cdEndereco]);

        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function saveEmpresaImagem ($cdEmpresa, $extensao, $pathFull, $isPhotoCapa) {

        try {

            $imagem = new Imagem($this->_sql);
            $cdImagem = $imagem->saveImage($extensao, $pathFull);

            $query = " INSERT INTO empresa_imagem (id_empresa, id_imagem, is_main) VALUES (:cdEmpresa, :cdImagem, :isMain); ";
            $id = $this->_sql->insert($query, [
                    ':cdEmpresa'   => (int) $cdEmpresa
                  , ':cdImagem' => (int) $cdImagem
                  , ':isMain' => $isPhotoCapa ? 1 : 0
            ]);
            return $cdImagem;
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }        
    }
    
    
    public function saveEmpresaTipoProduto ($cdEmpresa, $cdTipoProduto) {
        try {
            $query = " INSERT INTO empresa_tipo_produto (id_empresa
                                                       , id_tipo_produto
                                                       , dt_datetime
                       ) values (:cdEmpresa
                               , :cdTipoProduto
                               , CURRENT_TIMESTAMP()); ";

            $this->_sql->insert($query, [
                    ':cdEmpresa'   => (int) $cdEmpresa
                  , ':cdTipoProduto' => (int) $cdTipoProduto
            ]);
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }        
    }

    public function updateImagemPhotoCapa ($cdEmpresa, $cdImagem) {
        try {

            $query = " UPDATE empresa_imagem SET is_main = 0 
                        WHERE id_empresa = :cdEmpresa; ";
            $this->_sql->query($query, [
                ':cdEmpresa' => (int) $cdEmpresa
            ]);

            $queryImagem = " UPDATE empresa_imagem SET is_main = 1 
                              WHERE id_empresa = :cdEmpresa
                                AND id_imagem = :cdImagem ";

            $this->_sql->query($queryImagem, [
                ':cdEmpresa' => (int) $cdEmpresa,
                ':cdImagem' => (int) $cdImagem
            ]);
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function deleteEmpresaImagem ($cdEmpresa, $cdImagem) {
        try {
            $query = " DELETE FROM empresa_imagem 
                             WHERE id_empresa = :cdEmpresa
                               AND id_imagem = :cdImagem; ";

            $this->_sql->query($query, [
                ':cdEmpresa' => (int) $cdEmpresa,
                ':cdImagem' => (int) $cdImagem
            ]);
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function elementosEmpresa(int $cdEmpresa) {
        
        $query = " SELECT 
            (SELECT count(id_empresa) 
               FROM pedidos WHERE id_empresa = empresa.id) as pedidos

          , (SELECT count(id_empresa) 
               FROM empresa_endereco 
              WHERE id_empresa = empresa.id) as enderecos
          
          , (SELECT count(id_empresa) 
               FROM empresa_imagem where id_empresa = empresa.id) as imagens
           
          , (SELECT count(id_empresa) 
               FROM empresa_telefone where id_empresa = empresa.id) as telefones

          , (SELECT count(id_empresa) 
               FROM produto where id_empresa = empresa.id) as produtos

               FROM empresa WHERE id = :cdEmpresa; ";

        $results = $this->_sql->select($query, [':cdEmpresa' => $cdEmpresa]);
        return array_key_exists(0, $results)? $results[0]: [];
    }
    
    public function deleteEmpresaTipoProduto ($cdEmpresa) {
        try {
            $query = " DELETE FROM empresa_tipo_produto WHERE id_empresa = :cdEmpresa; ";
            $this->_sql->query($query, [
                ':cdEmpresa' => $cdEmpresa
            ]);
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function deleteEmpresa ($cdEmpresa) {
        try {
            $query = " DELETE FROM empresa WHERE id = :cdEmpresa; ";
            $this->_sql->query($query, [
                ':cdEmpresa' => $cdEmpresa
            ]);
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

    public function getSqlTransaction()
    {
        return $this->_sql;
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



/*
$query = "SELECT empresa.id as cd_empresa
               , empresa.id_usuario
               , empresa.no_razao_social
               , empresa.no_fantasia
               , empresa.nu_cnpj_cpf
               , endereco.tx_latitude
               , endereco.tx_longitude
               , nu_ordem
               , SQRT(POW((69.1 * (endereco.tx_latitude - :txLatitude)) , 2 ) + POW((53 * (endereco.tx_longitude - :txLongitude)), 2)) AS distance 
            FROM empresa 
 LEFT OUTER JOIN empresa_endereco emp_end 
               ON empEnd.id_empresa = empresa.id
       INNER JOIN endereco ON endereco.id = emp_end.id_endereco
            WHERE emp_end.is_main = true
              AND empresa.is_ativo = true
         ORDER BY nu_ordem, distance ASC";
*/
