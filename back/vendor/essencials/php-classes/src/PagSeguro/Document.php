<?php

namespace Essencials\PagSeguro;

/*
use \Exception;
use \DOMDocument;
use \DOMElement;
*/
/**
 * Description of Sender
 *
 * @author carloss
 */
class Document {

    private $type;
    private $value;

    const CPF = "CPF";
    const CNPJ = "CNPJ";

    public function __construct(string $type, string $value) {
        if (!$value) {
            throw new \Exception("Informe o valor do documento.");
        }
        switch ($type) {
            case Document::CPF:
                if (!Document::isValidCPF($value)) {
                    throw new \Exception("CPF inválido.");
                }
                break;
        }
        $this->type = $type;
        $this->value = $value;
    }

    function getType() {
        return $this->type;
    }

    function getValue() {
        return $this->value;
    }

    function setType($type) {
        $this->type = $type;
    }

    function setValue($value) {
        $this->value = $value;
    }

    public static function isValidCPF($number): bool {
        $number = preg_replace('/[^0-9]/', '', (string) $number);
        if (strlen($number) != 11)
            return false;
        for ($i = 0, $j = 10, $sum = 0; $i < 9; $i++, $j--)
            $sum += $number{$i} * $j;
        $rest = $sum % 11;
        if ($number{9} != ($rest < 2 ? 0 : 11 - $rest))
            return false;
        for ($i = 0, $j = 11, $sum = 0; $i < 10; $i++, $j--)
            $sum += $number{$i} * $j;
        $rest = $sum % 11;
        return ($number{10} == ($rest < 2 ? 0 : 11 - $rest));
    }

    public function getDOMElement() : \DOMElement {
        
        $dom = new \DOMDocument();

        $document = $dom->createElement("document");
        $document = $dom->appendChild($document);
        
        $type = $dom->createElement("type", $this->type);
        $type = $document->appendChild($type);
        
        $value = $dom->createElement("value", $this->value);
        $value = $document->appendChild($value);
        
        return $document;
    }
}

/*
        <documents>
            <document>
                <type>CPF</type>
                <value>22111944785</value>
            </document>
        </documents>
 */


