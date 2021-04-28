<?php

namespace Essencials\DB;

class Sql {

    const HOSTNAME = "localhost";
    const USERNAME = "u573575673_mspon";
    const PASSWORD = "Sk8456Mudar";
    const DBNAME = "u573575673_ispon";

    private $conn;

    public function __construct()
    {
        $this->conn = new \PDO(
                "mysql:dbname=" . Sql::DBNAME . ";host=" . Sql::HOSTNAME
                , Sql::USERNAME
                , Sql::PASSWORD
                , array(\PDO::ATTR_PERSISTENT => true)
        );        
    }

    private function setParams($statement, $parameters = array()) {

        foreach ($parameters as $key => $value) {

            $this->bindParam($statement, $key, $value);
        }
    }

    private function bindParam($statement, $key, $value) {

        $statement->bindParam($key, $value);
    }

    public function query($rawQuery, $params = array()) {

        $stmt = $this->conn->prepare($rawQuery);

        $this->setParams($stmt, $params);

        $stmt->execute();
    }
  
    public function insert($rawQuery, $params = array()) {

        $stmt = $this->conn->prepare($rawQuery);

        $this->setParams($stmt, $params);

        $stmt->execute();

        return $this->conn->lastInsertId();
    }

    public function select($rawQuery, $params = array()): array {

        $stmt = $this->conn->prepare($rawQuery);

        $this->setParams($stmt, $params);

        $stmt->execute();

        return $stmt->fetchAll(\PDO::FETCH_ASSOC);
    }
    
    public function transactionBegin()
    {
        $this->conn->setAttribute(\PDO::ATTR_ERRMODE, \PDO::ERRMODE_EXCEPTION);

        return $this->conn->beginTransaction();
  //$dbh->exec("insert into staff (id, first, last) values (23, 'Joe', 'Bloggs')");
  //$dbh->exec("insert into salarychange (id, amount, changedate) values (23, 50000, NOW())");

    }

    public function commit()
    {
        return $this->conn->commit();
    }

    public function rollback()
    {
        return $this->conn->rollBack();
    }

    /*





        /*
        
        try {
    // First of all, let's begin a transaction
    $db->beginTransaction();

    // A set of queries; if one fails, an exception should be thrown
    $db->query('first query');
    $db->query('second query');
    $db->query('third query');

    // If we arrive here, it means that no exception was thrown
    // i.e. no query has failed, and we can commit the transaction
    $db->commit();
} catch (Exception $e) {
    // An exception has been thrown
    // We must rollback the transaction
    $db->rollback();
}

--------------------------------------------------------------
     * 
     * 
     * 
        $results = $this->_sql->insert("CALL sp_pagseguro_order_valor_save (
                  :pidorder
                , :id_usuario
                , :tx_reference
                , :pdescode
                , :pvlgrossamount
                , :pvldiscountamount
                , :pvlfeeamount
                , :pvlnetamount
                , :pvlextraamount
                , :pdespaymentlink
                )", [ 
                  ':pidorder'          => $idPagseguroOrder
                , ':id_usuario'        => $idUsuario
                , ':tx_reference'      => $txReference
                , ':pdescode'          => $descode
                , ':pvlgrossamount'    => $grossAmount
                , ':pvldiscountamount' => $discountAmount
                , ':pvlfeeamount'      => $feeAmount
                , ':pvlnetamount'      => $netAmount
                , ':pvlextraamount'    => $extraAmount
                , ':pdespaymentlink'   => $paymentLink

        ]);
             * 
             * return $idPagseguroOrder;


--------------------------------------------------------------


try {
  $dbh = new PDO('odbc:SAMPLE', 'db2inst1', 'ibmdb2', 
      array(PDO::ATTR_PERSISTENT => true));
  echo "Connected\n";
} catch (Exception $e) {
  die("Unable to connect: " . $e->getMessage());
}

try {  
  $dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

  $dbh->beginTransaction();
  $dbh->exec("insert into staff (id, first, last) values (23, 'Joe', 'Bloggs')");
  $dbh->exec("insert into salarychange (id, amount, changedate) 
      values (23, 50000, NOW())");
  $dbh->commit();
  
} catch (Exception $e) {
  $dbh->rollBack();
  echo "Failed: " . $e->getMessage();
}

    */

}
