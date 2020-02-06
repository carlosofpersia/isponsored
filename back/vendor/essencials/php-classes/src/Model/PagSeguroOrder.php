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

    public function save( string $code
                        , string $descode
                        , float $grossAmount
                        , float $discountAmount
                        , float $feeAmount
                        , float $netAmount
                        , float $extraAmount
                        , string $paymentLink )
    {

        $sql = new Sql();

        
        $results = $sql->select("CALL sp_orderspagseguro_save(
                  :pidorder
                , :pdescode
                , :pvlgrossamount
                , :pvldiscountamount
                , :pvlfeeamount
                , :pvlnetamount
                , :pvlextraamount
                , :pdespaymentlink
                )", [ 
                  ':pidorder'          => $code
                , ':pdescode'          => $descode
                , ':pvlgrossamount'    => $grossAmount
                , ':pvldiscountamount' => $discountAmount
                , ':pvlfeeamount'      => $feeAmount
                , ':pvlnetamount'      => $netAmount
                , ':pvlextraamount'    => $extraAmount
                , ':pdespaymentlink'   => $paymentLink
        ]);

        return $results;
    }
}
