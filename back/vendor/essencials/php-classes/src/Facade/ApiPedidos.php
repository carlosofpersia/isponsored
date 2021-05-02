<?php

namespace Essencials\Facade;

/**
 * Description of ApiVitrine
 *
 * @author carloss
 */
class ApiPedidos
{
    const ANDAMENTO_FRETE_10_PERCENTE = 1;
    const ANDAMENTO_FRETE_50_PERCENTE = 2;
    const ANDAMENTO_FRETE_100_PERCENTE = 3;
    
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
