<?php

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Usuarios extends Model
{

    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        if( $sql ) {
            $this->_sql = $sql;
        } else {
            $this->_sql = new Sql();
        }
    }

    private static $_SQL_USUARIO = "SELECT  usu.id as id_usuario
                                          , usu.no_nome
                                          , usu.nu_cpf
                                          , usu.tx_sobremim
                                          , usu.tx_descricao
                                          , usu.dt_nascimento
                                          , usu.is_ativo
                                          , usu.is_newsletter
                                          , ( SELECT acesso_emails.tx_email FROM acesso_emails 
                                               WHERE acesso_emails.id_usuario = usu.id 
                                                 AND is_main = true ORDER BY dt_datetime DESC 
                                               LIMIT 1) AS email_principal
                                       FROM usuario usu ";

    public static function getFindById($id)
    {
        $query = self::$_SQL_USUARIO;

        $query .= " WHERE usu.is_ativo = true 
                      AND usu.id = :id
                    LIMIT 1";

        $id = (int) $id;
        $sql = new Sql();

        $results = $sql->select($query, [':id' => $id]);

        return $results;
    }
    
    public static function getLogin($email, $password)
    {
        $query = " SELECT log.id as id_login, 
                                      log.tx_email, 
                                      usu.id as id_usuario, 
                                      usu.no_nome, 
                                      usu.nu_cpf, 
                                      usu.tx_sobremim,
                                      usu.tx_descricao,
                                      usu.dt_nascimento,
                                      usu.is_ativo, 
                                      usu.is_newsletter, 
                                      log.is_main as is_login_main
                                 FROM acesso_emails log 
                           INNER JOIN usuario usu ON log.id_usuario = usu.id 
                      LEFT OUTER JOIN telefone tel ON usu.id = tel.id_usuario
                                WHERE log.tx_login    = :email 
                                  AND log.tx_password = :password 
                                LIMIT 1";

        $sql = new Sql();
        $results = $sql->select($query, [':email' => $email, ':password' => md5($password)]);

        return $results;
    }

    public static function getLoginGoogle($email, $txUserGoogle)
    {
        $query = " SELECT log.id as id_login, 
                                      log.tx_email, 
                                      usu.id as id_usuario, 
                                      usu.no_nome, 
                                      usu.nu_cpf, 
                                      usu.tx_sobremim,
                                      usu.tx_descricao,
                                      usu.dt_nascimento,
                                      usu.is_ativo, 
                                      usu.is_newsletter, 
                                      log.is_main as is_login_main
                                 FROM acesso_emails log 
                           INNER JOIN usuario usu ON log.id_usuario = usu.id 
                      LEFT OUTER JOIN telefone tel ON usu.id = tel.id_usuario 
                                WHERE log.tx_login = :email 
                                  AND log.tx_user_google = :txUserGoogle 
                                LIMIT 1";

        $sql = new Sql();
        $results = $sql->select($query, [':email' => $email
                , ':txUserGoogle' => $txUserGoogle]);

        return $results;
    }
    
    public static function getLoginFacebook($email, $txUserFacebook)
    {
        
    }

    public static function getMail($email)
    {
        $query = " SELECT email.id as id_acesso_email
                        , email.id_usuario
                        , email.tx_email
                        , email.tx_login
                        , email.tx_password
                        , email.is_main
                        , email.tx_user_google
                        , email.tx_user_facebook
                        , usuario.no_nome
                        , usuario.is_ativo as is_usuario_ativo
                        , email.tx_token_timestamp
                        , email.dt_datetime
                     FROM acesso_emails as email 
	       INNER JOIN usuario ON email.id_usuario = usuario.id
                    WHERE email.tx_email = :txEmail
                    LIMIT 1 ";

        $sql = new Sql();
        $results = $sql->select($query, [':txEmail' => $email]);

        return $results;
    }

    public function salvarUsuario ($objEmail) {
        try {

            $this->getBegin();
            $queryInsertUsu = " INSERT INTO usuario (no_nome
                                                    , dt_nascimento
                                                    , is_ativo
                                                    , dt_datetime 
                                            ) VALUES (:noNome
                                                    , :dtNascimento
                                                    , 0
                                                    , CURRENT_TIMESTAMP() )";

            $idUsuario = $this->_sql->insert($queryInsertUsu, [
                ':noNome' => $objEmail->noNome
              , ':dtNascimento' => $objEmail->dtNascimento
            ]);

            $txTelefoneCompleto = preg_replace("/[^0-9]/", "", $objEmail->txTelefoneCompleto);
            $txDdd = substr($txTelefoneCompleto, 0, 2);
            $txTelefone = substr($txTelefoneCompleto, 2);

            $queryInsertTel = " INSERT INTO telefone (tx_ddd
                                                    , tx_telefone
                                                    , id_usuario
                                                    , is_main
                                                    , dt_datetime 
                                                ) VALUES (
                                                      :txDdd
                                                    , :txTelefone
                                                    , :idUsuario
                                                    , 1
                                                    , CURRENT_TIMESTAMP() )";

            $idTelefone = $this->_sql->insert($queryInsertTel, [
                ':txDdd' => $txDdd
              , ':txTelefone' => $txTelefone
              , ':idUsuario' => $idUsuario
            ]);

            $queryInsertEmail = " INSERT INTO acesso_emails ( id_auth_strategy_tipo
                                                            , id_usuario
                                                            , tx_email
                                                            , tx_login
                                                            , tx_password
                                                            , tx_token_timestamp
                                                            , tx_user_google
                                                            , tx_user_facebook
                                                            , is_main
                                                            , dt_datetime
                                                        ) VALUES ( :idAuthStrategyTipo
                                                            , :idUsuario
                                                            , :txEmail
                                                            , :txLogin
                                                            , :txPassword
                                                            , :txTokenTimestamp
                                                            , :txUserGoogle
                                                            , :txUserFacebook
                                                            , 1
                                                            , CURRENT_TIMESTAMP() )";

            $idEmail = $this->_sql->insert($queryInsertEmail, [
                      ':idAuthStrategyTipo' => $objEmail->idAuthStrategyTipo
                    , ':txEmail' => $objEmail->txEmail
                    , ':txLogin' => $objEmail->txEmail
                    , ':txPassword' => md5($objEmail->txSenha)
                    , ':idUsuario' => $idUsuario
                    , ':txUserGoogle' => $objEmail->txUserGoogle
                    , ':txUserFacebook' => $objEmail->txUserFacebook
                    , ':txTokenTimestamp' => $objEmail->txTokenTimestamp
            ]);

            $queryInsertEndereco = " INSERT INTO endereco ( id_usuario
                                                          , is_main
                                                          , dt_datetime
                                                 ) VALUES ( :cdUsuario
                                                          , 1
                                                          , CURRENT_TIMESTAMP()) ";

            $idEndereco = $this->_sql->insert($queryInsertEndereco, [
                ':cdUsuario' => $idUsuario
            ]);

            $this->getCommit();
            return $idUsuario;
        } catch (\Exception $ex) {

            $this->getRollback();
            throw new \Exception($ex->getMessage());
        }
    }

    public function updateUsuario ($objUsuario, $objTelefone, $objEndereco) {
        try {

            $this->getBegin();
            $queryUpdateUsu = " UPDATE usuario SET no_nome = :noNome
                                                 , nu_cpf = :nuCpf
                                                 , dt_nascimento = :dtNascimento
                                                 , tx_sobremim = :txSobremim
                                                 , tx_descricao = :txDescricao
                                                 , is_newsletter = :isNewsletter
                                                 , is_ativo = :isAtivo
                                                 , dt_datetime = CURRENT_TIMESTAMP()
                                             WHERE id = :cdUsuario ";

            $this->_sql->query($queryUpdateUsu, [
                ':cdUsuario'    => $objUsuario->cdUsuario
              , ':noNome'       => $objUsuario->noNome
              , ':nuCpf'        => $objUsuario->nuCpf
              , ':dtNascimento' => $objUsuario->dtNascimento
              , ':txSobremim'   => $objUsuario->txSobremim
              , ':txDescricao'  => $objUsuario->txDescricao
              , ':isNewsletter' => $objUsuario->isNewsletter ? 1 : 0
              , ':isAtivo'      => $objUsuario->isAtivo ? 1 : 0
            ]);

            $queryUpdateTel = " UPDATE telefone SET tx_ddd = :txDdd
                                                  , tx_telefone = :txTelefone
                                                  , is_main = 1
                                                  , nu_ramal = null
                                                  , dt_datetime = CURRENT_TIMESTAMP()
                                              WHERE id_usuario = :cdUsuario
                                                AND id = :cdTelefone;";

            $this->_sql->query($queryUpdateTel, [
                ':txDdd'      => $objTelefone->txDdd
              , ':txTelefone' => $objTelefone->txTelefone
              , ':cdUsuario'  => $objTelefone->cdUsuario
              , ':cdTelefone' => $objTelefone->cdTelefone
            ]);

            $queryUpdateEndereco = " UPDATE endereco SET nu_cep = :nuCep
                                                       , tx_endereco = :txEndereco
                                                       , tx_endereco_resumido = :txEnderecoResumido
                                                       , tx_numero = :txNumero
                                                       , tx_complemento = :txComplemento
                                                       , tx_bairro = :txBairro
                                                       , tx_cidade = :txCidade
                                                       , tx_uf = :txUf
                                                       , tx_pais = :txPais
                                                       , is_envio_correios = 1
                                                       , is_main = 1
                                                       , tx_latitude = :txLatitude
                                                       , tx_longitude = :txLongitude
                                                       , dt_datetime = CURRENT_TIMESTAMP()
                                                   WHERE id_usuario = :cdUsuario ";

            $this->_sql->query($queryUpdateEndereco, [
                ':cdUsuario'          => $objEndereco->cdUsuario,
                ':txEndereco'         => $objEndereco->street,
                ':txNumero'           => $objEndereco->number,
                ':txUf'               => $objEndereco->state,
                ':txComplemento'      => $objEndereco->complement,
                ':txBairro'           => $objEndereco->district,
                ':txCidade'           => $objEndereco->city,
                ':txPais'             => $objEndereco->country,
                ':nuCep'              => $objEndereco->postalCode,
                ':txEnderecoResumido' => $objEndereco->streetResume,
                ':txLatitude'         => $objEndereco->txLatitude,
                ':txLongitude'        => $objEndereco->txLongitude
            ]);

            $this->getCommit();
        } catch (\Exception $ex) {
            $this->getRollback();
            throw new \Exception($ex->getMessage());
        }
    }

    public function resetarSenha ($objEmail) {
        try {

            $this->getBegin();

            $queryUpdateEmail = " UPDATE acesso_emails SET 
                                         tx_password = :txPassword
                                       , tx_token_timestamp = '-'
                                       , is_main = 1
                                       , dt_datetime = CURRENT_TIMESTAMP()
                                   WHERE id = :idAcessoEmail
                                     AND tx_token_timestamp = :txTokenTimestamp ";

            $this->_sql->query($queryUpdateEmail, [
                      ':txPassword' => md5($objEmail->txSenha)
                    , ':idAcessoEmail' => $objEmail->idAcessoEmail
                    , ':txTokenTimestamp' => $objEmail->txTokenTimestamp
            ]);
            $this->getCommit();
        } catch (\Exception $ex) {
            $this->getRollback();
            throw new \Exception($ex->getMessage());
        }
    }
    
    public function reToken ($objEmail) {
        try {
            $this->getBegin();
            $queryUpdate = " UPDATE acesso_emails set 
                                    tx_token_timestamp = :txTokenTimestamp
                                  , dt_datetime = CURRENT_TIMESTAMP()
                              WHERE tx_email = :txEmail ";
            $this->_sql->query($queryUpdate, [':txEmail' => $objEmail->txEmail
                    , ':txTokenTimestamp' => $objEmail->txTokenTimestamp]);
            $this->getCommit();
        } catch (\Exception $ex) {
            $this->getRollback();
            throw new \Exception($ex->getMessage());
        }
    }

    public function ativarUsuario ($objEmail) {
        try {
            $this->getBegin();
            
            $queryUsuario = " UPDATE usuario set 
                                    is_ativo = 1
                                  , dt_datetime = CURRENT_TIMESTAMP()
                              WHERE id = :idUsuario ";

            $this->_sql->query($queryUsuario, [':idUsuario' => $objEmail->idUsuario]);

            $queryEmail = " UPDATE acesso_emails set 
                                    tx_token_timestamp = :txTokenTimestamp
                                  , is_main = 1
                                  , dt_datetime = CURRENT_TIMESTAMP()
                              WHERE id = :idAcessoEmail ";

            $this->_sql->query($queryEmail, [
                      ':idAcessoEmail' => $objEmail->idAcessoEmail
                    , ':txTokenTimestamp' => $objEmail->txTokenTimestamp]);

            $this->getCommit();
        } catch (\Exception $ex) {

            $this->getRollback();
            throw new \Exception($ex->getMessage());
        }
    }

    public function ativarUsuarioGoogle($objEmail) {
        try {

            $query = " UPDATE acesso_emails SET 
                                    tx_user_google = :txUserGoogle 
                                  , id_auth_strategy_tipo = :idAuthStrategyTipo 
                                  , is_main = 1 
                                  , dt_datetime = CURRENT_TIMESTAMP() 
                              WHERE tx_email = :txEmail
                                AND id_auth_strategy_tipo <> :idAuthStrategyTipo ";

            $this->_sql->query($query, [
                          ':txEmail' => $objEmail->txEmail
                        , ':txUserGoogle' => $objEmail->txUserGoogle
                        , ':idAuthStrategyTipo' => $objEmail->idAuthStrategyTipo
            ]);
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function ativarUsuarioFacebook($objEmail) {
        try {
            
        } catch (Exception $ex) {

        }
    }
        

    public function saveImagemUsuario ($cdUsuario, $extensao, $pathFull) {
        try {
            $imagem = new Imagem($this->_sql);
            $cdImagem = $imagem->saveImage($extensao, $pathFull);
            $query = " INSERT INTO usuario_imagem (id_usuario, id_imagem) VALUES (:cdProduto, :cdImagem) ";
            $this->_sql->insert($query, [
                          ':cdProduto'   => (int) $cdUsuario
                        , ':cdImagem' => (int) $cdImagem
            ]);
            return $cdImagem;
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }        
    }

    public function exlcuirImagemUsuario ($cdUsuario, $cdImagem) {
        try {

            $query = " DELETE FROM usuario_imagem
                             WHERE id_imagem = :cdImagem ";

            $this->_sql->query($query, [
                          ':cdImagem'   => (int) $cdImagem
            ]);

            $imagem = new Imagem($this->_sql);
            // $imagem->excluirImage( $cdImagem );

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
