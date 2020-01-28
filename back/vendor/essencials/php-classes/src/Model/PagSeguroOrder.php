<?php 

namespace Essencials\Model;

use \Essencials\DB\Sql;

use \Essencials\Model;
use \Essencials\Model\Usuarios;
use Essencials\Model\Enderecos;
use Essencials\Model\Telefones;

class PagSeguroOrder extends Model
{
    const SUCCESS = "Order-Success";
    const ERROR = "Order-Error";

    public static function getOrderToCreditCart($cdUsuario) {

        $usuario = Usuarios::getFindById($cdUsuario);
        
        $endereco = Enderecos::getIsMainByCdUsuario($cdUsuario);
        
        $telefone = Telefones::getIsMainByCdUsuario($cdUsuario);

        $arrResult = ['usuario'=>$usuario
                    , 'endereco_principal'=>$endereco
                    , 'telefone_principal'=>$telefone];

        return $arrResult;
    }
}
