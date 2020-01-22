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
}
