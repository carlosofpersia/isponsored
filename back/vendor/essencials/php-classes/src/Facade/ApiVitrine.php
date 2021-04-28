<?php

namespace Essencials\Facade;

/**
 * Description of ApiVitrine
 *
 * @author carloss
 */
class ApiVitrine {
    
    const TIPO_PRODUTO_FISICO = 1;
    const TIPO_PRODUTO_PICO = 2;
    const TIPO_PRODUTO_EMPRESA = 3;
    const TIPO_PRODUTO_BARCODE = 7;

    public static function arrProdutos($arr) {
        return [
            'cdProduto' => (int) $arr["id_produto"],
            'nuCodigo' => (int) $arr["nu_codigo"] ? $arr["nu_codigo"]: ($arr["tx_referencia"] ? $arr["tx_referencia"] : $arr["id_produto"]),
            'cdEmpresa' => (int) $arr["id_empresa"],
            'cdUsuario' => (int) $arr["id_usuario"],
            'cdPedidoFormaCompra' => (int) $arr["id_pedido_forma_compra"],
            'noPedidoFormaCompra' => $arr["no_forma_compra"],
            'cdTipoProduto' => (int) $arr["id_tipo_produto"],
            'noTipoProduto' => $arr["no_tipo_produto"],
            'noProduto' => $arr["no_produto"],
            'nuNcm' => $arr["nu_ncm"],
            'nuCodigoBarras' => $arr["nu_codigo_barras"],
            'txResumo' => $arr["tx_resumo"],
            'txDescricao' => $arr["ds_produto"],
            'vlProduto' => (float) ($arr["vl_produto"] ? $arr["vl_produto"] : 0.0),
            'vlPromocional' => (float) ($arr["vl_promocional"] ? $arr["vl_promocional"] : 0.0),
            'vlFrete' => (float) ($arr["vl_frete"] ? $arr["vl_frete"] : 0.0),
            'vlEntradaMinima' => (int) $arr["vl_entrada_minima"],
            'nuEstoque' => $arr["nu_estoque"],
            'isDestaque' => $arr["is_destaque"] == 1 ? true : false,
            'isAtivo' => $arr["is_ativo"] == 1 ? true : false,
            'nuLargura' => (int) $arr["nu_largura"],
            'nuAltura' => (int) $arr["nu_altura"],
            'nuComprimento' => (int) $arr["nu_comprimento"],
            'txEmailOnlyUser' => $arr["tx_email_only_user"],
            'nuPeso' => (int) $arr["nu_peso"]
        ];
    }
    public static function arrImagens($arr) {
        return [
            'cdImagem' => (int) $arr["id_imagem"],
            'cdProduto' => (int) $arr["id_produto"],
            'isCapa' => (int) $arr["is_capa"],
            'txPath' => $arr["tx_path"]
        ];
    }
    public static function arrCategorias($arr) {
        return [
            'cdCategoria' => (int) $arr["id_categoria"],
            'noCategoria' => $arr["no_categoria"]
        ];
    }
    public static function arrTipoProduto($arr) {
        return [
            'cdTipoProduto' => (int) $arr["id_tipo_produto"],
            'noTipoProduto' => $arr["no_tipo_produto"]
        ];
    }
}
