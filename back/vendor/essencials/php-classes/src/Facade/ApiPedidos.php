<?php

namespace Essencials\Facade;

/**
 * Description of ApiVitrine
 *
 * @author carloss
 */
class ApiPedidos
{
    public function receberPedido($cdPedido, $cdUsuario, $tipoCompra, $cdPedidoFormaCompra)
    {
        $dataRecebido = new \stdClass();
        $dataRecebido->cdPedido = $cdPedido;
        $dataRecebido->cdUsuario = $cdUsuario;
        $dataRecebido->txJustificativa = 'Recebido automaticamente - compra rapida tipoProduto::' . $tipoCompra . ', pedidoFormaCompra::' . $cdPedidoFormaCompra;
        $dataNow = new \DateTime();
        $timestampNow = $dataNow->getTimestamp();
        $dtRecebido = date("Y-m-d H:i:s", $timestampNow);
        $dataRecebido->dtRecebido = $dtRecebido;
        return $dataRecebido;
    }
}
