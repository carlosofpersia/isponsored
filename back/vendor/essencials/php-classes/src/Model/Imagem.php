<?php

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Imagem extends Model {

    const SUCCESS = "ORDER-SUCCESS";
    const ERROR = "ORDER-ERROR";

    public static $ARR_FULL_PATH = [];
    
    private $_sql;

    public function __construct($sql = null)
    {
        if( $sql ) {
            $this->_sql = $sql;
        } else {
            $this->_sql = new Sql();
        }
        
    }
    
    public function getImagensUsuario($cdUsuario) {
        $query = " SELECT img.id as id_imagem
                      , img.tx_extensao
                      , img.tx_path 
                   FROM usuario_imagem usu_img 
             INNER JOIN imagem img ON usu_img.id_imagem = img.id
                  WHERE usu_img.id_usuario = :cdUsuario ";

        $results = $this->_sql->select($query, [':cdUsuario' => $cdUsuario]);
        return $results;
    }
    
    public function getImagensEmpresa($cdEmpresa) {

        $query = " SELECT empresa_imagem.id_empresa as cd_empresa
                        , empresa_imagem.id_imagem as cd_imagem
                        , empresa_imagem.is_main
                        , imagem.tx_extensao
                        , imagem.tx_path 
                     FROM empresa_imagem 
          LEFT OUTER JOIN imagem ON empresa_imagem.id_imagem = imagem.id
                    WHERE empresa_imagem.id_empresa = :cdEmpresa ";

        $results = $this->_sql->select($query, [':cdEmpresa' => $cdEmpresa]);
        return $results;
    }

    public function saveImage($extensao, $pathFull) {

        try {
            $query = " INSERT INTO imagem (tx_extensao, tx_path) VALUES (:tx_extensao, :tx_path)";
            $id = $this->_sql->insert($query, [
                ':tx_extensao' => $extensao
              , ':tx_path'   => $pathFull
            ]);
            return $id;
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }
    }

    public static function saveImageEmpresa($photos, $cdEmpresa, $pathUpload, $extensao)
    {
        $fileEncode = $photos['photo'];
        $cdPhoto = $photos['cdPhoto'];
        if( $fileEncode ) {
            $namePhoto = md5(uniqid(rand(), true));
            $extensao = $extensao ? $extensao : 'png';
            $fileName = $cdEmpresa . '_' . $namePhoto . '.' . $extensao;
            $binaryData = base64_decode($fileEncode, true);
            if( !$binaryData ) {
                $encodeData = base64_encode(file_get_contents($fileEncode));
                $binaryData = base64_decode($encodeData);
            }
            $pathUpload = $pathUpload ? $pathUpload : "./assets/empresas/{$cdEmpresa}/";
            if( is_dir("./assets/empresas/{$cdEmpresa}") == false ) {
                mkdir("./assets/empresas/{$cdEmpresa}");
            }
            $pathFull = $pathUpload . $fileName;
            unlink($pathFull);
            file_put_contents($pathFull, $binaryData);
            $arrSuccess[$key]['pathFull'] = $pathFull;
            $arrSuccess[$key]['fileName'] = $fileName;
            $arrSuccess[$key]['cdPhoto'] = $cdPhoto;
        }
        return $pathFull;
    }

    
    public static function saveImageEmpresaProduto($photos, $cdEmpresa, $pathUpload, $extensao) {
        
        $fileEncode = $photos['photo'];
        $cdPhoto = $photos['cdPhoto'];
        if( $fileEncode ) {
            $namePhoto = md5(uniqid(rand(), true));
            $extensao = $extensao ? $extensao : 'png';
            $fileName = $cdEmpresa . '_' . $namePhoto . '.' . $extensao;
            $binaryData = base64_decode($fileEncode, true);
            if( !$binaryData ) {
                $encodeData = base64_encode(file_get_contents($fileEncode));
                $binaryData = base64_decode($encodeData);
            }
            $pathUpload = $pathUpload ? $pathUpload : "./assets/empresas/{$cdEmpresa}/produtos/";
            if( is_dir("./assets/empresas/{$cdEmpresa}") == false ) {
                mkdir("./assets/empresas/{$cdEmpresa}");
                mkdir("./assets/empresas/{$cdEmpresa}/produtos/");
            }
            $pathFull = $pathUpload . $fileName;
            unlink($pathFull);
            file_put_contents($pathFull, $binaryData);
            $arrSuccess[$key]['pathFull'] = $pathFull;
            $arrSuccess[$key]['fileName'] = $fileName;
            $arrSuccess[$key]['cdPhoto'] = $cdPhoto;
        }
        return $pathFull;
    }

    public static function saveImageUsuario($cdUsuario, $photos, $pathUpload, $extensao) {
        
        $fileEncode = $photos['photo'];
        $cdPhoto = $photos['cdPhoto'];
        if( $fileEncode ) {
            $namePhoto = md5(uniqid(rand(), true));
            $extensao = $extensao ? $extensao : 'png';
            $fileName = $cdUsuario . '_' . $namePhoto . '.' . $extensao;
            $binaryData = base64_decode($fileEncode, true);
            if( !$binaryData ) {
                $encodeData = base64_encode(file_get_contents($fileEncode));
                $binaryData = base64_decode($encodeData);
            }
            $pathUpload = $pathUpload ? $pathUpload : "./assets/usuarios/{$cdUsuario}/";
            if( is_dir($pathUpload) === false ) {
                mkdir($pathUpload);
            }
            $pathFull = $pathUpload . $fileName;
            unlink($pathFull);
            file_put_contents($pathFull, $binaryData);
            $arrSuccess[$key]['pathFull'] = $pathFull;
            $arrSuccess[$key]['fileName'] = $fileName;
            $arrSuccess[$key]['cdPhoto'] = $cdPhoto;
        }
        return $pathFull;
    }
       
    public function excluirImage( $cdImagem ) {
        try {
            $query = " DELETE FROM imagem
                             WHERE id = :cdImagem ";

            $this->_sql->query($query, [
                ':cdImagem' => (int) $cdImagem
            ]);
        } catch (\Exception $ex) {
            throw new \Exception($ex->getMessage());
        }        
    }

    public function getImagem($cdImagem) {
        $query = " SELECT id as id_imagem
                        , tx_path 
                     FROM imagem 
                    WHERE id = :cdImagem ";

        $results = $this->_sql->select($query, [':cdImagem' => $cdImagem]);
        return $results;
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
