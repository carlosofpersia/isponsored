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
        $this->_sql = new Sql();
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
                            , emp.tx_inscricao as tx_resumo
                            , emp.ds_email_xml as tx_descricao
                         FROM empresa emp 
              LEFT OUTER JOIN  perfil_empresa_usuario peu ON emp.id = peu.id_empresa 
                        WHERE emp.is_ativo = 1
                          AND ( emp.id_usuario = :cdUser
                             OR peu.id_usuario = :cdUser )  ";

        $results = $sql->select($query, [':cdUser' => $cdUser]);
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
		INNER JOIN endereco ON endereco.id = emp_end.id_endereco
		              WHERE emp_end.is_main = true
				AND nu_ordem < 100
				AND empresa.is_ativo = true
		              ORDER BY nu_ordem ASC) 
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
                         INNER JOIN endereco ON endereco.id = emp_end.id_endereco
			      WHERE emp_end.is_main = true
				AND empresa.is_ativo = true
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
    
    public function saveEmpresaTelefone($cdEmpresa, $cdTelefone) {

        try {

            $query = " INSERT INTO empresa_telefone (id_empresa
                                                   , id_telefone
                                                   , is_main
                                                   , dt_datetime
                                                ) VALUES (
                                                     :cdEmpresa
                                                   , :cdTelefone
                                                   , 1
                                                   , CURRENT_TIMESTAMP());";

            $id = $this->_sql->insert($query, [
                ':cdEmpresa' => (int) $cdEmpresa,
                ':cdTelefone' => (int) $cdTelefone]);
            return $id;
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function saveEmpresaEndereco($cdEmpresa, $cdEndereco) {

        try {

            $query = " INSERT INTO empresa_endereco (id_empresa
                                                   , id_endereco
                                                   , is_main
                                                   , dt_datetime
                                                ) VALUES (
                                                     :cdEmpresa
                                                   , :cdEndereco
                                                   , 1
                                                   , CURRENT_TIMESTAMP());";

            $this->_sql->insert($query, [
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

    public function updateEmpresa($data) {

        try {
            /*
            $imagem = new Imagem($this->_sql);
            $cdImagem = $imagem->saveImage($extensao, $pathFull);
            */

            $query = " UPDATE produto SET id_empresa = :cdEmpresa
                                        , id_usuario = :cdUsuario
                                        , id_pedido_forma_compra = :cdPedidoFormaCompra
                                        , nu_codigo = :nuCodigo
                                        , no_produto = :noProduto
                                        , nu_ncm = null
                                        , nu_codigo_barras = null
                                        , tx_referencia = :nuCodigo
                                        , tx_resumo = :txResumo
                                        , ds_produto = :txDescricao
                                        , vl_produto = :vlProduto
                                        , vl_promocional = :vlPromocional
                                        , vl_frete = :vlFrete
                                        , nu_largura = :nuLargura
                                        , nu_altura = :nuAltura
                                        , nu_comprimento = :nuComprimento
                                        , nu_peso = :nuPeso
                                        , nu_estoque = :nuEstoque
                                        , is_destaque = :isDestaque
                                        , is_ativo = :isAtivo
                                        , dt_datetime = CURRENT_TIMESTAMP()
                                    WHERE 1=1
                                      AND id = :cdProduto ";

            $this->_sql->insert($query, [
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
                    , ':cdPedidoFormaCompra' => (int) $objProduto->cdPedidoFormaCompra
                    , ':vlProduto' => (float) $objProduto->vlProduto
                    , ':vlPromocional' => (float) $objProduto->vlPromocional
                    , ':vlFrete' => (float) $objProduto->vlFrete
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

    public function deleteEmpresaImagem ($cdProduto, $cdImagem) {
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
