<?php 

namespace Essencials\Model;

use \Essencials\DB\Sql;
use \Essencials\Model;

class Produtos extends Model {


/*
INSERT INTO `produto`(`id`, `id_empresa`, `id_usuario`, `id_imagem`, `nu_codigo`, `no_produto`, `nu_ncm`, `nu_codigo_barras`, `tx_referencia`, `tx_resumo`, `ds_produto`, `vl_produto`, `vl_promocional`, `vl_frete`, `largura`, `altura`, `comprimento`, `nu_peso`, `nu_destaque`, `is_estoque`, `is_ativo`, `dt_datetime`) VALUES ([value-1],[value-2],[value-3],[value-4],[value-5],[value-6],[value-7],[value-8],[value-9],[value-10],[value-11],[value-12],[value-13],[value-14],[value-15],[value-16],[value-17],[value-18],[value-19],[value-20],[value-21],[value-22])
*/

	public static function listAll()
	{
		$sql = new Sql();
		return $sql->select("SELECT * FROM produto ORDER BY no_produto");
	}

	public function get($id)
	{
		$sql = new Sql();
		$results = $sql->select("SELECT * FROM produtos WHERE id = :id", [
			':id'=>$id
		]);
		$this->setData($results[0]);
	}

	public static function checkList($list)
	{
		foreach ($list as &$row) {
			$p = new Produtos();
			$p->setData($row);
			$row = $p->getValues();
		}
		return $list;
	}

	public function save()
	{

		$sql = new Sql();

		$results = $sql->select("CALL sp_products_save(:idproduct, :desproduct, :vlprice, :vlwidth, :vlheight, :vllength, :vlweight, :desurl)", array(
			":idproduct"=>$this->getidproduct(),
			":desproduct"=>$this->getdesproduct(),
			":vlprice"=>$this->getvlprice(),
			":vlwidth"=>$this->getvlwidth(),
			":vlheight"=>$this->getvlheight(),
			":vllength"=>$this->getvllength(),
			":vlweight"=>$this->getvlweight(),
			":desurl"=>$this->getdesurl()
		));

		$this->setData($results[0]);

	}

	public function delete()
	{
		$sql = new Sql();
		$sql->query("DELETE FROM produtos WHERE id = :id", [
			':id'=>$this->getId()
		]);
	}
	
	
	public function getCategories()
	{
		$sql = new Sql();

		return $sql->select("
			SELECT * FROM produto_categoria a 
			   INNER JOIN tb_productscategories b ON a.id = b.id_produto
			        WHERE b.id = :id
		", [
			':id'=>$this->getId()
		]);

	}
	
	public function checkPhoto()
	{
		if (file_exists(
			$_SERVER['DOCUMENT_ROOT'] . DIRECTORY_SEPARATOR . 
			"res" . DIRECTORY_SEPARATOR . 
			"site" . DIRECTORY_SEPARATOR . 
			"img" . DIRECTORY_SEPARATOR . 
			"products" . DIRECTORY_SEPARATOR . 
			$this->getidproduct() . ".jpg"
			)) {

			$url = "/res/site/img/products/" . $this->getidproduct() . ".jpg";
		} else {
			$url = "/res/site/img/product.jpg";
		}
		return $this->setdesphoto($url);

	}

	public function getValues()
	{
		$this->checkPhoto();
		$values = parent::getValues();
		return $values;
	}

	public function setPhoto($file)
	{
		$extension = explode('.', $file['name']);
		$extension = end($extension);
		switch ($extension) {
			case "jpg":
			case "jpeg":
			$image = imagecreatefromjpeg($file["tmp_name"]);
			break;
			case "gif":
			$image = imagecreatefromgif($file["tmp_name"]);
			break;
			case "png":
			$image = imagecreatefrompng($file["tmp_name"]);
			break;
		}
		$dist = $_SERVER['DOCUMENT_ROOT'] . DIRECTORY_SEPARATOR . 
			"res" . DIRECTORY_SEPARATOR . 
			"site" . DIRECTORY_SEPARATOR . 
			"img" . DIRECTORY_SEPARATOR . 
			"products" . DIRECTORY_SEPARATOR . 
			$this->getId() . ".jpg";
		imagejpeg($image, $dist);
		imagedestroy($image);
		$this->checkPhoto();

	}
/*
	public function getFromURL($desurl)
	{
		$sql = new Sql();
		$rows = $sql->select("SELECT * FROM produto WHERE desurl = :desurl LIMIT 1", [
			':desurl'=>$desurl
		]);
		$this->setData($rows[0]);
	}

	public static function getPage($page = 1, $itemsPerPage = 10)
	{

		$start = ($page - 1) * $itemsPerPage;

		$sql = new Sql();

		$results = $sql->select("
			SELECT SQL_CALC_FOUND_ROWS *
			FROM tb_products 
			ORDER BY desproduct
			LIMIT $start, $itemsPerPage;
		");

		$resultTotal = $sql->select("SELECT FOUND_ROWS() AS nrtotal;");

		return [
			'data'=>$results,
			'total'=>(int)$resultTotal[0]["nrtotal"],
			'pages'=>ceil($resultTotal[0]["nrtotal"] / $itemsPerPage)
		];

	}

	public static function getPageSearch($search, $page = 1, $itemsPerPage = 10)
	{

		$start = ($page - 1) * $itemsPerPage;

		$sql = new Sql();

		$results = $sql->select("
			SELECT SQL_CALC_FOUND_ROWS *
			FROM tb_products 
			WHERE desproduct LIKE :search
			ORDER BY desproduct
			LIMIT $start, $itemsPerPage;
		", [
			':search'=>'%'.$search.'%'
		]);

		$resultTotal = $sql->select("SELECT FOUND_ROWS() AS nrtotal;");

		return [
			'data'=>$results,
			'total'=>(int)$resultTotal[0]["nrtotal"],
			'pages'=>ceil($resultTotal[0]["nrtotal"] / $itemsPerPage)
		];

	}
*/
}
