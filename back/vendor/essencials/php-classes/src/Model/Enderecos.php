<?php
namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Enderecos extends Model {

    
    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        $this->_sql = new Sql();
    }

    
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

    private static $_SQL_ENDERECO = "SELECT  end.id as id_endereco
                                           , end.id_usuario
                                           , end.tx_latitude
                                           , end.tx_longitude
                                           , end.nu_cep
                                           , end.tx_endereco
                                           , end.tx_endereco_resumido
                                           , end.tx_numero
                                           , end.tx_complemento
                                           , end.tx_bairro
                                           , end.tx_cidade
                                           , end.tx_uf
                                           , end.tx_pais
                                           , end.is_envio_correios
                                           , end.is_main
                                           , end.dt_datetime
                                      FROM endereco end ";

    public static function getIsMainByCdUsuario($cdUsuario) {
        $query = self::$_SQL_ENDERECO;

        $query .= "     WHERE end.id_usuario = :cdUsuario "
               . "        AND end.is_main = true "
               . "   ORDER BY end.dt_datetime DESC "
               . "      LIMIT 1";

        $sql = new Sql();
        $results = $sql->select($query, [':cdUsuario' => $cdUsuario]);

        return $results;
    }

    public static function getCdUsuario($cdUsuario) {
        $query = self::$_SQL_ENDERECO;
        $query .= " WHERE end.id_usuario = :cdUsuario ";
        $sql = new Sql();
        $results = $sql->select($query, [':cdUsuario' => $cdUsuario]);
        return $results;
    }

    public static function getEnderecosByEmpresa( $cdCompany ) {
        $sql = new Sql();

        $query = " SELECT endereco.id as cd_endereco
                        , endereco.nu_cep
                        , endereco.tx_endereco
                        , endereco.tx_endereco_resumido
                        , endereco.tx_numero
                        , endereco.tx_complemento
                        , endereco.tx_bairro
                        , endereco.tx_cidade
                        , endereco.tx_uf
                        , endereco.tx_pais
                        , endereco.is_envio_correios
                        , endereco.is_main
                        , endereco.tx_latitude
                        , endereco.tx_longitude
                        , endereco.id_usuario as cd_usuario
                        , usu.no_nome
                     FROM endereco
               INNER JOIN empresa_endereco empEnd ON endereco.id = empEnd.id_endereco
               INNER JOIN usuario usu ON endereco.id_usuario = usu.id
                    WHERE empEnd.id_empresa = :cdCompany
                 ORDER BY endereco.id ASC";

        $results = $sql->select($query, [':cdCompany'=>$cdCompany]);
        return $results;
    }
    
    public function saveEndereco($data)
    {

        $query = " INSERT INTO endereco ( id_usuario
                                        , nu_cep
                                        , tx_endereco
                                        , tx_endereco_resumido
                                        , tx_numero
                                        , tx_complemento
                                        , tx_bairro
                                        , tx_cidade
                                        , tx_uf
                                        , tx_pais
                                        , is_envio_correios
                                        , is_main
                                        , dt_datetime
                                        , tx_latitude
                                        , tx_longitude
                                    ) VALUES (
                                          :cdUsuario
                                        , :nuCep
                                        , :txEndereco
                                        , :txEnderecoResumido
                                        , :txNumero
                                        , :txComplemento
                                        , :txBairro
                                        , :txCidade
                                        , :txUf
                                        , :txPais
                                        , 1
                                        , 1
                                        , CURRENT_TIMESTAMP()
                                        , :txLatitude
                                        , :txLongitude);";

        $id = $this->_sql->insert($query, [
              ':cdUsuario' => $data['cdUsuario']
            , ':nuCep' => $data['nuCep']
            , ':txEndereco' => $data['txEndereco']
            , ':txEnderecoResumido' => $data['txEnderecoResumido']
            , ':txNumero' => $data['txNumero']
            , ':txComplemento' => $data['txComplemento']
            , ':txBairro' => $data['txBairro']
            , ':txCidade' => $data['txCidade']
            , ':txUf' => $data['txUf']
            , ':txPais' => $data['txPais']
            , ':txLatitude' => $data['txLatitude']
            , ':txLongitude' => $data['txLongitude']
        ]);

        return $id;
    }
    

    public function updateEndereco($cdEndereco, $data)
    {
        $query = " UPDATE endereco SET id_usuario = :cdUsuario
                                     , nu_cep = :nuCep
                                     , tx_endereco = :txEndereco
                                     , tx_endereco_resumido = :txEnderecoResumido
                                     , tx_numero = :txNumero
                                     , tx_complemento = :txComplemento
                                     , tx_bairro = :txBairro
                                     , tx_cidade = :txCidade
                                     , tx_uf = :txUf
                                     , tx_pais = :txPais
                                     , is_envio_correios = :isEnvioCorreios
                                     , dt_datetime = CURRENT_TIMESTAMP()
                                     , tx_latitude = :txLatitude
                                     , tx_longitude = :txLongitude
                                 WHERE id = :cdEndereco; ";

        $this->_sql->query($query, [
              ':cdUsuario' => $data['cdUsuario']
            , ':nuCep' => $data['nuCep']
            , ':txEndereco' => $data['txEndereco']
            , ':txEnderecoResumido' => $data['txEnderecoResumido']
            , ':isEnvioCorreios' => $data['isEnvioCorreios']
            , ':txNumero' => $data['txNumero']
            , ':txComplemento' => $data['txComplemento']
            , ':txBairro' => $data['txBairro']
            , ':txCidade' => $data['txCidade']
            , ':txUf' => $data['txUf']
            , ':txPais' => $data['txPais']
            , ':txLatitude' => $data['txLatitude']
            , ':txLongitude' => $data['txLongitude']
            , ':cdEndereco' => $cdEndereco
        ]);
    }

    public function deleteEndereco($cdEndereco)
    {
        $query = " DELETE FROM endereco WHERE id = :cdEndereco; ";
        $this->_sql->query($query, [':cdEndereco' => $cdEndereco]);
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


}
