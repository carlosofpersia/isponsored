<?php

namespace Essencials\Facade;

use \Essencials\Model\PagseguroOrderStatus;
use \Essencials\Model\Telefones;
use \Essencials\Model\Enderecos;
use \Essencials\Model\Imagem;
use \Essencials\Utils;

use Essencials\Model\Usuarios;

/**
 * Description of ApiLogin
 *
 * @author carloss
 */
class ApiLogin {
    
    const AUTH_STRATEGY_TIPO_LOGIN = 1;
    const AUTH_STRATEGY_TIPO_GOOGLE = 2;
    const AUTH_STRATEGY_TIPO_FACEBOOK = 3;

    public function dadosUsuario($rsUsuario) {

        if (isset($rsUsuario) && isset($rsUsuario[0])) {
            $objUsuario = $rsUsuario[0];

            $result = [];

            $result['isAtivo'] = ($objUsuario["is_ativo"] == 1) ? true : false;
            $result['isLoginMain'] = ($objUsuario["is_login_main"] == 1) ? true : false;
            $result['cdLogin'] = $objUsuario['id_login'];

            $cdUsuario = (int) $objUsuario["id_usuario"];
            $result['cdUsuario'] = $cdUsuario;
            $result['noNome'] = $objUsuario["no_nome"];
            $result['nuCpf'] = $objUsuario["nu_cpf"];
            $result['txSobremim'] = $objUsuario["tx_sobremim"];
            $result['txDescricao'] = $objUsuario["tx_descricao"];
            $result['isNewsletter'] = ($objUsuario["is_newsletter"]) == 1 ? true : false;
            $result['txEmail'] = $objUsuario["email_principal"];
            $result['dtNascimento'] = date_format(date_create($objUsuario["dt_nascimento"]), 'd/m/Y');
            $result['nuIdade'] = Utils::descobrirIdade($objUsuario["dt_nascimento"]);

            $result['txTelefone'] = [];
            $rsTelefones = Telefones::getIsMainByCdUsuario($cdUsuario);
            $result['txTelefoneCompleto'] = '';
            if(array_key_exists(0, $rsTelefones) 
                    && $rsTelefones[0][is_main] == true) {
                $telefone = $rsTelefones[0];
                $result['txTelefone'] = [
                    'cdTelefone' => $telefone['id_telefone'],
                    'txDdd' => $telefone['tx_ddd'],
                    'txTelefone' => $telefone['tx_telefone'],
                    'nuRamal' => $telefone['nu_ramal'],
                    'isMain' => $telefone['is_main']
                ];
                $result['txTelefoneCompleto'] = $telefone['tx_ddd'] . $telefone['tx_telefone'];
            }

            $rsEndereco = Enderecos::getIsMainByCdUsuario($cdUsuario);
            $result['txEndereco'] = [
                    'txLatitude' => '',
                    'txLongitude' => '',
                    'cdEndereco' => '',
                    'postalCode' => '',
                    'street' => '',
                    'streetResume' => '',
                    'number' => '',
                    'complement' => '',
                    'district' => '',
                    'city' => '',
                    'state' => '',
                    'country' => '',
                    'isEnvioCorreios' => '',
                    'isMain' => '',
                ];
            if(array_key_exists(0, $rsEndereco) 
                    && $rsEndereco[0]['is_main'] == true ) {
                $endereco = $rsEndereco[0];
                $result['txEndereco'] = [
                    'txLatitude' => $endereco["tx_latitude"],
                    'txLongitude' => $endereco["tx_longitude"],
                    'cdEndereco' => $endereco['id_endereco'],
                    'postalCode' => $endereco['nu_cep'],
                    'street' => $endereco['tx_endereco'],
                    'streetResume' => $endereco['tx_endereco_resumido'],
                    'number' => $endereco['tx_numero'],
                    'complement' => $endereco['tx_complemento'],
                    'district' => $endereco['tx_bairro'],
                    'city' => $endereco['tx_cidade'],
                    'state' => $endereco['tx_uf'],
                    'country' => $endereco['tx_pais'],
                    'isEnvioCorreios' => $endereco['is_envio_correios'],
                    'isMain' => $endereco['is_main']
                ];
            }
            $imagem = new Imagem();
            $rsImagens = $imagem->getImagensUsuario($cdUsuario);
            $result['arrImagens'] = [];
            foreach ($rsImagens as $key => $imagem) {
                $result['arrImagens'][$key] = [
                    'cdImagem' => $imagem['id_imagem'],
                    'txExtensao' => $imagem['tx_extensao'],
                    'txPath' => $imagem['tx_path']
                ];
            }

            $pagSeguroOrderStatus = new PagseguroOrderStatus();
            $valorTotalByUsuario = $pagSeguroOrderStatus->getValorTotalByUsuario($cdUsuario);
            $result['vlSaldo'] = [
                'vlCreditoPago' => (float) $valorTotalByUsuario['vl_credito_pago'],
                'vlGastoCarteira' => (float) $valorTotalByUsuario['vl_gasto_carteira'],
                'vlSaldoLiquido' => (float) $valorTotalByUsuario['vl_saldo_liquido']
            ];

            return $result;
        } else {
            return null;
        }
    }
}