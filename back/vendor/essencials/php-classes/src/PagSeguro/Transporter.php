<?php

namespace Essencials\PagSeguro;

use \GuzzleHttp\Client;

use \Essencials\Model\PagseguroOrder;

class Transporter {

    public static function createSession()
    {
        $client = new Client();
        $response = $client->request('POST', Config::getUrlSessions() . "?" .
                http_build_query(Config::getAuthentication()), ["verify" => false]);

        $xmlString = $response->getBody()->getContents();
        $xml = simplexml_load_string($xmlString);

        return ((string)$xml->id);
    }

    public static function setTransactions(Payment $payment
            , int $cdUsuario, $vlTotalBoleto = 0)
    {
        $client = new Client();
        $queryUrl = Config::getTransactions() . "?" . http_build_query(Config::getAuthentication());

        $response = $client->request('POST', $queryUrl, [
                    'verify' => false,
                    'headers' => [
                        'Content-Type'=>'application/xml'
                    ],
                    'body'=>$payment->getDOMDocument()->saveXML()
                ]);

        $xmlString = $response->getBody()->getContents();
        $xml = simplexml_load_string($xmlString);

        $email = Config::getAuthentication();
        $pagSeguroOrder = new PagseguroOrder(); 
        $pagSeguroOrder->getBegin();

        try {

            if($vlTotalBoleto > 2) {
                $msgAnotation = "Valor adicionado: {$vlTotalBoleto} [BOLETO]";
            }  else {
                $msgAnotation = "Valor adicionado: {$xml->grossAmount}, Juros pagseguro: {$xml->feeAmount} e Valor recebido: {$xml->netAmount} [{$xml->gatewaySystem->establishmentCode}::{$xml->gatewaySystem->acquirerName}]";
            }
            
            $idOrder = $pagSeguroOrder->saveOrder(
                  $cdUsuario
                , $xml->reference
                , $xml->code
                , $xml->date
                , $email['email']
                , $xml->sender->documents[0]->document->type . ": " . $xml->sender->documents[0]->document->value
                , $xml->shipping->type
                , $xml->shipping->cost
                , $msgAnotation
                , $xml->type
                , $xml->status
                , $xml->sender->name
                , $xml->sender->email
                , $xml->shipping->address->street
                , $xml->shipping->address->number
                , $xml->shipping->address->complement
                , $xml->shipping->address->district
                , $xml->shipping->address->city
                , $xml->shipping->address->state
                , $xml->shipping->address->postalCode
                , '('. $xml->sender->phone->areaCode .')'. $xml->sender->phone->number
                , $xml->itemCount
                , $xml->installmentCount ? $xml->installmentCount : 1 );

            $idOrderItems = $pagSeguroOrder->saveOrderItems(
                  $idOrder
                , $cdUsuario
                , $xml->reference
                , $xml->items->item->id
                , $xml->items->item->description
                , (float) $xml->items->item->amount
                , $xml->items->item->quantity
                , (float) $xml->shipping->cost);

            $idOrderStatus = $pagSeguroOrder->saveOrderStatus( $idOrder
                                                         , $cdUsuario
                                                         , $xml->reference
                                                         , $xml->status
                                                         , $xml->code
                                                         , ''
                                                         , $xml->date );

            $result = $pagSeguroOrder->saveOrderValor(  $idOrder,
                                $cdUsuario,
                                $xml->reference,
                                $xml->code,
                                (float) $xml->grossAmount,
                                (float) $xml->discountAmount,
                                (float) $xml->feeAmount,
                                (float) $xml->netAmount,
                                (float) $xml->extraAmount,
                                $xml->paymentLink );

            $pagSeguroOrder->getCommit();

            return ['status' => PagseguroOrder::SUCCESS
                  , 'idOrderStatus' => $idOrderStatus];

        } catch (\Exception $ex) {
            $pagSeguroOrder->getRollback();
            throw new \Exception(PagseguroOrder::ERROR . ': ' . $ex->getMessage());
        }
    }
        
    /**
     * https://ws.sandbox.pagseguro.uol.com.br/v3/transactions/notifications/C3357905EA6FEA6F5D2664E85F83E82CF68F?email=carloseduardophp@gmail.com&token=33F14C8920584CB89114D64FD73F1344
     * 
     * file_put_contents('./arquivo.log', "carloss::" . $xml->reference);
     * 
     * @param type $transacaoCode
     * @return type
     */
    public static function  setUpdateStatus($transacaoCode)
    {
        $client = new Client();
        $url = Config::getUrlTransaction() . "/{$transacaoCode}?" . http_build_query(Config::getAuthentication());

        $response = $client->request('GET', $url, ['verify' => false]);

        $xmlString = $response->getBody()->getContents();
        $xml = simplexml_load_string($xmlString);

        $transactId = (string) $xml->code;
        $reference = (string) $xml->reference;
        $idStatus = (int) $xml->status;

        file_put_contents('./arquivo.log', "carloss::" . $xml->reference);
        
        $txReference = explode('.', base64_decode($reference));
        $idUsuario = $txReference[2];

        $dataHora = new \DateTime();
        $dataHora = date("Y-m-d H:i:s", $dataHora->getTimestamp());
        $pagSeguroOrder = new PagseguroOrder(); 
        $pagSeguroOrder->getBegin();

        try {

            $idOrderStatus = $pagSeguroOrder->updateOrderStatus( $idStatus
                                                               , $idUsuario
                                                               , $reference
                                                               , $transacaoCode
                                                               , $transactId
                                                               , $dataHora );

            $pagSeguroOrder->getCommit();

            return ['status' => PagseguroOrder::SUCCESS
                  , 'idOrderStatus' => $idOrderStatus];

        } catch (\Exception $ex) {
            $pagSeguroOrder->getRollback();
            throw new \Exception(PagseguroOrder::ERROR . ': ' . $ex->getMessage());
        }
    }
}