<?php

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Usuarios extends Model
{

    private static $_SQL_USUARIO = "SELECT  usu.id as id_usuario
                                          , usu.no_nome
                                          , usu.nu_cpf
                                          , usu.dt_nascimento
                                          , (select tx_email from acesso_emails where id_usuario = id_usuario and is_main = true order by dt_datetime desc limit 1) as email_principal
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
                                      usu.dt_nascimento,
                                      usu.is_ativo, 
                                      log.is_main as is_login_main
                                 FROM acesso_emails log 
                           INNER JOIN usuario usu ON log.id_usuario = usu.id 
                           INNER JOIN telefone tel ON usu.id = tel.id_usuario
                                WHERE log.tx_login    = :email 
                                  AND log.tx_password = :password 
                                LIMIT 1";

        $sql = new Sql();
        $results = $sql->select($query, [':email' => $email, ':password' => md5($password)]);

        return $results;
    }
}
