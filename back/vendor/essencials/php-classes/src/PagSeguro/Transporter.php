<?php

namespace Essencials\PagSeguro;

use \GuzzleHttp\Client;

use \Essencials\Model\PagSeguroOrder;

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

    public static function setTransaction(Payment $payment)
    {
        $client = new Client();
        
        $response = $client->request('POST', Config::getUrlTransaction() . "?" .
                http_build_query(Config::getAuthentication()), [
                    "verify" => false,
                    'headers' => [
                        'Content-Type'=>'application/xml'
                    ],
                    'body'=>$payment->getDOMDocument()->saveXML()
                ]);

        $xmlString = $response->getBody()->getContents();
        $xml = simplexml_load_string($xmlString);

        $reference = $xml->reference;

        
        $pagSeguroOrder = new PagSeguroOrder();

        $pagSeguroOrder->save(  $xml->code,
                                $xml->reference,
                                (float) $xml->grossAmount,
                                (float) $xml->discountAmount,
                                (float) $xml->feeAmount,
                                (float) $xml->netAmount,
                                (float) $xml->extraAmount,
                                "" );
/*
        $xml->status;
        $xml->lastEventDate;
        $xml->establishmentCode;//1056784170
        $xml->acquirerName;//CIELO
*/
        var_dump($xml);
        
        return $xml;
    }
    
}


/*

"object(SimpleXMLElement)#104 (19) {
  ["date"]=>
  string(29) "2020-02-04T23:27:29.000-03:00"
  ["code"]=>
  string(36) "F1F2A14C-45B2-43D9-88E1-BB68D0AC0435"
  ["reference"]=>
  string(28) "V0FMTEVULjE1ODA4Njk2NDcuMTQ="
  ["type"]=>
  string(1) "1"
  ["status"]=>
  string(1) "2"
  ["lastEventDate"]=>
  string(29) "2020-02-04T23:27:31.000-03:00"
  ["paymentMethod"]=>
  object(SimpleXMLElement)#117 (2) {
    ["type"]=>
    string(1) "1"
    ["code"]=>
    string(3) "101"
  }
  ["grossAmount"]=>
  string(5) "17.00"
  ["discountAmount"]=>
  string(4) "0.00"
  ["feeAmount"]=>
  string(4) "1.08"
  ["netAmount"]=>
  string(5) "15.92"
  ["extraAmount"]=>
  string(4) "0.00"
  ["escrowEndDate"]=>
  string(29) "2020-03-05T23:27:31.000-03:00"
  ["installmentCount"]=>
  string(1) "1"
  ["itemCount"]=>
  string(1) "1"
  ["items"]=>
  object(SimpleXMLElement)#123 (1) {
    ["item"]=>
    object(SimpleXMLElement)#96 (4) {
      ["id"]=>
      string(10) "1580869661"
      ["description"]=>
      string(71) "ADD Fundos para a Carteira do Usuïrio::Carlos Eduardo14 em: 04/02/2020"
      ["quantity"]=>
      string(1) "1"
      ["amount"]=>
      string(5) "17.00"
    }
  }
  ["sender"]=>
  object(SimpleXMLElement)#99 (4) {
    ["name"]=>
    string(14) "Carlos Eduardo"
    ["email"]=>
    string(46) "c26377573866200400986@sandbox.pagseguro.com.br"
    ["phone"]=>
    object(SimpleXMLElement)#96 (2) {
      ["areaCode"]=>
      string(2) "61"
      ["number"]=>
      string(9) "996711594"
    }
    ["documents"]=>
    object(SimpleXMLElement)#122 (1) {
      ["document"]=>
      object(SimpleXMLElement)#108 (2) {
        ["type"]=>
        string(3) "CPF"
        ["value"]=>
        string(11) "97714267100"
      }
    }
  }
  ["shipping"]=>
  object(SimpleXMLElement)#115 (3) {
    ["address"]=>
    object(SimpleXMLElement)#122 (8) {
      ["street"]=>
      string(17) "Asa Norte Blobo C"
      ["number"]=>
      string(3) "221"
      ["complement"]=>
      string(16) "proximo semaforo"
      ["district"]=>
      string(9) "asa norte"
      ["city"]=>
      string(9) "brasïlia"
      ["state"]=>
      string(2) "DF"
      ["country"]=>
      string(3) "BRA"
      ["postalCode"]=>
      string(8) "70766530"
    }
    ["type"]=>
    string(1) "1"
    ["cost"]=>
    string(4) "0.00"
  }
  ["gatewaySystem"]=>
  object(SimpleXMLElement)#116 (10) {
    ["type"]=>
    string(5) "cielo"
    ["rawCode"]=>
    object(SimpleXMLElement)#122 (0) {
    }
    ["rawMessage"]=>
    object(SimpleXMLElement)#96 (0) {
    }
    ["normalizedCode"]=>
    object(SimpleXMLElement)#108 (0) {
    }
    ["normalizedMessage"]=>
    object(SimpleXMLElement)#106 (0) {
    }
    ["authorizationCode"]=>
    string(1) "0"
    ["nsu"]=>
    string(1) "0"
    ["tid"]=>
    string(1) "0"
    ["establishmentCode"]=>
    string(10) "1056784170"
    ["acquirerName"]=>
    string(5) "CIELO"
  }
}
object(SimpleXMLElement)#99 (1) {
  [0]=>
  string(28) "V0FMTEVULjE1ODA4Njk2NDcuMTQ="
}
"


 * 
 * 
 *  */