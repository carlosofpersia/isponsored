<?php

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

namespace Essencials;

/**
 * Description of Utils
 *
 * @author carloss
 */
class Utils {

    public static function arrayToObject(&$array, $nextArr) {

        if(is_array(next($array)) ) {
            $array = (object) $array;
            return arrayToObject($array, next($array));
        } else {
            return $array;
        }
    }
    
    public static function separaDddTelefone($telefone) {
        
/*



        $telefone = preg_replace ("/[^0-9]/", '', $telefone);
        $cpf = preg_replace ("/[^0-9]/", '', $cpf);

        if( !!$cpf && !!$email && !!$telefone && !!$nome ) {
            //echo "[{'a':'b'}]";
        } else {
            throw new Exception("Faltam dados!");
        }

        if( strlen($telefone) < 10 || strlen($telefone) > 11 ) {
            throw new Exception("DDD + Telefone Obrigatórios!");
        }
		
		
		
//telefone
try {
    $ddd = substr($telefone, 0, 2);
    $telefone =  substr($telefone, 2, strlen($telefone));
    /*
    INSERT INTO `telefone`(`id`, `id_usuario`, `tx_ddd`, `tx_telefone`, `nu_ramal`, `dt_datetime`) VALUES ([value-1],[value-2],[value-3],[value-4],[value-5],[value-6])

 * 
 * 
 *  */
    
    }
}
