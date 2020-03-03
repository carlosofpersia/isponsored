<?php 

namespace Essencials\Model;

use \Essencials\DB\Sql;

use \Essencials\Model;
use \Essencials\Model\Usuarios;
use \Essencials\Model\Enderecos;
use \Essencials\Model\Telefones;

class PagseguroOrder extends Model
{
    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    private $_sql;

    public function __construct($sql = null)
    {
        $this->_sql = new Sql();
    }

    public static function getOrderToCreditCart($cdUsuario)
    {
        try {
            $usuario = Usuarios::getFindById($cdUsuario);
            $endereco = Enderecos::getIsMainByCdUsuario($cdUsuario);
            $telefone = Telefones::getIsMainByCdUsuario($cdUsuario);
            $arrResult = ['usuario'=>$usuario
                        , 'endereco_principal'=>$endereco
                        , 'telefone_principal'=>$telefone];
            return $arrResult;
        } catch (\Exception $ex) {
            throw new Exception($ex->getMessage());
        }
    }

    public function saveOrder($idUsuario
                            , $txReference
                            , $transacaoID
                            , $dataTransacao
                            , $vendedorEmail
                            , $extras
                            , $tipoFrete
                            , $valorFrete
                            , $anotacao
                            , $tipoPagamento
                            , $statusTransacao
                            , $cliNome
                            , $cliEmail
                            , $cliEndereco
                            , $cliNumero
                            , $cliComplemento
                            , $cliBairro
                            , $cliCidade
                            , $cliEstado
                            , $cliCEP
                            , $cliTelefone
                            , $numItens
                            , $parcelas ) {
        try {
            $query = " INSERT INTO pagseguro_order ( id_usuario
                                                   , tx_reference
                                                   , TransacaoID
                                                   , DataTransacao
                                                   , VendedorEmail
                                                   , Extras
                                                   , TipoFrete
                                                   , ValorFrete
                                                   , Anotacao
                                                   , TipoPagamento
                                                   , StatusTransacao
                                                   , CliNome
                                                   , CliEmail
                                                   , CliEndereco
                                                   , CliNumero
                                                   , CliComplemento
                                                   , CliBairro
                                                   , CliCidade
                                                   , CliEstado
                                                   , CliCEP
                                                   , CliTelefone
                                                   , NumItens
                                                   , Parcelas 
                                      ) VALUES (
                                                     :id_usuario
                                                    ,:tx_reference
                                                    ,:TransacaoID
                                                    ,:DataTransacao
                                                    ,:VendedorEmail
                                                    ,:Extras
                                                    ,:TipoFrete
                                                    ,:ValorFrete
                                                    ,:Anotacao
                                                    ,:TipoPagamento
                                                    ,:StatusTransacao
                                                    ,:CliNome
                                                    ,:CliEmail
                                                    ,:CliEndereco
                                                    ,:CliNumero
                                                    ,:CliComplemento
                                                    ,:CliBairro
                                                    ,:CliCidade
                                                    ,:CliEstado
                                                    ,:CliCEP
                                                    ,:CliTelefone
                                                    ,:NumItens
                                                    ,:Parcelas )";

            $id = $this->_sql->insert($query, [ ':id_usuario'      => $idUsuario
                                              , ':tx_reference'    => $txReference
                                              , ':TransacaoID'     => $transacaoID
                                              , ':DataTransacao'   => $dataTransacao
                                              , ':VendedorEmail'   => $vendedorEmail
                                              , ':Extras'          => $extras
                                              , ':TipoFrete'       => $tipoFrete
                                              , ':ValorFrete'      => $valorFrete
                                              , ':Anotacao'        => $anotacao
                                              , ':TipoPagamento'   => $tipoPagamento
                                              , ':StatusTransacao' => $statusTransacao
                                              , ':CliNome'         => $cliNome
                                              , ':CliEmail'        => $cliEmail
                                              , ':CliEndereco'     => $cliEndereco
                                              , ':CliNumero'       => $cliNumero
                                              , ':CliComplemento'  => $cliComplemento
                                              , ':CliBairro'       => $cliBairro
                                              , ':CliCidade'       => $cliCidade
                                              , ':CliEstado'       => $cliEstado
                                              , ':CliCEP'          => $cliCEP
                                              , ':CliTelefone'     => $cliTelefone
                                              , ':NumItens'        => $numItens
                                              , ':Parcelas'        => $parcelas ]);
            return $id;

        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function saveOrderItems(   $idPagseguroOrder
                                    , $idUsuario
                                    , $txReference
                                    , $ProdID
                                    , $ProdDescricao
                                    , $ProdValor
                                    , $ProdQuantidade
                                    , $ProdFrete) {
        try {

            $query = "INSERT INTO pagseguro_order_items ( id_pagseguro_order
                                                        , id_usuario
                                                        , tx_reference
                                                        , ProdID
                                                        , ProdDescricao
                                                        , ProdValor
                                                        , ProdQuantidade
                                                        , ProdFrete
                                            ) VALUES (
                                                          :id_pagseguro_order
                                                        , :id_usuario
                                                        , :tx_reference
                                                        , :ProdID
                                                        , :ProdDescricao
                                                        , :ProdValor
                                                        , :ProdQuantidade
                                                        , :ProdFrete)";

            $id = $this->_sql->insert($query, [
                      ':id_pagseguro_order' => $idPagseguroOrder
                    , ':id_usuario'          => $idUsuario
                    , ':tx_reference'       => $txReference
                    , ':ProdID'             => $ProdID
                    , ':ProdDescricao'      => $ProdDescricao
                    , ':ProdValor'          => $ProdValor
                    , ':ProdQuantidade'     => $ProdQuantidade
                    , ':ProdFrete'          => $ProdFrete ]);
            return $id;

        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function saveOrderStatus ( $idPagseguroOrder
                                    , $idUsuario
                                    , $txReference
                                    , $idPagseguroStatus
                                    , $transactionCode
                                    , $transactionCodeFirst
                                    , $dataTransacao )
    {

        try {

            $query = "INSERT INTO pagseguro_order_status ( id_pagseguro_order
                                                         , id_usuario
                                                         , tx_reference
                                                         , id_pagseguro_status
                                                         , transaction_code
                                                         , transaction_code_first
                                                         , dt_datetime
                                                ) VALUES (
                                                          :id_pagseguro_order
                                                        , :id_usuario
                                                        , :tx_reference
                                                        , :id_pagseguro_status
                                                        , :transaction_code
                                                        , :transaction_code_first
                                                        , :dt_datetime )";

            $id = $this->_sql->insert($query, [
                      ':id_pagseguro_order'     => $idPagseguroOrder
                    , ':id_usuario'             => $idUsuario
                    , ':tx_reference'           => $txReference
                    , ':id_pagseguro_status'    => $idPagseguroStatus
                    , ':transaction_code'       => $transactionCode
                    , ':transaction_code_first' => $transactionCodeFirst
                    , ':dt_datetime'            => $dataTransacao ]);
            return $id;

        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function saveOrderValor( int $idPagseguroOrder
                                  , int $idUsuario
                                , string $txReference
                                , string $descode
                                 , float $grossAmount
                                 , float $discountAmount
                                 , float $feeAmount
                                 , float $netAmount
                                 , float $extraAmount
                                , string $paymentLink ) {
        try {

            $queryDelete = " DELETE FROM pagseguro_order_valor WHERE id_pagseguro_order = :id_pagseguro_order ";
            $this->_sql->query($queryDelete, [ ':id_pagseguro_order' => $idPagseguroOrder ]);

            $queryOrderValor = ' INSERT INTO pagseguro_order_valor ( id_pagseguro_order
                                                                   , id_usuario
                                                                   , tx_reference
                                                                   , descode
                                                                   , vlgrossamount
                                                                   , vldiscountamount
                                                                   , vlfeeamount
                                                                   , vlnetamount
                                                                   , vlextraamount
                                                                   , despaymentlink 
                                                    ) VALUES (
                                                                     :pidorder
                                                                   , :id_usuario
                                                                   , :tx_reference
                                                                   , :pdescode
                                                                   , :pvlgrossamount
                                                                   , :pvldiscountamount
                                                                   , :pvlfeeamount
                                                                   , :pvlnetamount
                                                                   , :pvlextraamount
                                                                   , :pdespaymentlink ) ';

            $id = $this->_sql->insert($queryOrderValor, [ 
                      ':pidorder'          => $idPagseguroOrder
                    , ':id_usuario'        => $idUsuario
                    , ':tx_reference'      => $txReference
                    , ':pdescode'          => $descode
                    , ':pvlgrossamount'    => $grossAmount
                    , ':pvldiscountamount' => $discountAmount
                    , ':pvlfeeamount'      => $feeAmount
                    , ':pvlnetamount'      => $netAmount
                    , ':pvlextraamount'    => $extraAmount
                    , ':pdespaymentlink'   => $paymentLink ]);
            return $id;

        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public function updateOrderStatus ( $idPagseguroStatus
                                      , $idUsuario
                                      , $txReference
                                      , $transactionCode
                                      , $transactionCodeFirst
                                      , $dataTransacao )
    {
        try {

            $query = " SELECT id 
                         FROM pagseguro_order 
                        WHERE tx_reference = :tx_reference 
                     ORDER BY DataTransacao DESC 
                        LIMIT 1;";

            $result = $this->_sql->select($query, [':tx_reference'  => $txReference]);
            $idPagseguroOrder = (integer) $result[0]['id'];

            $query = "INSERT INTO pagseguro_order_status ( id_pagseguro_order
                                                         , id_usuario
                                                         , tx_reference
                                                         , id_pagseguro_status
                                                         , transaction_code
                                                         , transaction_code_first
                                                         , dt_datetime
                                            ) VALUES (
                                                          :id_pagseguro_order
                                                        , :id_usuario
                                                        , :tx_reference
                                                        , :id_pagseguro_status
                                                        , :transaction_code
                                                        , :transaction_code_first
                                                        , :dt_datetime )";

            $id = $this->_sql->insert($query, [
                      ':id_pagseguro_order'    => $idPagseguroOrder
                    , ':id_usuario'            => $idUsuario
                    , ':tx_reference'          => $txReference
                    , ':id_pagseguro_status'   => $idPagseguroStatus
                    , ':transaction_code'      => $transactionCode
                    , ':transaction_code_first'=> $transactionCodeFirst
                    , ':dt_datetime'           => $dataTransacao]);
            return $id;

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