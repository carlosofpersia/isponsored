-- phpMyAdmin SQL Dump
-- version 4.8.5
-- https://www.phpmyadmin.net/
--
-- Host: 10.5.1.103:3306
-- Tempo de geração: 27/08/2019 às 01:33
-- Versão do servidor: 10.2.24-MariaDB
-- Versão do PHP: 7.2.18

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `u573575673_ispon`
--

-- --------------------------------------------------------

--
-- Estrutura para tabela `acesso_emails`
--

CREATE TABLE `acesso_emails` (
  `id` int(11) NOT NULL,
  `id_auth_strategy_tipo` int(11) NOT NULL,
  `tx_email` varchar(140) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tx_strategy_hash` varchar(140) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tx_strategy_nome` varchar(140) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tx_strategy_img` varchar(140) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tx_login` varchar(140) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tx_password` varchar(140) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dt_datetime` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Despejando dados para a tabela `acesso_emails`
--

INSERT INTO `acesso_emails` (`id`, `id_auth_strategy_tipo`, `tx_email`, `tx_strategy_hash`, `tx_strategy_nome`, `tx_strategy_img`, `tx_login`, `tx_password`, `dt_datetime`) VALUES
(1, 1, 'carloseduardophp@gmail.com', '', '', '', 'carloseduardophp@gmail.com', 'a765884f4d99cc66fb7e2abc9ffe4156', '2019-07-18 14:53:34');

-- --------------------------------------------------------

--
-- Estrutura para tabela `auth_strategy_tipo`
--

CREATE TABLE `auth_strategy_tipo` (
  `id` int(11) NOT NULL,
  `no_auth` varchar(60) DEFAULT NULL,
  `dt_datetime` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Despejando dados para a tabela `auth_strategy_tipo`
--

INSERT INTO `auth_strategy_tipo` (`id`, `no_auth`, `dt_datetime`) VALUES
(1, 'default', '2019-05-08 16:43:00'),
(2, 'gmail', '2019-05-08 16:52:00'),
(3, 'facebook', '2019-05-08 00:00:00');

-- --------------------------------------------------------

--
-- Estrutura para tabela `categoria`
--

CREATE TABLE `categoria` (
  `id` int(11) NOT NULL,
  `id_pai` int(11) DEFAULT NULL,
  `id_empresa` int(11) DEFAULT NULL,
  `no_categoria` varchar(60) NOT NULL,
  `st_ativo` tinyint(1) DEFAULT 1,
  `dt_datetime` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='os produtos são divididos por categoria.';

-- --------------------------------------------------------

--
-- Estrutura para tabela `empreendimento`
--

CREATE TABLE `empreendimento` (
  `id` int(11) NOT NULL,
  `no_empreendimento` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_ativo` tinyint(1) DEFAULT 1,
  `dt_datetime` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Despejando dados para a tabela `empreendimento`
--

INSERT INTO `empreendimento` (`id`, `no_empreendimento`, `is_ativo`, `dt_datetime`) VALUES
(2, 'ipedidos', 1, '2019-05-08 00:00:00'),
(3, 'ilavajato', 1, '2019-05-08 00:00:00'),
(4, 'iescola', 1, '2019-05-08 00:00:00'),
(5, 'iluzicity', 1, '2019-05-08 00:00:00');

-- --------------------------------------------------------

--
-- Estrutura para tabela `empresa`
--

CREATE TABLE `empresa` (
  `id` int(11) NOT NULL,
  `id_usuario` int(11) DEFAULT NULL,
  `no_razao_social` varchar(80) NOT NULL,
  `no_fantasia` varchar(80) NOT NULL,
  `nu_cnpj_cpf` varchar(14) NOT NULL,
  `nu_prazo_maximo` int(11) DEFAULT NULL,
  `vl_minimo` float DEFAULT NULL,
  `tx_inscricao` varchar(60) DEFAULT NULL,
  `ds_email_xml` text DEFAULT NULL,
  `is_ativo` tinyint(1) DEFAULT 1,
  `dt_datetime` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Despejando dados para a tabela `empresa`
--

INSERT INTO `empresa` (`id`, `id_usuario`, `no_razao_social`, `no_fantasia`, `nu_cnpj_cpf`, `nu_prazo_maximo`, `vl_minimo`, `tx_inscricao`, `ds_email_xml`, `is_ativo`, `dt_datetime`) VALUES
(1, 14, 'Carloss Bello Sposts', 'Bello Sposts', '97714267100333', 5, 2000, 'Curabitur non nulla sit amet nisl tempus convallis quis ac l', 'Cras ultricies ligula sed magna dictum porta. Proin eget tortor risus. Sed porttitor lectus nibh. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Quisque velit nisi, pretium ut lacinia in, elementum id enim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a.', 1, '2019-05-17 00:00:00'),
(2, 14, 'BL QueenB Store', 'QueenB', '02505646104999', 5, 1800, 'Curabitur arcu erat, accumsan id imperdiet et, porttitor at ', 'Nulla porttitor accumsan tincidunt. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Pellentesque in ipsum id orci porta dapibus.', 1, '2019-05-14 00:00:00'),
(3, 17, 'Ipedidos Cervejaria Razao Social', 'Ipedidos Cervejaria Fantasia', '33991192923456', 20, 2300, 'tx_inscricao', 'Cras ultricies ligula sed magna dictum porta. Proin eget tortor risus. Sed porttitor lectus nibh. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Quisque velit nisi, pretium ut lacinia in, elementum id enim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a.', 1, '2019-05-30 14:35:34');

-- --------------------------------------------------------

--
-- Estrutura para tabela `empresa_endereco`
--

CREATE TABLE `empresa_endereco` (
  `id_empresa` int(11) NOT NULL,
  `id_endereco` int(11) NOT NULL,
  `is_main` tinyint(1) DEFAULT NULL,
  `dt_datetime` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='enderecos do usuario, pode existir um que seja o para envio ';

--
-- Despejando dados para a tabela `empresa_endereco`
--

INSERT INTO `empresa_endereco` (`id_empresa`, `id_endereco`, `is_main`, `dt_datetime`) VALUES
(1, 1, 1, '2019-07-03 14:56:20'),
(1, 2, NULL, '2019-07-03 14:56:20');

-- --------------------------------------------------------

--
-- Estrutura para tabela `empresa_imagem`
--

CREATE TABLE `empresa_imagem` (
  `emi_emp_id` int(11) NOT NULL,
  `emi_img_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='Imagens da empresa.';

-- --------------------------------------------------------

--
-- Estrutura para tabela `empresa_telefone`
--

CREATE TABLE `empresa_telefone` (
  `id_empresa` int(11) NOT NULL,
  `id_telefone` int(11) NOT NULL,
  `is_main` tinyint(1) DEFAULT NULL,
  `dt_datetime` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='enderecos do usuario, pode existir um que seja o para envio ';

--
-- Despejando dados para a tabela `empresa_telefone`
--

INSERT INTO `empresa_telefone` (`id_empresa`, `id_telefone`, `is_main`, `dt_datetime`) VALUES
(1, 1, 1, '2019-07-03 14:06:14'),
(1, 2, NULL, '2019-07-03 14:06:14');

-- --------------------------------------------------------

--
-- Estrutura para tabela `endereco`
--

CREATE TABLE `endereco` (
  `id` int(11) NOT NULL,
  `id_usuario` int(11) DEFAULT NULL,
  `tx_localizacao_mapa` varchar(255) DEFAULT NULL,
  `nu_cep` int(11) NOT NULL,
  `tx_endereco` varchar(80) NOT NULL,
  `tx_endereco_resumido` varchar(45) DEFAULT NULL,
  `tx_numero` varchar(20) DEFAULT NULL,
  `tx_complemento` varchar(40) DEFAULT NULL,
  `tx_bairro` varchar(60) DEFAULT NULL,
  `tx_cidade` varchar(100) DEFAULT NULL,
  `tx_uf` varchar(2) DEFAULT NULL,
  `tx_pais` varchar(10) DEFAULT NULL,
  `is_envio_correios` tinyint(1) DEFAULT NULL,
  `is_main` tinyint(1) DEFAULT NULL,
  `dt_datetime` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='enderecos do usuario, pode existir um que seja o para envio ';

--
-- Despejando dados para a tabela `endereco`
--

INSERT INTO `endereco` (`id`, `id_usuario`, `tx_localizacao_mapa`, `nu_cep`, `tx_endereco`, `tx_endereco_resumido`, `tx_numero`, `tx_complemento`, `tx_bairro`, `tx_cidade`, `tx_uf`, `tx_pais`, `is_envio_correios`, `is_main`, `dt_datetime`) VALUES
(1, 14, '-16.209284, -47.922210', 72836100, 'Quadra 63 Lote 24', 'Q63L24ParqueAlvorada1LuzianiaGO72836100', '24', 'br040', 'Parque Alvorada 1', 'Luziânia', 'GO', 'Brasil', 1, 1, '2019-07-03 14:54:31'),
(2, 14, 'Carloss Bello Sports', 70799530, 'Asa Norte Blobo C', 'CLNBLOCOC', '221', 'proximo semaforo', 'asa norte', 'brasília', 'df', 'brasil', NULL, NULL, '2019-07-03 14:54:31');

-- --------------------------------------------------------

--
-- Estrutura para tabela `imagem`
--

CREATE TABLE `imagem` (
  `id` int(11) NOT NULL,
  `ds_hash_string` longblob DEFAULT NULL,
  `nu_x` int(11) DEFAULT NULL,
  `nu_y` int(11) DEFAULT NULL,
  `nu_new_width` int(11) DEFAULT NULL,
  `nu_new_height` int(11) DEFAULT NULL,
  `nu_width` int(11) DEFAULT NULL,
  `nu_height` int(11) DEFAULT NULL,
  `tx_extensao` varchar(60) DEFAULT NULL,
  `tx_path` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Despejando dados para a tabela `imagem`
--

INSERT INTO `imagem` (`id`, `ds_hash_string`, `nu_x`, `nu_y`, `nu_new_width`, `nu_new_height`, `nu_width`, `nu_height`, `tx_extensao`, `tx_path`) VALUES
(1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'jpg', 'img_produtos/esgotado.jpg'),
(2, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'jpg', 'img_produtos/fusquinha-carrinho-plastico_1.jpg'),
(3, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'jpg', 'img_produtos/notebook.jpg'),
(4, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'jpg', 'img_produtos/smartphone.jpg');

-- --------------------------------------------------------

--
-- Estrutura para tabela `mensagem`
--

CREATE TABLE `mensagem` (
  `id` int(11) NOT NULL,
  `fk_usuario_id` int(11) NOT NULL,
  `fk_permissao_id` int(11) NOT NULL,
  `tx_resumo` varchar(255) DEFAULT NULL,
  `ds_descricao` text DEFAULT NULL,
  `dt_datetime` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='Mensagens enviadas para o sistema.';

-- --------------------------------------------------------

--
-- Estrutura para tabela `particularidade`
--

CREATE TABLE `particularidade` (
  `id` int(11) NOT NULL,
  `id_empreendimento` int(11) NOT NULL,
  `no_particularidade` varchar(60) NOT NULL COMMENT 'tamanho, cores\n',
  `tx_particularidade` varchar(255) DEFAULT NULL,
  `dt_datetime` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='Essa tabela define tipos, esses tipos servem de referencia p';

--
-- Despejando dados para a tabela `particularidade`
--

INSERT INTO `particularidade` (`id`, `id_empreendimento`, `no_particularidade`, `tx_particularidade`, `dt_datetime`) VALUES
(1, 2, 'forma de parcelas', 'quantidade de parcelas para pagamento', '2019-07-25 09:20:23');

-- --------------------------------------------------------

--
-- Estrutura para tabela `particularidade_opcoes`
--

CREATE TABLE `particularidade_opcoes` (
  `id` int(11) NOT NULL,
  `id_particularidade` int(11) NOT NULL,
  `no_opcao` varchar(60) NOT NULL,
  `dt_datetime` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Despejando dados para a tabela `particularidade_opcoes`
--

INSERT INTO `particularidade_opcoes` (`id`, `id_particularidade`, `no_opcao`, `dt_datetime`) VALUES
(1, 1, '14/21/28', '2019-07-25 08:17:24'),
(2, 1, '21/28/35', '2019-07-25 08:17:24'),
(3, 1, '35/42/48', '2019-07-25 08:17:24');

-- --------------------------------------------------------

--
-- Estrutura para tabela `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int(11) NOT NULL,
  `id_empresa` int(11) NOT NULL,
  `id_particularidade_opcoes` int(11) DEFAULT NULL,
  `id_perfil_usuario_vendedor` int(11) NOT NULL,
  `id_perfil_usuario_cliente` int(11) NOT NULL,
  `nu_prazo` int(11) NOT NULL,
  `ds_email_xml` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_ativo` tinyint(1) NOT NULL DEFAULT 1,
  `dt_datetime` datetime NOT NULL DEFAULT current_timestamp(),
  `id_usuario_recebido` int(11) DEFAULT NULL,
  `dt_recebido` datetime DEFAULT NULL,
  `tx_justificativa` text COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Despejando dados para a tabela `pedidos`
--

INSERT INTO `pedidos` (`id`, `id_empresa`, `id_particularidade_opcoes`, `id_perfil_usuario_vendedor`, `id_perfil_usuario_cliente`, `nu_prazo`, `ds_email_xml`, `is_ativo`, `dt_datetime`, `id_usuario_recebido`, `dt_recebido`, `tx_justificativa`) VALUES
(84, 1, 3, 17, 17, 5, 'Cras ultricies ligula sed magna dictum porta. Proin eget tortor risus. Sed porttitor lectus nibh. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Quisque velit nisi, pretium ut lacinia in, elementum id enim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a.', 1, '2019-07-26 12:27:13', NULL, NULL, NULL),
(85, 1, 3, 14, 17, 5, 'Cras ultricies ligula sed magna dictum porta. Proin eget tortor risus. Sed porttitor lectus nibh. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Quisque velit nisi, pretium ut lacinia in, elementum id enim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a.', 1, '2019-07-26 12:54:17', 14, '2019-07-26 09:55:20', NULL),
(89, 1, 2, 14, 18, 5, 'Cras ultricies ligula sed magna dictum porta. Proin eget tortor risus. Sed porttitor lectus nibh. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Quisque velit nisi, pretium ut lacinia in, elementum id enim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a.', 1, '2019-08-08 22:06:39', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Estrutura para tabela `pedido_produtos`
--

CREATE TABLE `pedido_produtos` (
  `id_pedido` int(11) NOT NULL,
  `id_produto` int(11) NOT NULL,
  `nu_quantidade` int(11) NOT NULL,
  `dt_datetime` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Despejando dados para a tabela `pedido_produtos`
--

INSERT INTO `pedido_produtos` (`id_pedido`, `id_produto`, `nu_quantidade`, `dt_datetime`) VALUES
(84, 12806, 63, '2019-07-26 09:27:13'),
(84, 12807, 58, '2019-07-26 09:27:13'),
(84, 12808, 65, '2019-07-26 09:27:13'),
(85, 12806, 58, '2019-07-26 09:54:17'),
(85, 12807, 65, '2019-07-26 09:54:17'),
(85, 12808, 35, '2019-07-26 09:54:17'),
(89, 12806, 500, '2019-08-08 19:06:39'),
(89, 12807, 30, '2019-08-08 19:06:39'),
(89, 12808, 80, '2019-08-08 19:06:39');

-- --------------------------------------------------------

--
-- Estrutura para tabela `perfil`
--

CREATE TABLE `perfil` (
  `id` int(11) NOT NULL,
  `no_perfil` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `id_empreendimento` int(11) NOT NULL,
  `is_ativo` tinyint(1) DEFAULT 1,
  `dt_datetime` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Despejando dados para a tabela `perfil`
--

INSERT INTO `perfil` (`id`, `no_perfil`, `id_empreendimento`, `is_ativo`, `dt_datetime`) VALUES
(1, 'vendedor', 2, 1, '2019-05-08 10:25:00'),
(2, 'cliente', 2, 1, '2019-05-08 11:33:00'),
(3, 'admin', 2, 1, '2019-05-08 11:29:00'),
(4, 'cliente', 3, 1, '2019-06-28 10:30:29'),
(5, 'anonimo', 5, 1, '2019-06-28 10:30:29'),
(8, 'funcionario', 3, 1, '2019-06-06 16:21:00');

-- --------------------------------------------------------

--
-- Estrutura para tabela `perfil_empresa_usuario`
--

CREATE TABLE `perfil_empresa_usuario` (
  `id` int(11) NOT NULL,
  `id_usuario` int(11) NOT NULL,
  `id_empresa` int(11) NOT NULL,
  `id_perfil` int(11) NOT NULL,
  `is_ativo` tinyint(1) DEFAULT 1,
  `dt_datetime` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='Relação de usuários que podem alterar a situação da emp';

--
-- Despejando dados para a tabela `perfil_empresa_usuario`
--

INSERT INTO `perfil_empresa_usuario` (`id`, `id_usuario`, `id_empresa`, `id_perfil`, `is_ativo`, `dt_datetime`) VALUES
(3, 14, 1, 3, 1, '2019-05-08 00:00:00'),
(4, 16, 1, 1, 1, '2019-05-08 00:00:00'),
(5, 18, 1, 2, 1, '2019-05-30 12:30:30'),
(6, 17, 1, 2, 1, '2019-05-30 10:27:27'),
(7, 14, 3, 1, 1, '2019-05-30 13:32:35'),
(8, 16, 3, 2, 1, '2019-06-03 10:26:25'),
(33, 17, 1, 1, 1, '2019-07-02 15:25:45');

-- --------------------------------------------------------

--
-- Estrutura para tabela `produto`
--

CREATE TABLE `produto` (
  `id` int(11) NOT NULL COMMENT 'Número do primeiro produto do carrinho. Número único que identifica o produto em sua loja (não pode se repetir).',
  `id_empresa` int(11) NOT NULL,
  `id_usuario` int(11) NOT NULL,
  `id_imagem` int(11) NOT NULL,
  `nu_codigo` int(11) DEFAULT NULL,
  `no_produto` varchar(60) DEFAULT NULL COMMENT 'Nome do produto.',
  `nu_ncm` int(11) DEFAULT NULL,
  `nu_codigo_barras` int(11) DEFAULT NULL,
  `tx_referencia` int(11) DEFAULT NULL,
  `tx_resumo` varchar(255) DEFAULT NULL,
  `ds_produto` text DEFAULT NULL COMMENT 'Descrição do primeiro produto no carrinho. Título do Produto.',
  `vl_produto` float DEFAULT NULL COMMENT 'Valor do primeiro produto em seu carrinho, sem vírgulas ou pontos. Para um produto que custa R$ 1,00 você deverá informar 100 (somente números).',
  `vl_promocional` float DEFAULT NULL COMMENT 'Valor promocional',
  `vl_frete` float DEFAULT NULL COMMENT 'Valor do frete da mercadoria sem vírgulas ou pontos. Para um frete de R$ 2,00 você deverá informar 200 (somente números).',
  `largura` int(11) NOT NULL,
  `altura` int(11) NOT NULL,
  `comprimento` int(11) NOT NULL,
  `nu_peso` float DEFAULT NULL COMMENT 'Informe em gramas, o peso total dos produtos à venda. Para 1kg informe 1000 e para 30g informe 30.',
  `nu_destaque` int(11) DEFAULT 0,
  `is_estoque` int(11) DEFAULT 0,
  `is_ativo` tinyint(1) DEFAULT 1,
  `dt_datetime` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='Tabela com os dados do produto.';

--
-- Despejando dados para a tabela `produto`
--

INSERT INTO `produto` (`id`, `id_empresa`, `id_usuario`, `id_imagem`, `nu_codigo`, `no_produto`, `nu_ncm`, `nu_codigo_barras`, `tx_referencia`, `tx_resumo`, `ds_produto`, `vl_produto`, `vl_promocional`, `vl_frete`, `largura`, `altura`, `comprimento`, `nu_peso`, `nu_destaque`, `is_estoque`, `is_ativo`, `dt_datetime`) VALUES
(214, 2, 14, 1, 5555, 'notebook 1', 5, 5, 5, 'Pellentesque in ipsum id orci porta dapibus. Vivamus suscipit tortor eget felis porttitor volutpat. Vivamus suscipit tortor eget felis porttitor volutpat.', 'Proin eget tortor risus. Vivamus suscipit tortor eget felis porttitor volutpat. Proin eget tortor risus. Donec sollicitudin molestie malesuada. Vivamus suscipit tortor eget felis porttitor volutpat. Proin eget tortor risus. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Donec rutrum congue leo eget malesuada. Nulla porttitor accumsan tincidunt. Curabitur aliquet quam id dui posuere blandit.', 50, 49.9, 20, 0, 0, 0, 1, 1, 1, 1, '2019-05-08 00:00:00'),
(215, 2, 14, 2, 5555, 'notebook 2', 6, 6, 6, 'Pellentesque in ipsum id orci porta dapibus. Vivamus suscipit tortor eget felis porttitor volutpat. Vivamus suscipit tortor eget felis porttitor volutpat.', 'Proin eget tortor risus. Vivamus suscipit tortor eget felis porttitor volutpat. Proin eget tortor risus. Donec sollicitudin molestie malesuada. Vivamus suscipit tortor eget felis porttitor volutpat. Proin eget tortor risus. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Donec rutrum congue leo eget malesuada. Nulla porttitor accumsan tincidunt. Curabitur aliquet quam id dui posuere blandit.', 60, 59.9, 20, 0, 0, 0, 1, 1, 1, 1, '2019-05-08 00:00:00'),
(12795, 2, 14, 3, 9136, 'ABRACADEIRA Nº1 C/2', 73269090, 2147483647, NULL, NULL, NULL, 1.97, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12796, 2, 14, 4, 9319, 'ABRACADEIRA Nº2 C/1', 73269090, 2147483647, NULL, NULL, NULL, 3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12797, 2, 14, 1, 9226, 'ABRIDOR GARRAFA  C/1', 82055100, 2147483647, NULL, NULL, NULL, 2.69, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12798, 2, 14, 2, 9137, 'ABRIDOR LATA COMBINADO  C/1', 82055100, 2147483647, NULL, NULL, NULL, 2.54, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12799, 2, 14, 3, 10105, 'ACENDEDOR P/ CARVAO E LENHA 6 UN CX C/12', 34060000, 2147483647, NULL, NULL, NULL, 52.8, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12800, 2, 14, 4, 9100, 'ADAPTADOR 2 POLOS REDONDO P/ CHATO C/1', 85369090, 2147483647, NULL, NULL, NULL, 3.61, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12801, 2, 14, 2, 9103, 'ADAPTADOR REVERSO 2 POLO + TERRA  C/1', 85369090, 2147483647, NULL, NULL, NULL, 6.96, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12802, 2, 14, 2, 9105, 'ADAPTADOR UNIVERSAL  C/1', 85369090, 2147483647, NULL, NULL, NULL, 6.8, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12803, 2, 14, 2, 9228, 'ADESIVO PLASTICO 17GR C/1', 35061090, 2147483647, NULL, NULL, NULL, 1.93, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12804, 2, 14, 2, 9106, 'ADESIVO SILICONE 50GR C/1', 35061090, 2147483647, NULL, NULL, NULL, 4.62, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12805, 2, 14, 2, 9229, 'AGULHA CESTA C/1', 73199000, 2147483647, NULL, NULL, NULL, 1.43, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12806, 1, 14, 2, 9138, 'AGULHA PARA FOGAO C/2 ', 73199000, 2147483647, NULL, NULL, NULL, 1.13, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12807, 1, 14, 2, 9321, 'ALFINETE BOLA C/40', 73194000, 2147483647, NULL, NULL, NULL, 3.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12808, 1, 14, 2, 601, 'ASSA FACIL POLIESTER C/5 OXFORD CX C/20', 39206299, 2147483647, NULL, NULL, NULL, 71.8, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12809, 2, 14, 2, 8008, 'BALA FUTRICA ANIV COCO 160GR C/1', 17049020, 2147483647, NULL, NULL, NULL, 2.74, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12810, 2, 14, 2, 8009, 'BALA FUTRICA ANIV COCO 80GR C/1', 17049020, 2147483647, NULL, NULL, NULL, 1.16, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12811, 2, 14, 2, 1907, 'BALAO CORACAO C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 5.55, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12812, 2, 14, 2, 1938, 'BALAO DECORADO Nº 9 CORACAO C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 4.91, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12813, 2, 14, 2, 1939, 'BALAO DECORADO Nº 9 ESTRELA C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 4.91, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12814, 2, 14, 2, 1934, 'BALAO DECORADO Nº 9 MARRON C/ BOLINHA ROSA C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 4.91, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12815, 2, 14, 2, 1937, 'BALAO DECORADO Nº 9 PALHACO C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 4.91, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12816, 2, 14, 2, 1933, 'BALAO DECORADO Nº 9 PRETO C/ BOLINHA BRANCA C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 4.91, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12817, 2, 14, 2, 1932, 'BALAO DECORADO Nº 9 ROSA C/ BOLINHA  C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 4.91, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12818, 2, 14, 2, 1931, 'BALAO DECORADO Nº 9 ROSA C/ BOLINHA PRETA C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 4.91, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12819, 2, 14, 2, 1935, 'BALAO DECORADO Nº 9 VERMELHO C/ BOLINHA ROSA C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 4.91, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12820, 2, 14, 2, 1901, 'BALAO FELIZ ANIVERSARIO C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 3.56, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12821, 2, 14, 2, 1902, 'BALAO FELIZ ANIVERSARIO C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 6.24, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12822, 2, 14, 2, 1919, 'BALAO GIGANTE AMARELO C/01 ', 95030099, 2147483647, NULL, NULL, NULL, 3.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12823, 2, 14, 2, 1921, 'BALAO GIGANTE AZUL C/01 ', 95030099, 2147483647, NULL, NULL, NULL, 3.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12824, 2, 14, 2, 1922, 'BALAO GIGANTE BRANCO C/01 ', 95030099, 2147483647, NULL, NULL, NULL, 3.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12825, 2, 14, 2, 1923, 'BALAO GIGANTE MARMORIZADO C/01 ', 95030099, 2147483647, NULL, NULL, NULL, 3.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12826, 2, 14, 2, 1927, 'BALAO GIGANTE ROSA C/01 ', 95030099, 2147483647, NULL, NULL, NULL, 3.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12827, 2, 14, 2, 1924, 'BALAO GIGANTE VERDE C/01 ', 95030099, 2147483647, NULL, NULL, NULL, 3.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12828, 2, 14, 2, 1926, 'BALAO GIGANTE VERMELHO C/01 ', 95030099, 2147483647, NULL, NULL, NULL, 3.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12829, 2, 14, 2, 1911, 'BALAO LISO Nº 7 AMARELO C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12830, 2, 14, 2, 1908, 'BALAO LISO Nº 7 AZUL C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12831, 2, 14, 2, 1914, 'BALAO LISO Nº 7 BRANCO C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12832, 2, 14, 2, 1941, 'BALAO LISO Nº 7 LARANJADO C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12833, 2, 14, 2, 1917, 'BALAO LISO Nº 7 LILAS C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12834, 2, 14, 2, 1918, 'BALAO LISO Nº 7 PINK C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12835, 2, 14, 2, 1913, 'BALAO LISO Nº 7 PRETO C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12836, 2, 14, 2, 1910, 'BALAO LISO Nº 7 ROSA C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12837, 2, 14, 2, 1900, 'BALAO LISO Nº 7 SORTIDO C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12838, 2, 14, 2, 1928, 'BALAO LISO Nº 7 SORTIDO C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12839, 2, 14, 2, 1915, 'BALAO LISO Nº 7 VERDE C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12840, 2, 14, 2, 1912, 'BALAO LISO Nº 7 VERMELHO C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12841, 2, 14, 2, 1970, 'BALAO METALIZADO CORACAO C/1', 95059000, 2147483647, NULL, NULL, NULL, 6.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12842, 2, 14, 2, 1972, 'BALAO METALIZADO DOURADO LETRA A C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12843, 2, 14, 2, 1973, 'BALAO METALIZADO DOURADO LETRA B C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12844, 2, 14, 2, 1974, 'BALAO METALIZADO DOURADO LETRA C C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12845, 2, 14, 2, 1975, 'BALAO METALIZADO DOURADO LETRA D C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12846, 2, 14, 2, 1976, 'BALAO METALIZADO DOURADO LETRA E C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12847, 2, 14, 2, 1977, 'BALAO METALIZADO DOURADO LETRA F C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12848, 2, 14, 2, 1978, 'BALAO METALIZADO DOURADO LETRA G C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12849, 2, 14, 2, 1979, 'BALAO METALIZADO DOURADO LETRA H C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12850, 2, 14, 2, 1980, 'BALAO METALIZADO DOURADO LETRA I C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12851, 2, 14, 2, 1981, 'BALAO METALIZADO DOURADO LETRA J C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12852, 2, 14, 2, 1982, 'BALAO METALIZADO DOURADO LETRA K C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12853, 2, 14, 2, 1983, 'BALAO METALIZADO DOURADO LETRA L C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12854, 2, 14, 2, 1984, 'BALAO METALIZADO DOURADO LETRA M C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12855, 2, 14, 2, 1985, 'BALAO METALIZADO DOURADO LETRA N C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12856, 2, 14, 2, 1986, 'BALAO METALIZADO DOURADO LETRA O C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12857, 2, 14, 2, 1987, 'BALAO METALIZADO DOURADO LETRA P C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12858, 2, 14, 2, 1988, 'BALAO METALIZADO DOURADO LETRA Q C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12859, 2, 14, 2, 1989, 'BALAO METALIZADO DOURADO LETRA R C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12860, 2, 14, 2, 1990, 'BALAO METALIZADO DOURADO LETRA S C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12861, 2, 14, 2, 1991, 'BALAO METALIZADO DOURADO LETRA T C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12862, 2, 14, 2, 1992, 'BALAO METALIZADO DOURADO LETRA U C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12863, 2, 14, 2, 1993, 'BALAO METALIZADO DOURADO LETRA V C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12864, 2, 14, 2, 1994, 'BALAO METALIZADO DOURADO LETRA W C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12865, 2, 14, 2, 1995, 'BALAO METALIZADO DOURADO LETRA X C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12866, 2, 14, 2, 1996, 'BALAO METALIZADO DOURADO LETRA Y C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12867, 2, 14, 2, 1997, 'BALAO METALIZADO DOURADO LETRA Z C/1', 95059000, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12868, 2, 14, 2, 1960, 'BALAO METALIZADO DOURADO Nº0 C/1', 95059000, 2147483647, NULL, NULL, NULL, 6.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12869, 2, 14, 2, 1961, 'BALAO METALIZADO DOURADO Nº1 C/1', 95059000, 2147483647, NULL, NULL, NULL, 6.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12870, 2, 14, 2, 1962, 'BALAO METALIZADO DOURADO Nº2 C/1', 95059000, 2147483647, NULL, NULL, NULL, 6.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12871, 2, 14, 2, 1963, 'BALAO METALIZADO DOURADO Nº3 C/1', 95059000, 2147483647, NULL, NULL, NULL, 6.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12872, 2, 14, 2, 1964, 'BALAO METALIZADO DOURADO Nº4 C/1', 95059000, 2147483647, NULL, NULL, NULL, 6.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12873, 2, 14, 2, 1965, 'BALAO METALIZADO DOURADO Nº5 C/1', 95059000, 2147483647, NULL, NULL, NULL, 6.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12874, 2, 14, 2, 1966, 'BALAO METALIZADO DOURADO Nº6 C/1', 95059000, 2147483647, NULL, NULL, NULL, 6.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12875, 2, 14, 2, 1967, 'BALAO METALIZADO DOURADO Nº7 C/1', 95059000, 2147483647, NULL, NULL, NULL, 6.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12876, 2, 14, 2, 1968, 'BALAO METALIZADO DOURADO Nº8 C/1', 95059000, 2147483647, NULL, NULL, NULL, 6.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12877, 2, 14, 2, 1969, 'BALAO METALIZADO DOURADO Nº9 C/1', 95059000, 2147483647, NULL, NULL, NULL, 6.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12878, 2, 14, 2, 1905, 'BALAO PALITO C/05 ', 95030099, 2147483647, NULL, NULL, NULL, 0.9, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12879, 2, 14, 2, 1906, 'BALAO PALITO C/25 ', 95030099, 2147483647, NULL, NULL, NULL, 4.32, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12880, 2, 14, 2, 1903, 'BALAO SALPICADO C/10 ', 95030099, 2147483647, NULL, NULL, NULL, 1.7, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12881, 2, 14, 2, 1904, 'BALAO SALPICADO C/30 ', 95030099, 2147483647, NULL, NULL, NULL, 4.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12882, 2, 14, 2, 1940, 'BALAO ZERINHO C/50 ', 95030099, 2147483647, NULL, NULL, NULL, 3.62, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12883, 2, 14, 2, 2010, 'BALEIRO C/1', 48236900, 2147483647, NULL, NULL, NULL, 3.25, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12884, 2, 14, 2, 2002, 'BANDEJA ALUM CONGELAR 1,5G 25X15X3 C/3', 76071990, 2147483647, NULL, NULL, NULL, 3.97, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12885, 2, 14, 2, 2001, 'BANDEJA ALUM CONGELAR 1KG 21X15X3 C/3', 76071990, 2147483647, NULL, NULL, NULL, 3.27, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12886, 2, 14, 2, 2000, 'BANDEJA ALUM CONGELAR 500G 14X10X3 C/3', 76071990, 2147483647, NULL, NULL, NULL, 1.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12887, 2, 14, 2, 2005, 'BANDEJA LAMINADA Nº 3 23X28 C/1', 48236900, 2147483647, NULL, NULL, NULL, 1.23, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12888, 2, 14, 2, 2006, 'BANDEJA LAMINADA Nº 4 28X34 C/1', 48236900, 2147483647, NULL, NULL, NULL, 1.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12889, 2, 14, 2, 2007, 'BANDEJA LAMINADA Nº 5 30X38 C/1', 48236900, 2147483647, NULL, NULL, NULL, 2.54, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12890, 2, 14, 2, 2008, 'BANDEJA LAMINADA Nº 6 35X45 C/1', 48236900, 2147483647, NULL, NULL, NULL, 2.82, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12891, 2, 14, 2, 2009, 'BANDEJA LAMINADA Nº 7 41X50 C/1', 48236900, 2147483647, NULL, NULL, NULL, 3.97, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12892, 2, 14, 2, 2003, 'BANDEJA LAMINADA ROCAMBOLE 19x33 C/1', 48236900, 2147483647, NULL, NULL, NULL, 1.05, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12893, 2, 14, 2, 117, 'BOBINA FRIOS ROLL 40X30 C/700 FD C/6', 39232110, 2147483647, NULL, NULL, NULL, 77.88, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12894, 2, 14, 2, 118, 'BOBINA PICOTADA 20X30 REFORCADA 2KG C/500 FD C/6', 39232110, 2147483647, NULL, NULL, NULL, 42, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12895, 2, 14, 2, 114, 'BOBINA PICOTADA 23X38 REFORCADA 3KG C/500 FD C/6', 39232110, 2147483647, NULL, NULL, NULL, 79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12896, 2, 14, 2, 115, 'BOBINA PICOTADA 28X42 REFORCADA 5KG C/500 FD C/6', 39232110, 2147483647, NULL, NULL, NULL, 94, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12897, 2, 14, 2, 701, 'BOBINA PICOTADA 30X40 SPEED ROLL P  C/500 CX C/ 6', 39232110, 2147483647, NULL, NULL, NULL, 80.82, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12898, 2, 14, 2, 116, 'BOBINA PICOTADA 35X50 REFORCADA 7KG C/500 FD C/ 6', 39232110, 2147483647, NULL, NULL, NULL, 98.04, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12899, 2, 14, 2, 702, 'BOBINA PICOTADA 35X50 SPEED ROLL M  C/500 CX C/ 6', 39232110, 2147483647, NULL, NULL, NULL, 93.6, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12900, 2, 14, 2, 119, 'BOBINA PICOTADA 40X50 REFORCADA 10KG C/500 FD C/6', 39232110, 2147483647, NULL, NULL, NULL, 114, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12901, 2, 14, 2, 703, 'BOBINA PICOTADA 40X60 SPEED ROLL G  C/500 CX C/ 6', 39232110, 2147483647, NULL, NULL, NULL, 110.52, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12902, 2, 14, 2, 704, 'BOBINA PICOTADA 40X60 SPEED ROLL GG C/400 CX C/6  ', 39232110, 2147483647, NULL, NULL, NULL, 0, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12903, 2, 14, 2, 1001, 'BOMBA CHIMARRAO FERRO LISA CHATA RED C/01', 75089090, 2147483647, NULL, NULL, NULL, 5.08, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12904, 2, 14, 2, 1000, 'BOMBA TERERE FERRO C/ ANEL 1P 19CM C/01', 75089090, 2147483647, NULL, NULL, NULL, 4.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12905, 2, 14, 2, 9313, 'BORRACHA PAN P. ETERNA-NIGRO 3-4-7L C/1', 40012200, 2147483647, NULL, NULL, NULL, 12.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12906, 2, 14, 2, 9109, 'BORRACHA PAN PRESSAO CLOCK 4,5 C/1', 40012200, 2147483647, NULL, NULL, NULL, 1.9, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12907, 2, 14, 2, 9135, 'BORRACHA PAN PRESSAO CLOCK 7L C/1', 40012200, 2147483647, NULL, NULL, NULL, 2.22, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12908, 2, 14, 2, 9110, 'BORRACHA PAN PRESSAO MULTIUSO PRETA C/1', 40012200, 2147483647, NULL, NULL, NULL, 1.9, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12909, 2, 14, 2, 9230, 'BORRACHA PANELA PRESSAO SILIC UNIVERS C/1', 39100090, 2147483647, NULL, NULL, NULL, 2.28, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12910, 2, 14, 2, 9141, 'BRACO P/ CHUVEIRO ALUMINIO C/1', 76082090, 2147483647, NULL, NULL, NULL, 4.72, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12911, 2, 14, 2, 19383, 'CADEADO BICICLETA SM E-30MM PRETO PADO CX C/6', 83011000, 2147483647, NULL, NULL, NULL, 138.97, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12912, 2, 14, 2, 16378, 'CADEADO CORES SM E-20MM AZUL PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 146.6, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12913, 2, 14, 2, 18790, 'CADEADO CORES SM E-20MM BANDEIRA PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 197.3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12914, 2, 14, 2, 16394, 'CADEADO CORES SM E-20MM PRETO PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 146.6, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12915, 2, 14, 2, 16410, 'CADEADO CORES SM E-20MM VERMELHO PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 146.6, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12916, 2, 14, 2, 16380, 'CADEADO CORES SM E-30MM AZUL PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 179, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12917, 2, 14, 2, 16396, 'CADEADO CORES SM E-30MM PRETO PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 179, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12918, 2, 14, 2, 26, 'CADEADO SM E-20MM PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 119.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12919, 2, 14, 2, 27, 'CADEADO SM E-25MM PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 141, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12920, 2, 14, 2, 28, 'CADEADO SM E-30MM PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 156.3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12921, 2, 14, 2, 654, 'CADEADO SM E-35/75MM HL PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 268.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12922, 2, 14, 2, 29, 'CADEADO SM E-35MM PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 199.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12923, 2, 14, 2, 1197, 'CADEADO SM E-40MM PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 226.69, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12924, 2, 14, 2, 655, 'CADEADO SM E-45/75MM HL PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 368.7, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12925, 2, 14, 2, 31, 'CADEADO SM E-50MM PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 316.7, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12926, 2, 14, 2, 18283, 'CADEADO SM EXECUTIVE 4 SEG PRATA PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 384.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12927, 2, 14, 2, 18282, 'CADEADO SM EXECUTIVE 4 SEG PRETO PADO CX C/10', 83011000, 2147483647, NULL, NULL, NULL, 384.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12928, 2, 14, 2, 19522, 'CADEADO SM SEGREDO LT 20MM PADO CX C/05', 83011000, 2147483647, NULL, NULL, NULL, 123.6, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12929, 2, 14, 2, 8926, 'CADEADO SM SEGREDO LT 30MM PADO CX C/05', 83011000, 2147483647, NULL, NULL, NULL, 163.25, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12930, 2, 14, 2, 2363, 'CAIXETA BOLINHA C/24', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12931, 2, 14, 2, 2360, 'CAIXETA POA AZUL C/24', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12932, 2, 14, 2, 2361, 'CAIXETA POA ROSA C/24', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12933, 2, 14, 2, 2362, 'CAIXETA POA VERMELHO C/24', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12934, 2, 14, 2, 1403, 'CANUDO MILK SHAKE C/100 SACHE', 39173229, 2147483647, NULL, NULL, NULL, 4.61, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12935, 2, 14, 2, 1406, 'CANUDO REFRIGERANTE C/500', 39173229, 2147483647, NULL, NULL, NULL, 4.21, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12936, 2, 14, 2, 1404, 'CANUDO REFRIGERANTE C/80', 39173229, 2147483647, NULL, NULL, NULL, 0.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12937, 2, 14, 2, 1405, 'CANUDO VIRAVIRA C/40', 39173229, 2147483647, NULL, NULL, NULL, 1.41, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12938, 2, 14, 2, 1407, 'CANUDO VIRAVIRA C/40 PRETO', 39173229, 2147483647, NULL, NULL, NULL, 1.41, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12939, 2, 14, 2, 1401, 'CANUDO VITAMINA C/250', 39173229, 2147483647, NULL, NULL, NULL, 4.21, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12940, 2, 14, 2, 1400, 'CANUDO VITAMINA C/40', 39173229, 2147483647, NULL, NULL, NULL, 0.91, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12941, 2, 14, 2, 1412, 'CANUDO BIO GARRAFA SACHE START CX 6X100', 39173229, 2147483647, NULL, NULL, NULL, 21, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12942, 2, 14, 2, 1410, 'CANUDO BIO GARRAFA SACHE UFS FOOD CX 3000UN', 39173229, 2147483647, NULL, NULL, NULL, 40, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12943, 2, 14, 2, 1411, 'CANUDO BIO GARRAFA SACHE UFS FOOD CX 6X500UN', 39173229, 2147483647, NULL, NULL, NULL, 39, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12944, 2, 14, 2, 1413, 'CANUDO BIO MILK SHAKE SACHE UFS FOOD CX6X100UN', 39173229, 2147483647, NULL, NULL, NULL, 21, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12945, 2, 14, 2, 1409, 'CANUDO BIO MILK SHAKE UFS FOOD CX 3000UN', 39173229, 2147483647, NULL, NULL, NULL, 35, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12946, 2, 14, 2, 1408, 'CANUDO BIO MILK SHAKE UFS FOOD CX 6X500UN', 39173229, 2147483647, NULL, NULL, NULL, 39, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12947, 2, 14, 2, 9231, 'CAP 20MM C/1', 39174090, 2147483647, NULL, NULL, NULL, 1.24, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12948, 2, 14, 2, 9237, 'CAP 25MM C/1', 39174090, 2147483647, NULL, NULL, NULL, 1.29, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12949, 2, 14, 2, 2250, 'CHAPEU ANIVERSARIO BALAO C/10 ', 95059000, 2147483647, NULL, NULL, NULL, 3.52, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12950, 2, 14, 2, 2251, 'CHAPEU ANIVERSARIO CARROS C/10 ', 95059000, 2147483647, NULL, NULL, NULL, 3.52, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12951, 2, 14, 2, 2252, 'CHAPEU ANIVERSARIO MORANGUINHO C/10 ', 95059000, 2147483647, NULL, NULL, NULL, 3.52, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12952, 2, 14, 2, 2253, 'CHAPEU ANIVERSARIO PALHACO C/10 ', 95059000, 2147483647, NULL, NULL, NULL, 3.52, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12953, 2, 14, 2, 2254, 'CHAPEU ANIVERSARIO PRINCESA C/10 ', 95059000, 2147483647, NULL, NULL, NULL, 3.52, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12954, 2, 14, 2, 1015, 'COADOR DE CAFE GRANDE C/1', 63080000, 2147483647, NULL, NULL, NULL, 3.67, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12955, 2, 14, 2, 1017, 'COADOR DE CAFE MEDIO C/1', 63080000, 2147483647, NULL, NULL, NULL, 2.86, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12956, 2, 14, 2, 1010, 'COLHER DE PAU LISA 35 CM  C/01', 44199000, 2147483647, NULL, NULL, NULL, 3.81, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12957, 2, 14, 2, 1012, 'COLHER DE PAU OVAL 39 CM  C/01', 44199000, 2147483647, NULL, NULL, NULL, 4.76, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12958, 2, 14, 2, 1839, 'COLHER FORTE PRETA C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12959, 2, 14, 2, 1801, 'COLHER PLASTICA AZUL C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 0.95, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12960, 2, 14, 2, 1808, 'COLHER PLASTICA AZUL C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12961, 2, 14, 2, 1802, 'COLHER PLASTICA BRANCA C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 0.95, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12962, 2, 14, 2, 1809, 'COLHER PLASTICA BRANCA C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12963, 2, 14, 2, 1803, 'COLHER PLASTICA INCOLOR C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 0.95, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12964, 2, 14, 2, 1810, 'COLHER PLASTICA INCOLOR C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12965, 2, 14, 2, 1844, 'COLHER PLASTICA MISTA C/50', 39241000, 2147483647, NULL, NULL, NULL, 3.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12966, 2, 14, 2, 1804, 'COLHER PLASTICA ROSA C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 0.95, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12967, 2, 14, 2, 1811, 'COLHER PLASTICA ROSA C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12968, 2, 14, 2, 1829, 'COLHER REFEICAO C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 1.12, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12969, 2, 14, 2, 1830, 'COLHER REFEICAO C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.77, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12970, 2, 14, 2, 9207, 'CONECTOR DE CERAMICA 10MM  C/1', 85369010, 2147483647, NULL, NULL, NULL, 2.62, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12971, 2, 14, 2, 9208, 'CONECTOR DE CERAMICA 16MM  C/1', 85369010, 2147483647, NULL, NULL, NULL, 4.7, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12972, 2, 14, 2, 9233, 'CONEXAO P/ TORNEIRA C/ BUCHA 1/2 P/ 3/4 C/1', 39174090, 2147483647, NULL, NULL, NULL, 3.52, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12973, 2, 14, 2, 2102, 'CONVITE ANIVERSARIO BALAO C/10 ', 49090000, 2147483647, NULL, NULL, NULL, 1.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12974, 2, 14, 2, 2103, 'CONVITE ANIVERSARIO CARROS C/10 ', 49090000, 2147483647, NULL, NULL, NULL, 1.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12975, 2, 14, 2, 2104, 'CONVITE ANIVERSARIO MORANGUINHO C/10 ', 49090000, 2147483647, NULL, NULL, NULL, 1.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12976, 2, 14, 2, 2105, 'CONVITE ANIVERSARIO PALHACO C/10', 49090000, 2147483647, NULL, NULL, NULL, 1.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12977, 2, 14, 2, 2106, 'CONVITE ANIVERSARIO PRINCESA C/10 ', 49090000, 2147483647, NULL, NULL, NULL, 1.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12978, 2, 14, 2, 2100, 'CONVITE CHA FRALDA C/10 ', 49090000, 2147483647, NULL, NULL, NULL, 1.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12979, 2, 14, 2, 2101, 'CONVITE CHA PANELA C/10 ', 49090000, 2147483647, NULL, NULL, NULL, 1.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12980, 2, 14, 2, 1883, 'COPO ACRILICO P/ DOCINHO C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 3.07, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12981, 2, 14, 2, 2350, 'COPO ANIVERSARIO BALAO C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 3.07, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12982, 2, 14, 2, 2351, 'COPO ANIVERSARIO CARROS C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 3.07, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12983, 2, 14, 2, 2352, 'COPO ANIVERSARIO MORANGUINHO C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 3.07, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12984, 2, 14, 2, 2354, 'COPO ANIVERSARIO PRINCESA C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 3.07, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12985, 2, 14, 2, 1614, 'COPO PLASTICO 180ML BRANCO C/50', 39241000, 2147483647, NULL, NULL, NULL, 1.87, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12986, 2, 14, 2, 1600, 'COPO PLASTICO 200ML AZUL C/ 50', 39241000, 2147483647, NULL, NULL, NULL, 3.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12987, 2, 14, 2, 1608, 'COPO PLASTICO 200ML PRETO C/ 50', 39241000, 2147483647, NULL, NULL, NULL, 3.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12988, 2, 14, 2, 1602, 'COPO PLASTICO 200ML ROSA C/ 50', 39241000, 2147483647, NULL, NULL, NULL, 3.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12989, 2, 14, 2, 1604, 'COPO PLASTICO 200ML VERMELHO C/ 50', 39241000, 2147483647, NULL, NULL, NULL, 3.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12990, 2, 14, 2, 1270, 'CORANTE LIQ P/ BOLO 10ML AMARELO  C/01', 32041913, 2147483647, NULL, NULL, NULL, 2.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12991, 2, 14, 2, 1271, 'CORANTE LIQ P/ BOLO 10ML AZUL  C/01', 32041913, 2147483647, NULL, NULL, NULL, 2.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12992, 2, 14, 2, 1272, 'CORANTE LIQ P/ BOLO 10ML MARRON C/01', 32041913, 2147483647, NULL, NULL, NULL, 2.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12993, 2, 14, 2, 1273, 'CORANTE LIQ P/ BOLO 10ML PRETO  C/01', 32041913, 2147483647, NULL, NULL, NULL, 2.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12994, 2, 14, 2, 1274, 'CORANTE LIQ P/ BOLO 10ML ROSA  C/01', 32041913, 2147483647, NULL, NULL, NULL, 2.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12995, 2, 14, 2, 1275, 'CORANTE LIQ P/ BOLO 10ML VERDE  C/01', 32041913, 2147483647, NULL, NULL, NULL, 2.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12996, 2, 14, 2, 1276, 'CORANTE LIQ P/ BOLO 10ML VERMELHO  C/01', 32041913, 2147483647, NULL, NULL, NULL, 2.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12997, 2, 14, 2, 9303, 'CORTADOR DE SACHE C/1', 82141000, 2147483647, NULL, NULL, NULL, 7.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12998, 2, 14, 2, 1005, 'CUIA P/ TERERE C/ BOMBA C/01', 96019000, 2147483647, NULL, NULL, NULL, 16.42, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(12999, 2, 14, 2, 1006, 'CUIA R3 C/ TRIPÉ C/01', 96020090, 2147483647, NULL, NULL, NULL, 19.44, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13000, 2, 14, 2, 1009, 'CUIA R6 C/01', 96020090, 2147483647, NULL, NULL, NULL, 25.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13001, 2, 14, 2, 9144, 'EBULIDOR DE AGUA 110V C/1', 85161000, 2147483647, NULL, NULL, NULL, 8, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13002, 2, 14, 2, 9145, 'EBULIDOR DE AGUA 220V C/1', 85161000, 2147483647, NULL, NULL, NULL, 8, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13003, 2, 14, 2, 9147, 'ELASTICO 10M  C/1', 58062000, 2147483647, NULL, NULL, NULL, 3.34, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13004, 2, 14, 2, 9146, 'ELASTICO C/ PONTA METAL C/1', 56081900, 2147483647, NULL, NULL, NULL, 2.87, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13005, 2, 14, 2, 9311, 'ENGATE RAPIDO MANGUEIRA C/1', 39174090, 2147483647, NULL, NULL, NULL, 3.6, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13006, 2, 14, 2, 9114, 'ESPELHO Nº 16  C/1', 70099200, 2147483647, NULL, NULL, NULL, 6.97, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13007, 2, 14, 2, 9148, 'ESPREMEDOR ALHO  C/1', 76151000, 2147483647, NULL, NULL, NULL, 3.28, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13008, 2, 14, 2, 9236, 'ESPREMEDOR BATATA C/1', 76151000, 2147483647, NULL, NULL, NULL, 7.17, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13009, 2, 14, 2, 9149, 'ESPREMEDOR LARANJA  C/1', 76151000, 2147483647, NULL, NULL, NULL, 5.76, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13010, 2, 14, 2, 9150, 'ESPREMEDOR LIMAO  C/1', 76151000, 2147483647, NULL, NULL, NULL, 4.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13011, 2, 14, 2, 9151, 'EXTENSAO TRIPLA 10MT C/1', 85444200, 2147483647, NULL, NULL, NULL, 32.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13012, 2, 14, 2, 9152, 'EXTENSAO TRIPLA 5MT C/1', 85366910, 2147483647, NULL, NULL, NULL, 20.56, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13013, 2, 14, 2, 1833, 'FACA FORTE PRATA C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13014, 2, 14, 2, 1840, 'FACA FORTE PRETA C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13015, 2, 14, 2, 9116, 'FELTRO AUTO ADESIVO C/12 ', 56029000, 2147483647, NULL, NULL, NULL, 2.43, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13016, 2, 14, 2, 9115, 'FELTRO QUADRADO AUTO ADESIVO C/6 ', 56029000, 2147483647, NULL, NULL, NULL, 3.96, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13017, 2, 14, 2, 110, 'FILME PVC 15 MTS OXFORD CX C/24', 39201010, 2147483647, NULL, NULL, NULL, 50.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13018, 2, 14, 2, 120, 'FILME PVC 28CMX100MTS OXFORD FD C/6', 39201010, 2147483647, NULL, NULL, NULL, 55.62, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13019, 2, 14, 2, 113, 'FILME PVC 28CMX300MTS OXFORD C/1', 39201010, 2147483647, NULL, NULL, NULL, 21.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13020, 2, 14, 2, 111, 'FILME PVC 30 MTS OXFORD CX C/24', 39201010, 2147483647, NULL, NULL, NULL, 81.84, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13021, 2, 14, 2, 301, 'FILTRO BOMBA C/2 CX C/60', 55151900, 2147483647, NULL, NULL, NULL, 57, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13022, 2, 14, 2, 9310, 'FIO P/ ROCADEIRA NYLON 5M DIAM 1,6MM  C/1', 39169010, 2147483647, NULL, NULL, NULL, 2.3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13023, 2, 14, 2, 9153, 'FITA CREPE  C/1', 48114110, 2147483647, NULL, NULL, NULL, 4.72, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13024, 2, 14, 2, 9154, 'FITA ISOLANTE 5M  C/1', 39191020, 2147483647, NULL, NULL, NULL, 2.54, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13025, 2, 14, 2, 9156, 'FITA VEDA ROSCA 12X10M C/1', 39211900, 2147483647, NULL, NULL, NULL, 4.28, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13026, 2, 14, 2, 9157, 'FITA VEDA ROSCA 12X25M  C/1', 39211900, 2147483647, NULL, NULL, NULL, 2.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13027, 2, 14, 2, 9118, 'FORMA DE BAURU C/1', 76151000, 2147483647, NULL, NULL, NULL, 6.59, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13028, 2, 14, 2, 2021, 'FORMA DE EMPADA 80ML C/200', 76071990, 2147483647, NULL, NULL, NULL, 19.45, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13029, 2, 14, 2, 9160, 'FORMA DE EMPADA C/6 ', 76151000, 2147483647, NULL, NULL, NULL, 3.88, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13030, 2, 14, 2, 1750, 'FORMA PAPEL CUPCAKE AMARELO C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13031, 2, 14, 2, 1762, 'FORMA PAPEL CUPCAKE ARCO-IRIS C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13032, 2, 14, 2, 1754, 'FORMA PAPEL CUPCAKE BOLINHOS C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13033, 2, 14, 2, 1755, 'FORMA PAPEL CUPCAKE CORACAO C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13034, 2, 14, 2, 1761, 'FORMA PAPEL CUPCAKE ESTRELINHA C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13035, 2, 14, 2, 1753, 'FORMA PAPEL CUPCAKE MARROM C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13036, 2, 14, 2, 1763, 'FORMA PAPEL CUPCAKE NATURAL C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13037, 2, 14, 2, 1757, 'FORMA PAPEL CUPCAKE POA AZUL C/ BOL C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13038, 2, 14, 2, 1759, 'FORMA PAPEL CUPCAKE POA PRETO C/ BOL BRANCA C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13039, 2, 14, 2, 1758, 'FORMA PAPEL CUPCAKE POA VERM C/ BOL PRETA C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13040, 2, 14, 2, 1756, 'FORMA PAPEL CUPCAKE ROSA/MARROM C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13041, 2, 14, 2, 1751, 'FORMA PAPEL CUPCAKE VERDE C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13042, 2, 14, 2, 1752, 'FORMA PAPEL CUPCAKE VERMELHO C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13043, 2, 14, 2, 1760, 'FORMA PAPEL CUPCAKE ZEBRINHA C/45', 48191000, 2147483647, NULL, NULL, NULL, 3.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13044, 2, 14, 2, 1721, 'FORMINHA PAPEL COR FORTE Nº 5 AMAR. C/200', 48191000, 2147483647, NULL, NULL, NULL, 2.3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13045, 2, 14, 2, 1706, 'FORMINHA PAPEL COR FORTE Nº 5 AZUL C/200', 48191000, 2147483647, NULL, NULL, NULL, 2.3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13046, 2, 14, 2, 1722, 'FORMINHA PAPEL COR FORTE Nº 5 LARJA C/200', 48191000, 2147483647, NULL, NULL, NULL, 2.3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13047, 2, 14, 2, 1723, 'FORMINHA PAPEL COR FORTE Nº 5 MARROM C/200', 48191000, 2147483647, NULL, NULL, NULL, 2.3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13048, 2, 14, 2, 1708, 'FORMINHA PAPEL COR FORTE Nº 5 PINK C/200', 48191000, 2147483647, NULL, NULL, NULL, 2.3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13049, 2, 14, 2, 1709, 'FORMINHA PAPEL COR FORTE Nº 5 PTO C/200', 48191000, 2147483647, NULL, NULL, NULL, 2.3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13050, 2, 14, 2, 1710, 'FORMINHA PAPEL COR FORTE Nº 5 ROXO C/200', 48191000, 2147483647, NULL, NULL, NULL, 2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13051, 2, 14, 2, 1711, 'FORMINHA PAPEL COR FORTE Nº 5 VERDE C/200', 48191000, 2147483647, NULL, NULL, NULL, 2.3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13052, 2, 14, 2, 1713, 'FORMINHA PAPEL COR FORTE Nº 5 VERM C/200', 48191000, 2147483647, NULL, NULL, NULL, 2.3, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13053, 2, 14, 2, 1717, 'FORMINHA PAPEL Nº 0 BRANCA C/200', 48191000, 2147483647, NULL, NULL, NULL, 3.37, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13054, 2, 14, 2, 1718, 'FORMINHA PAPEL Nº 1 BRANCA C/200', 48191000, 2147483647, NULL, NULL, NULL, 3.59, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13055, 2, 14, 2, 1714, 'FORMINHA PAPEL Nº 4 AZUL C/200', 48191000, 2147483647, NULL, NULL, NULL, 1.85, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13056, 2, 14, 2, 1715, 'FORMINHA PAPEL Nº 4 BRANCA C/200', 48191000, 2147483647, NULL, NULL, NULL, 1.85, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13057, 2, 14, 2, 1716, 'FORMINHA PAPEL Nº 4 ROSA C/200', 48191000, 2147483647, NULL, NULL, NULL, 1.85, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13058, 2, 14, 2, 1700, 'FORMINHA PAPEL Nº 5 AZUL C/200', 48191000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13059, 2, 14, 2, 1702, 'FORMINHA PAPEL Nº 5 BRANCA C/200', 48191000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13060, 2, 14, 2, 1704, 'FORMINHA PAPEL Nº 5 ROSA C/200', 48191000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13061, 2, 14, 2, 1701, 'FORMINHA PAPEL Nº 6 AZUL C/200', 48191000, 2147483647, NULL, NULL, NULL, 1.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13062, 2, 14, 2, 1703, 'FORMINHA PAPEL Nº 6 BRANCA C/200', 48191000, 2147483647, NULL, NULL, NULL, 1.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13063, 2, 14, 2, 1705, 'FORMINHA PAPEL Nº 6 ROSA C/200', 48191000, 2147483647, NULL, NULL, NULL, 1.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13064, 2, 14, 2, 602, 'FORNO E BRASA CELOFANE C/2 OXFORD CX C/20', 39206299, 2147483647, NULL, NULL, NULL, 70.51, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13065, 2, 14, 2, 603, 'FORNO E BRASA CELOFANE ROLL 45X5MT CX C/25', 39206299, 2147483647, NULL, NULL, NULL, 122.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13066, 2, 14, 2, 1300, 'FORRO FORMINHA Nº 7 AMARELO C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.23, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13067, 2, 14, 2, 1301, 'FORRO FORMINHA Nº 7 AZUL C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.23, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13068, 2, 14, 2, 1302, 'FORRO FORMINHA Nº 7 BRANCO C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.23, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13069, 2, 14, 2, 1303, 'FORRO FORMINHA Nº 7 INCOLOR C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.23, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13070, 2, 14, 2, 1325, 'FORRO FORMINHA Nº 7 LILAS C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.23, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13071, 2, 14, 2, 1322, 'FORRO FORMINHA Nº 7 PRETO C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.23, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13072, 2, 14, 2, 1304, 'FORRO FORMINHA Nº 7 ROSA C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.23, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13073, 2, 14, 2, 1305, 'FORRO FORMINHA Nº 7 VERDE C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.23, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13074, 2, 14, 2, 1306, 'FORRO FORMINHA Nº 7 VERMELHO C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.23, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13075, 2, 14, 2, 1307, 'FORRO FORMINHA Nº 9 AMARELO C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.65, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13076, 2, 14, 2, 1308, 'FORRO FORMINHA Nº 9 AZUL C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.65, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13077, 2, 14, 2, 1309, 'FORRO FORMINHA Nº 9 BRANCO C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.65, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13078, 2, 14, 2, 1310, 'FORRO FORMINHA Nº 9 INCOLOR C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.65, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13079, 2, 14, 2, 1330, 'FORRO FORMINHA Nº 9 LILAS C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.65, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13080, 2, 14, 2, 1327, 'FORRO FORMINHA Nº 9 PRETO C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.65, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13081, 2, 14, 2, 1311, 'FORRO FORMINHA Nº 9 ROSA C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.65, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13082, 2, 14, 2, 1312, 'FORRO FORMINHA Nº 9 VERDE C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.65, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13083, 2, 14, 2, 1313, 'FORRO FORMINHA Nº 9 VERMELHO C/100', 39239000, 2147483647, NULL, NULL, NULL, 1.65, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13084, 2, 14, 2, 9301, 'FURA COCO C/1 ', 39241000, 2147483647, NULL, NULL, NULL, 7.03, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13085, 2, 14, 2, 9162, 'GANCHO C/ BUCHA 8MM C/5 ', 73181300, 2147483647, NULL, NULL, NULL, 3.51, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13086, 2, 14, 2, 1832, 'GARFO FORTE PRATA C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13087, 2, 14, 2, 1841, 'GARFO FORTE PRETO C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13088, 2, 14, 2, 1821, 'GARFO PLASTICO AMARELO C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13089, 2, 14, 2, 1815, 'GARFO PLASTICO AZUL C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 0.95, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13090, 2, 14, 2, 1822, 'GARFO PLASTICO AZUL C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13091, 2, 14, 2, 1816, 'GARFO PLASTICO BRANCO C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 0.95, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13092, 2, 14, 2, 1823, 'GARFO PLASTICO BRANCO C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13093, 2, 14, 2, 1817, 'GARFO PLASTICO INCOLOR C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 0.95, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13094, 2, 14, 2, 1824, 'GARFO PLASTICO INCOLOR C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13095, 2, 14, 2, 1843, 'GARFO PLASTICO MISTO C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13096, 2, 14, 2, 1818, 'GARFO PLASTICO ROSA C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 0.95, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13097, 2, 14, 2, 1825, 'GARFO PLASTICO ROSA C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13098, 2, 14, 2, 1828, 'GARFO REFEICAO C/10 ', 39241000, 2147483647, NULL, NULL, NULL, 1.12, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13099, 2, 14, 2, 1831, 'GARFO REFEICAO C/50 ', 39241000, 2147483647, NULL, NULL, NULL, 3.77, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13100, 2, 14, 2, 2404, 'GUARD ANIV. CIRCO C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13101, 2, 14, 2, 2403, 'GUARD ANIV. CORACAO VERMELHO C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13102, 2, 14, 2, 2402, 'GUARD ANIV. ESTRELINHA AZUL ESCUR C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13103, 2, 14, 2, 2409, 'GUARD ANIV. POA AZ CLARO C/ BOL  C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13104, 2, 14, 2, 2406, 'GUARD ANIV. POA LIST. AZ CLA C/ BOL MARRON C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13105, 2, 14, 2, 2405, 'GUARD ANIV. POA LIST. ROSA C/ BOL MARRON C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13106, 2, 14, 2, 2408, 'GUARD ANIV. POA ROSA C/ BOL MARRON C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13107, 2, 14, 2, 2407, 'GUARD ANIV. POA VERMELHO C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13108, 2, 14, 2, 2410, 'GUARDANAPO ANIV. AMARELO C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13109, 2, 14, 2, 2400, 'GUARDANAPO ANIV. AZUL C/50  ', 48183000, 2147483647, NULL, NULL, NULL, 2.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13110, 2, 14, 2, 2401, 'GUARDANAPO ANIV. ROSA C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13111, 2, 14, 2, 2411, 'GUARDANAPO ANIV. VERDE C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13112, 2, 14, 2, 2412, 'GUARDANAPO ANIV. VERMELHO C/50 ', 48183000, 2147483647, NULL, NULL, NULL, 2.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13113, 2, 14, 2, 10446, 'HAMSTAR GRANULADO HIG DE MADEIRA 2,0KG CX C/10', 44013100, 2147483647, NULL, NULL, NULL, 47.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13114, 2, 14, 2, 9164, 'INTERRUPTOR EMBUTIR 1 TECLA SIMPLES  C/1', 85365090, 2147483647, NULL, NULL, NULL, 4.25, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13115, 2, 14, 2, 9213, 'JOELHO 20MM 90 GRAUS  C/1', 39174090, 2147483647, NULL, NULL, NULL, 1.02, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13116, 2, 14, 2, 9214, 'JOELHO 25MM 45 GRAUS  C/1', 39174090, 2147483647, NULL, NULL, NULL, 1.76, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13117, 2, 14, 2, 9215, 'JOELHO 25MM 90 GRAUS  C/1', 39174090, 2147483647, NULL, NULL, NULL, 1.05, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13118, 2, 14, 2, 9140, 'JOGO ESGUICHO P/ MANGUEIRA 1/2 E 3/4  C/1', 39174090, 2147483647, NULL, NULL, NULL, 6.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13119, 2, 14, 2, 9305, 'KIT ABRIDOR UN C/1', 82055100, 2147483647, NULL, NULL, NULL, 4.46, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13120, 2, 14, 2, 1834, 'KIT TALHERES EXTRA FORTE  C/50', 39241000, 2147483647, NULL, NULL, NULL, 13.95, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13121, 2, 14, 2, 1153, 'LINGUA DE SOGRA C/10', 95059000, 2147483647, NULL, NULL, NULL, 1.24, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13122, 2, 14, 2, 1154, 'LINGUA DE SOGRA C/25', 95059000, 2147483647, NULL, NULL, NULL, 3.28, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13123, 2, 14, 2, 9218, 'LUVA REDUCAO 25X20MM  C/1', 39174090, 2147483647, NULL, NULL, NULL, 1.59, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13124, 2, 14, 2, 9220, 'LUVA SOLDAVEL 20MM  C/1', 39174090, 2147483647, NULL, NULL, NULL, 3.83, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL);
INSERT INTO `produto` (`id`, `id_empresa`, `id_usuario`, `id_imagem`, `nu_codigo`, `no_produto`, `nu_ncm`, `nu_codigo_barras`, `tx_referencia`, `tx_resumo`, `ds_produto`, `vl_produto`, `vl_promocional`, `vl_frete`, `largura`, `altura`, `comprimento`, `nu_peso`, `nu_destaque`, `is_estoque`, `is_ativo`, `dt_datetime`) VALUES
(13125, 2, 14, 2, 9219, 'LUVA SOLDAVEL E ROSCA (LR) 25MMX1/2  C/1', 39174090, 2147483647, NULL, NULL, NULL, 1.91, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13126, 2, 14, 2, 9217, 'LUVA SOLDAVEL E ROSCA (LR) 25MMX3/4  C/1', 39174090, 2147483647, NULL, NULL, NULL, 1.57, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13127, 2, 14, 2, 9168, 'MANGUEIRA P/ GAS 1M COM ABRACADEIRA  C/1', 39173100, 2147483647, NULL, NULL, NULL, 8.9, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13128, 2, 14, 2, 9169, 'MASSA EPOXI 50GR  C/1', 32149000, 2147483647, NULL, NULL, NULL, 2.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13129, 2, 14, 2, 1835, 'MEXEDOR DE CAFE C/500 ', 39241000, 2147483647, NULL, NULL, NULL, 6.7, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13130, 2, 14, 2, 10391, 'MIMI CAT GRANULADO HIG DE MADEIRA 2KG FD C/10', 44013100, 2147483647, NULL, NULL, NULL, 68, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13131, 2, 14, 2, 10106, 'MIMI CAT GRANULADO HIG DE MADEIRA 4KG FD C/5', 44013100, 2147483647, NULL, NULL, NULL, 55.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13132, 2, 14, 2, 1108, 'MINI BRINQ ANEL CRISTAL C/25', 95030080, 2147483647, NULL, NULL, NULL, 1.66, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13133, 2, 14, 2, 1101, 'MINI BRINQ ANEL FLOR C/10', 95030080, 2147483647, NULL, NULL, NULL, 1.66, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13134, 2, 14, 2, 1121, 'MINI BRINQ APITO BOLA C/5', 95030080, 2147483647, NULL, NULL, NULL, 2.15, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13135, 2, 14, 2, 1120, 'MINI BRINQ APITO BOQUINHA C/5', 95030080, 2147483647, NULL, NULL, NULL, 2.03, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13136, 2, 14, 2, 1133, 'MINI BRINQ APITO JUIZ C/25', 95030080, 2147483647, NULL, NULL, NULL, 3.9, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13137, 2, 14, 2, 1110, 'MINI BRINQ AVIAO TEQUINHO C/10', 95030080, 2147483647, NULL, NULL, NULL, 2.56, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13138, 2, 14, 2, 1119, 'MINI BRINQ BONECA XAXA C/10', 95030080, 2147483647, NULL, NULL, NULL, 2.14, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13139, 2, 14, 2, 1112, 'MINI BRINQ CORNETINHA C/10', 95030080, 2147483647, NULL, NULL, NULL, 1.78, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13140, 2, 14, 2, 1113, 'MINI BRINQ DENTADURA C/10', 95030080, 2147483647, NULL, NULL, NULL, 1.19, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13141, 2, 14, 2, 1125, 'MINI BRINQ FUSCA BOCAO C/1', 95030080, 2147483647, NULL, NULL, NULL, 1.19, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13142, 2, 14, 2, 1107, 'MINI BRINQ FUSCA GORDO C/10', 95030080, 2147483647, NULL, NULL, NULL, 3.19, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13143, 2, 14, 2, 1149, 'MINI BRINQ GAITA C/1', 95030080, 2147483647, NULL, NULL, NULL, 1.87, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13144, 2, 14, 2, 1141, 'MINI BRINQ GIRO HELICE C/5', 95030080, 2147483647, NULL, NULL, NULL, 0.97, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13145, 2, 14, 2, 1129, 'MINI BRINQ MENINA SORTIDO C/25', 95030080, 2147483647, NULL, NULL, NULL, 6.34, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13146, 2, 14, 2, 1131, 'MINI BRINQ MENINA SORTIDO C/5', 95030080, 2147483647, NULL, NULL, NULL, 2.03, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13147, 2, 14, 2, 1130, 'MINI BRINQ MENINO SORTIDO C/25', 95030080, 2147483647, NULL, NULL, NULL, 6.34, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13148, 2, 14, 2, 1132, 'MINI BRINQ MENINO SORTIDO C/5', 95030080, 2147483647, NULL, NULL, NULL, 2.03, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13149, 2, 14, 2, 1127, 'MINI BRINQ MINI FORMULA I C/10', 95030080, 2147483647, NULL, NULL, NULL, 2.07, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13150, 2, 14, 2, 1117, 'MINI BRINQ MINI PIAO C/10', 95030080, 2147483647, NULL, NULL, NULL, 2.08, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13151, 2, 14, 2, 1145, 'MINI BRINQ NARIZ PALHACO C/10', 95030080, 2147483647, NULL, NULL, NULL, 2.76, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13152, 2, 14, 2, 1116, 'MINI BRINQ PULSEIRA CRISTAL C/10', 95030080, 2147483647, NULL, NULL, NULL, 1.62, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13153, 2, 14, 2, 1106, 'MINI BRINQ PULSEIRA LISA C/25', 95030080, 2147483647, NULL, NULL, NULL, 2.64, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13154, 2, 14, 2, 1128, 'MINI BRINQ RELOGIO C/5', 95030080, 2147483647, NULL, NULL, NULL, 1.59, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13155, 2, 14, 2, 1152, 'MINI BRINQ SKATE C/2', 95030080, 2147483647, NULL, NULL, NULL, 1.62, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13156, 2, 14, 2, 1423, 'PALITO ESPETINHO BAMBU 18CM C/50', 44219100, 2147483647, NULL, NULL, NULL, 1.57, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13157, 2, 14, 2, 1422, 'PALITO ESPETINHO BAMBU 25CM C/50', 44219100, 2147483647, NULL, NULL, NULL, 2.15, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13158, 2, 14, 2, 1421, 'PALITO SORVETE C/50', 44219100, 2147483647, NULL, NULL, NULL, 0.67, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13159, 2, 14, 2, 1280, 'PAPEL BALA AMARELO C/48 ', 48239099, 2147483647, NULL, NULL, NULL, 1.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13160, 2, 14, 2, 1281, 'PAPEL BALA AZUL C/48 ', 48239099, 2147483647, NULL, NULL, NULL, 1.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13161, 2, 14, 2, 1282, 'PAPEL BALA BRANCO C/48 ', 48239099, 2147483647, NULL, NULL, NULL, 1.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13162, 2, 14, 2, 1284, 'PAPEL BALA LILAS C/48 ', 48239099, 2147483647, NULL, NULL, NULL, 1.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13163, 2, 14, 2, 1285, 'PAPEL BALA PINK C/48 ', 48239099, 2147483647, NULL, NULL, NULL, 1.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13164, 2, 14, 2, 1286, 'PAPEL BALA ROSA C/48 ', 48239099, 2147483647, NULL, NULL, NULL, 1.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13165, 2, 14, 2, 1287, 'PAPEL BALA VERDE C/48 ', 48239099, 2147483647, NULL, NULL, NULL, 1.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13166, 2, 14, 2, 1288, 'PAPEL BALA VERMELHO C/48 ', 48239099, 2147483647, NULL, NULL, NULL, 1.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13167, 2, 14, 2, 9171, 'PARAFUSO C/ BUCHA 6MM C/5 ', 73181500, 2147483647, NULL, NULL, NULL, 2.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13168, 2, 14, 2, 9172, 'PARAFUSO C/ BUCHA 8MM C/5 ', 73181500, 2147483647, NULL, NULL, NULL, 1.56, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13169, 2, 14, 2, 1837, 'PAZINHA PLASTICA SORTIDA C/1000 ', 39241000, 2147483647, NULL, NULL, NULL, 28.29, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13170, 2, 14, 2, 1836, 'PAZINHA PLASTICA SORTIDA C/25 ', 39241000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13171, 2, 14, 2, 9173, 'PEDRA P/ AFIAR TIPO CANOA C/1', 68043000, 2147483647, NULL, NULL, NULL, 5.44, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13172, 2, 14, 2, 1838, 'PEGA BALAO C/10 ', 95059000, 2147483647, NULL, NULL, NULL, 2.26, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13173, 2, 14, 2, 9174, 'PERCEVEJOS CAIXA C/100 ', 73170090, 2147483647, NULL, NULL, NULL, 3.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13174, 2, 14, 2, 9119, 'PINCEL N 2  C/1', 96033000, 2147483647, NULL, NULL, NULL, 5.34, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13175, 2, 14, 2, 9177, 'PINO MULTIPL. 2 POLO + TERRA 3 SAIDAS TIPO T  C/1', 85366990, 2147483647, NULL, NULL, NULL, 7.39, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13176, 2, 14, 2, 9204, 'PINO VEDANDE P/ TORNEIRA 1/2 C/1', 39229000, 2147483647, NULL, NULL, NULL, 1.44, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13177, 2, 14, 2, 9205, 'PINO VEDANDE P/ TORNEIRA 3/4 C/1', 39229000, 2147483647, NULL, NULL, NULL, 1.28, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13178, 2, 14, 2, 9186, 'PLUG 3 SAIDAS CINZA  C/1', 85366990, 2147483647, NULL, NULL, NULL, 5.8, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13179, 2, 14, 2, 9195, 'PLUG MACHO 2 POLOS CINZA 20A  C/1', 85366990, 2147483647, NULL, NULL, NULL, 4.52, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13180, 2, 14, 2, 9183, 'PLUG MACHO/FEMEA CINZA  C/1', 85366990, 2147483647, NULL, NULL, NULL, 8.31, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13181, 2, 14, 2, 9184, 'PLUG TRIANGULAR 90° 10A  C/1', 85366990, 2147483647, NULL, NULL, NULL, 4.02, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13182, 2, 14, 2, 2300, 'PRATO ANIVERSARIO BALAO C/10 ', 48236900, 2147483647, NULL, NULL, NULL, 3.06, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13183, 2, 14, 2, 2301, 'PRATO ANIVERSARIO CARROS C/10 ', 48236900, 2147483647, NULL, NULL, NULL, 3.06, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13184, 2, 14, 2, 2302, 'PRATO ANIVERSARIO MORANGUINHO C/10 ', 48236900, 2147483647, NULL, NULL, NULL, 3.06, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13185, 2, 14, 2, 2303, 'PRATO ANIVERSARIO PALHACO C/10 ', 48236900, 2147483647, NULL, NULL, NULL, 3.06, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13186, 2, 14, 2, 2304, 'PRATO ANIVERSARIO PRINCESA C/10 ', 48236900, 2147483647, NULL, NULL, NULL, 3.06, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13187, 2, 14, 2, 2025, 'PRATO LAMINADO Nº 3 22 CM C/1', 48236900, 2147483647, NULL, NULL, NULL, 0.69, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13188, 2, 14, 2, 2026, 'PRATO LAMINADO Nº 4 25 CM C/1', 48236900, 2147483647, NULL, NULL, NULL, 0.86, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13189, 2, 14, 2, 2027, 'PRATO LAMINADO Nº 5 28 CM C/1', 48236900, 2147483647, NULL, NULL, NULL, 1.29, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13190, 2, 14, 2, 2028, 'PRATO LAMINADO Nº 6 31 CM C/1', 48236900, 2147483647, NULL, NULL, NULL, 1.58, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13191, 2, 14, 2, 2029, 'PRATO LAMINADO Nº 7 34 CM C/1', 48236900, 2147483647, NULL, NULL, NULL, 1.96, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13192, 2, 14, 2, 2030, 'PRATO LAMINADO Nº 8 38 CM C/1', 48236900, 2147483647, NULL, NULL, NULL, 2.64, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13193, 2, 14, 2, 1506, 'PRATO PLASTICO 15 QUADRADO AMARELO C/10', 39241000, 2147483647, NULL, NULL, NULL, 2.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13194, 2, 14, 2, 1507, 'PRATO PLASTICO 15 QUADRADO AZUL C/10', 39241000, 2147483647, NULL, NULL, NULL, 2.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13195, 2, 14, 2, 1508, 'PRATO PLASTICO 15 QUADRADO BRANCO C/10', 39241000, 2147483647, NULL, NULL, NULL, 2.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13196, 2, 14, 2, 1509, 'PRATO PLASTICO 15 QUADRADO ROSA C/10', 39241000, 2147483647, NULL, NULL, NULL, 2.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13197, 2, 14, 2, 1510, 'PRATO PLASTICO 15 QUADRADO VERDE C/10', 39241000, 2147483647, NULL, NULL, NULL, 2.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13198, 2, 14, 2, 1511, 'PRATO PLASTICO 15 QUADRADO VERMELHO C/10', 39241000, 2147483647, NULL, NULL, NULL, 2.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13199, 2, 14, 2, 1501, 'PRATO PLASTICO 15 REDONDO AZUL C/10', 39241000, 2147483647, NULL, NULL, NULL, 1.35, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13200, 2, 14, 2, 1502, 'PRATO PLASTICO 15 REDONDO BRANCO C/10', 39241000, 2147483647, NULL, NULL, NULL, 1.35, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13201, 2, 14, 2, 1503, 'PRATO PLASTICO 15 REDONDO ROSA C/10', 39241000, 2147483647, NULL, NULL, NULL, 1.35, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13202, 2, 14, 2, 1504, 'PRATO PLASTICO 15 REDONDO VERDE C/10', 39241000, 2147483647, NULL, NULL, NULL, 1.35, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13203, 2, 14, 2, 1505, 'PRATO PLASTICO 15 REDONDO VERMELHO C/10', 39241000, 2147483647, NULL, NULL, NULL, 1.35, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13204, 2, 14, 2, 1512, 'PRATO PLASTICO 20 BRANCO C/10', 39241000, 2147483647, NULL, NULL, NULL, 2.06, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13205, 2, 14, 2, 1515, 'PRATO PLASTICO 21 QUADRADO AMARELO C/10', 39241000, 2147483647, NULL, NULL, NULL, 5.48, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13206, 2, 14, 2, 1517, 'PRATO PLASTICO 21 QUADRADO BRANCO C/10', 39241000, 2147483647, NULL, NULL, NULL, 5.48, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13207, 2, 14, 2, 1519, 'PRATO PLASTICO 21 QUADRADO VERDE C/10', 39241000, 2147483647, NULL, NULL, NULL, 5.48, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13208, 2, 14, 2, 1520, 'PRATO PLASTICO 21 QUADRADO VERMELHO C/10', 39241000, 2147483647, NULL, NULL, NULL, 5.48, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13209, 2, 14, 2, 1513, 'PRATO PLASTICO 23 BRANCO C/10', 39241000, 2147483647, NULL, NULL, NULL, 2.73, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13210, 2, 14, 2, 1514, 'PRATO PLASTICO 26 BRANCO C/10', 39241000, 2147483647, NULL, NULL, NULL, 4.6, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13211, 2, 14, 2, 9187, 'PREGO 12X12 50GR  C/1', 73170090, 2147483647, NULL, NULL, NULL, 1.96, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13212, 2, 14, 2, 9302, 'PROTETOR DE TOMADA C/5 ', 39259090, 2147483647, NULL, NULL, NULL, 2.57, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13213, 2, 14, 2, 501, 'PROTETOR FOGAO C/8 OXFORD CX C/20', 76061290, 2147483647, NULL, NULL, NULL, 72.6, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13214, 2, 14, 2, 90001, 'RADIK MATA BARATAS GEL 10G CX C/24', 38089119, 2147483647, NULL, NULL, NULL, 163.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13215, 2, 14, 2, 90002, 'RADIK MATA FORMIGAS GEL 10G CX C/24', 38089119, 2147483647, NULL, NULL, NULL, 163.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13216, 2, 14, 2, 90004, 'RADIK MATA RATOS ISCA 116GR CX C/24', 38089996, 2147483647, NULL, NULL, NULL, 91.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13217, 2, 14, 2, 90003, 'RADIK MATA RATOS ISCA SCH 25G CX C/40', 38089996, 2147483647, NULL, NULL, NULL, 30, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13218, 2, 14, 2, 9190, 'RALO 1/2 P/ VALV PIA AMERICANA  C/1', 39229000, 2147483647, NULL, NULL, NULL, 2.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13219, 2, 14, 2, 9188, 'RALO JAPONES  C/1', 73259910, 2147483647, NULL, NULL, NULL, 2.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13220, 2, 14, 2, 9189, 'RALO PIA ZINCADO  C/1', 82055100, 2147483647, NULL, NULL, NULL, 1.88, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13221, 2, 14, 2, 9274, 'REPARADOR DE MANGUEIRA 1/2  C/1', 39174090, 2147483647, NULL, NULL, NULL, 3.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13222, 2, 14, 2, 9196, 'RESISTENCIA LORENZETTI 110V  C/1', 85168010, 2147483647, NULL, NULL, NULL, 4.17, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13223, 2, 14, 2, 9194, 'RESISTENCIA LORENZETTI 220V  C/1', 85168010, 2147483647, NULL, NULL, NULL, 4.17, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13224, 2, 14, 2, 9124, 'RETROZ GABRIELINHA BC/PT C/2  ', 55081000, 2147483647, NULL, NULL, NULL, 2.81, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13225, 2, 14, 2, 502, 'ROLO ALUMINIO 30CM X 4MT OXFORD CX C/25', 76071190, 2147483647, NULL, NULL, NULL, 41.75, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13226, 2, 14, 2, 503, 'ROLO ALUMINIO 30CM X 7,5MT OXFORD CX C/25', 76071190, 2147483647, NULL, NULL, NULL, 66.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13227, 2, 14, 2, 504, 'ROLO ALUMINIO 45CM X 4MT OXFORD CX C/25', 76071190, 2147483647, NULL, NULL, NULL, 51.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13228, 2, 14, 2, 505, 'ROLO ALUMINIO 45CM X 7,5MT OXFORD CX C/25', 76071190, 2147483647, NULL, NULL, NULL, 90, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13229, 2, 14, 2, 112, 'ROLO PAPEL MANTEIGA 29X4MT OXFORD CX C/25', 48062000, 2147483647, NULL, NULL, NULL, 50, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13230, 2, 14, 2, 9197, 'ROLO PARA PINTURA 15CM  C/1', 96034010, 2147483647, NULL, NULL, NULL, 4.23, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13231, 2, 14, 2, 9317, 'ROLO PARA PINTURA LA CARNEIRO 15CM  C/1', 96034010, 2147483647, NULL, NULL, NULL, 9.15, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13232, 2, 14, 2, 9316, 'ROLO PARA PINTURA LA CARNEIRO 9CM  C/1', 96034010, 2147483647, NULL, NULL, NULL, 7.22, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13233, 2, 14, 2, 9125, 'SACA ROLHA C/1 ', 82055100, 2147483647, NULL, NULL, NULL, 1.97, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13234, 2, 14, 2, 105, 'SACO FREEZER 20X30 EXP 2 KG C/20 CX C/25', 39232190, 2147483647, NULL, NULL, NULL, 20, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13235, 2, 14, 2, 103, 'SACO FREEZER 23X38 EXP 3 KG C/20 CX C/25', 39232190, 2147483647, NULL, NULL, NULL, 25.75, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13236, 2, 14, 2, 104, 'SACO FREEZER 28X42 EXP 5 KG C/20 CX C/25', 39232190, 2147483647, NULL, NULL, NULL, 31, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13237, 2, 14, 2, 106, 'SACO FREEZER 35X50 EXP 7 KG C/20 CX C/25', 39232190, 2147483647, NULL, NULL, NULL, 38.25, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13238, 2, 14, 2, 107, 'SACO FREEZER ROLL 2 KG OXFORDC/50 CX C/24', 39232190, 2147483647, NULL, NULL, NULL, 40.56, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13239, 2, 14, 2, 101, 'SACO FREEZER ROLL 3 KG OXFORD C/100 CX C/24', 39232190, 2147483647, NULL, NULL, NULL, 68.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13240, 2, 14, 2, 102, 'SACO FREEZER ROLL 5 KG OXFORD C/100 CX C/24', 39232190, 2147483647, NULL, NULL, NULL, 77.28, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13241, 2, 14, 2, 108, 'SACO FREEZER ROLL 7 KG OXFORD C/50 CX C/24', 39232190, 2147483647, NULL, NULL, NULL, 81.84, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13242, 2, 14, 2, 224, 'SACO LIXO EXP BANH/COZ 40X48 CM C/20 FD C/25', 39232190, 2147483647, NULL, NULL, NULL, 43.26, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13243, 2, 14, 2, 205, 'SACO LIXO EXPANDIDO 100L PRO CASA AZUL C/5 FD C/25', 39232190, 2147483647, NULL, NULL, NULL, 43.26, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13244, 2, 14, 2, 213, 'SACO LIXO EXPANDIDO 100L PRO CASA PRET C/5 FD C/25', 39232190, 2147483647, NULL, NULL, NULL, 39.66, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13245, 2, 14, 2, 208, 'SACO LIXO EXPANDIDO 15L PRO CASA AZUL C/20 FD C/25', 39232190, 2147483647, NULL, NULL, NULL, 43.26, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13246, 2, 14, 2, 216, 'SACO LIXO EXPANDIDO 15L PRO CASA PRET C/20 FD C/25', 39232190, 2147483647, NULL, NULL, NULL, 39.66, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13247, 2, 14, 2, 207, 'SACO LIXO EXPANDIDO 30L PRO CASA AZUL C/10 FD C/25', 39232190, 2147483647, NULL, NULL, NULL, 43.26, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13248, 2, 14, 2, 215, 'SACO LIXO EXPANDIDO 30L PRO CASA PRET C/10 FD C/25', 39232190, 2147483647, NULL, NULL, NULL, 39.66, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13249, 2, 14, 2, 206, 'SACO LIXO EXPANDIDO 50L PRO CASA AZUL C/10 FD C/25', 39232190, 2147483647, NULL, NULL, NULL, 43.26, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13250, 2, 14, 2, 214, 'SACO LIXO EXPANDIDO 50L PRO CASA PRET C/10 FD C/25', 39232190, 2147483647, NULL, NULL, NULL, 39.66, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13251, 2, 14, 2, 228, 'SACO LIXO EXPANDIDO SUPER FORT PR 100L C/10 F C/10', 39232190, 2147483647, NULL, NULL, NULL, 56.03, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13252, 2, 14, 2, 226, 'SACO LIXO EXPANDIDO SUPER FORT PR 150L C/5 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 48.93, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13253, 2, 14, 2, 225, 'SACO LIXO EXPANDIDO SUPER FORT PR 200L C/5 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 48.93, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13254, 2, 14, 2, 227, 'SACO LIXO EXPANDIDO SUPER FORT PR 50L C/10 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 56.03, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13255, 2, 14, 2, 234, 'SACO LIXO ROLL 100L MAX AZUL C/20 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 88.58, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13256, 2, 14, 2, 201, 'SACO LIXO ROLL 100L PRO CASA AZUL C/15 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 65.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13257, 2, 14, 2, 209, 'SACO LIXO ROLL 100L PRO CASA PRETO C/15 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 64.17, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13258, 2, 14, 2, 231, 'SACO LIXO ROLL 100L PRO CASA VERDE C/15 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 66.95, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13259, 2, 14, 2, 204, 'SACO LIXO ROLL 15L PRO CASA AZUL C/60 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 65.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13260, 2, 14, 2, 212, 'SACO LIXO ROLL 15L PRO CASA PRETO C/60 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 64.17, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13261, 2, 14, 2, 203, 'SACO LIXO ROLL 30L PRO CASA AZUL C/30 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 65.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13262, 2, 14, 2, 211, 'SACO LIXO ROLL 30L PRO CASA PRETO C/30 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 64.17, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13263, 2, 14, 2, 235, 'SACO LIXO ROLL 50L MAX AZUL C/40 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 88.58, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13264, 2, 14, 2, 202, 'SACO LIXO ROLL 50L PRO CASA AZUL C/30 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 65.2, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13265, 2, 14, 2, 210, 'SACO LIXO ROLL 50L PRO CASA PRETO C/30 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 64.17, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13266, 2, 14, 2, 230, 'SACO LIXO ROLL 50L PRO CASA VERDE C/30 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 66.95, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13267, 2, 14, 2, 223, 'SACO LIXO ROLL BANHEIRO/COZINHA C/80 FD C/10', 39232190, 2147483647, NULL, NULL, NULL, 55.21, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13268, 2, 14, 2, 1450, 'SACO P/ CACHORRO QUENTE C/50', 39232190, 2147483647, NULL, NULL, NULL, 2.22, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13269, 2, 14, 2, 1420, 'SACO P/ GELADINHO C/95', 39232190, 2147483647, NULL, NULL, NULL, 1.15, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13270, 2, 14, 2, 1451, 'SACO P/ HAMBURGUER C/25', 48193000, 2147483647, NULL, NULL, NULL, 1.66, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13271, 2, 14, 2, 1453, 'SACO P/ MINI LANCHE C/50', 48193000, 2147483647, NULL, NULL, NULL, 2.22, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13272, 2, 14, 2, 1452, 'SACO P/ PIPOCA C/50', 48193000, 2147483647, NULL, NULL, NULL, 2.34, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13273, 2, 14, 2, 121, 'SACO ZIP BAG 18X23 C/15 CX C/25', 39232190, 2147483647, NULL, NULL, NULL, 100.5, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13274, 2, 14, 2, 9127, 'SIFAO UNIVERSAL  C/1', 39174090, 2147483647, NULL, NULL, NULL, 6.27, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13275, 2, 14, 2, 9199, 'SOQUETE C/ RABICHO  C/1', 85366100, 2147483647, NULL, NULL, NULL, 3.89, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13276, 2, 14, 2, 902, 'SUPER COLA 2G BLISTER CX C/24', 35061010, 2147483647, NULL, NULL, NULL, 38.53, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13277, 2, 14, 2, 1478, 'SUPER COLA 3G BLISTER CX C/24', 35061010, 2147483647, NULL, NULL, NULL, 60, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13278, 2, 14, 2, 12, 'SUPER COLA TRIO - 1G BLIESTER COM 3 UNDS CX C/24', 35061010, 2147483647, NULL, NULL, NULL, 62.9, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13279, 2, 14, 2, 1881, 'TACA ACRILICA P/ CHAMPAGNE 220ML C/4 ', 39241000, 2147483647, NULL, NULL, NULL, 7.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13280, 2, 14, 2, 1880, 'TACA ACRILICA P/ LICOR/DOCINHO 50ML C/10', 39241000, 2147483647, NULL, NULL, NULL, 3.74, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13281, 2, 14, 2, 1882, 'TACA ACRILICA P/ VINHO 260ML C/4 ', 39241000, 2147483647, NULL, NULL, NULL, 7.79, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13282, 2, 14, 2, 9128, 'TAMPA DE PIA 1 POLEGADA C/2 ', 39174090, 2147483647, NULL, NULL, NULL, 1.91, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13283, 2, 14, 2, 9129, 'TAMPA DE PIA 1,5 POLEGADA C/2 ', 39174090, 2147483647, NULL, NULL, NULL, 1.45, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13284, 2, 14, 2, 9210, 'TE SOLDAVEL 20MM  C/1', 39174090, 2147483647, NULL, NULL, NULL, 1.24, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13285, 2, 14, 2, 9235, 'TE SOLDAVEL 25MM  C/1', 39174090, 2147483647, NULL, NULL, NULL, 1.29, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13286, 2, 14, 2, 9209, 'TE SOLDAVEL C/ BUCHA LATAO 20X1/2  C/1', 39174090, 2147483647, NULL, NULL, NULL, 5.03, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13287, 2, 14, 2, 9234, 'TE SOLDAVEL C/ BUCHA LATAO 25X1/2  C/1', 39174090, 2147483647, NULL, NULL, NULL, 5.36, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13288, 2, 14, 2, 9239, 'TE SOLDAVEL C/ BUCHA LATAO 25X3/4  C/1', 39174090, 2147483647, NULL, NULL, NULL, 5.59, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13289, 2, 14, 2, 9131, 'TOMADA EMBUTIR 2 POLOS + TERRA 20A VERMELHO C/1', 85366910, 2147483647, NULL, NULL, NULL, 9.94, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13290, 2, 14, 2, 9225, 'TORNEIRA P/ FILTRO  C/1', 84818019, 2147483647, NULL, NULL, NULL, 5.62, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13291, 2, 14, 2, 9251, 'TORNEIRA P/ JARDIM 1/2  C/1', 84818019, 2147483647, NULL, NULL, NULL, 3.45, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13292, 2, 14, 2, 9223, 'TORNEIRA PLASTICA P/ PIA 1/2   C/1', 84818019, 2147483647, NULL, NULL, NULL, 3.45, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13293, 2, 14, 2, 9224, 'TORNEIRA PLASTICA P/ PIA 3/4  C/1', 84818019, 2147483647, NULL, NULL, NULL, 3.72, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13294, 2, 14, 2, 9221, 'TORNEIRA PLASTICA P/ TANQUE 1/2  C/1', 84818019, 2147483647, NULL, NULL, NULL, 3.47, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13295, 2, 14, 2, 9222, 'TORNEIRA PLASTICA P/ TANQUE 3/4  C/1', 84818019, 2147483647, NULL, NULL, NULL, 3.86, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13296, 2, 14, 2, 9202, 'VALVULA GAS  C/1', 84818031, 2147483647, NULL, NULL, NULL, 13.37, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13297, 2, 14, 2, 9133, 'VALVULA SEG SILICONE P/ PANELA GRD  C/1', 39269090, 2147483647, NULL, NULL, NULL, 2.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13298, 2, 14, 2, 9134, 'VALVULA SEG SILICONE P/ PANELA PEQ  C/1', 39269090, 2147483647, NULL, NULL, NULL, 2.09, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13299, 2, 14, 2, 1208, 'VELA 15 ANOS C/1', 34060000, 2147483647, NULL, NULL, NULL, 4.12, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13300, 2, 14, 2, 1340, 'VELA BIG NUMERO AZUL Nº0 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13301, 2, 14, 2, 1341, 'VELA BIG NUMERO AZUL Nº1 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13302, 2, 14, 2, 1342, 'VELA BIG NUMERO AZUL Nº2 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13303, 2, 14, 2, 1343, 'VELA BIG NUMERO AZUL Nº3 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13304, 2, 14, 2, 1344, 'VELA BIG NUMERO AZUL Nº4 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13305, 2, 14, 2, 1345, 'VELA BIG NUMERO AZUL Nº5 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13306, 2, 14, 2, 1346, 'VELA BIG NUMERO AZUL Nº6 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13307, 2, 14, 2, 1347, 'VELA BIG NUMERO AZUL Nº7 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13308, 2, 14, 2, 1348, 'VELA BIG NUMERO AZUL Nº8 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13309, 2, 14, 2, 1349, 'VELA BIG NUMERO AZUL Nº9 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13310, 2, 14, 2, 1350, 'VELA BIG NUMERO BRANCA Nº0 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13311, 2, 14, 2, 1351, 'VELA BIG NUMERO BRANCA Nº1 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13312, 2, 14, 2, 1352, 'VELA BIG NUMERO BRANCA Nº2 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13313, 2, 14, 2, 1353, 'VELA BIG NUMERO BRANCA Nº3 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13314, 2, 14, 2, 1354, 'VELA BIG NUMERO BRANCA Nº4 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13315, 2, 14, 2, 1355, 'VELA BIG NUMERO BRANCA Nº5 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13316, 2, 14, 2, 1356, 'VELA BIG NUMERO BRANCA Nº6 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13317, 2, 14, 2, 1357, 'VELA BIG NUMERO BRANCA Nº7 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13318, 2, 14, 2, 1358, 'VELA BIG NUMERO BRANCA Nº8 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13319, 2, 14, 2, 1359, 'VELA BIG NUMERO BRANCA Nº9 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13320, 2, 14, 2, 1360, 'VELA BIG NUMERO ROSA Nº0 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13321, 2, 14, 2, 1361, 'VELA BIG NUMERO ROSA Nº1 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13322, 2, 14, 2, 1362, 'VELA BIG NUMERO ROSA Nº2 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13323, 2, 14, 2, 1363, 'VELA BIG NUMERO ROSA Nº3 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13324, 2, 14, 2, 1364, 'VELA BIG NUMERO ROSA Nº4 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13325, 2, 14, 2, 1365, 'VELA BIG NUMERO ROSA Nº5 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13326, 2, 14, 2, 1366, 'VELA BIG NUMERO ROSA Nº6 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13327, 2, 14, 2, 1367, 'VELA BIG NUMERO ROSA Nº7 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13328, 2, 14, 2, 1368, 'VELA BIG NUMERO ROSA Nº8 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13329, 2, 14, 2, 1369, 'VELA BIG NUMERO ROSA Nº9 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.92, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13330, 2, 14, 2, 1230, 'VELA CARETINHA AZUL Nº 0  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13331, 2, 14, 2, 1231, 'VELA CARETINHA AZUL Nº 1  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13332, 2, 14, 2, 1232, 'VELA CARETINHA AZUL Nº 2  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13333, 2, 14, 2, 1233, 'VELA CARETINHA AZUL Nº 3  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13334, 2, 14, 2, 1234, 'VELA CARETINHA AZUL Nº 4  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13335, 2, 14, 2, 1235, 'VELA CARETINHA AZUL Nº 5  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13336, 2, 14, 2, 1236, 'VELA CARETINHA AZUL Nº 6  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13337, 2, 14, 2, 1237, 'VELA CARETINHA AZUL Nº 7  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13338, 2, 14, 2, 1238, 'VELA CARETINHA AZUL Nº 8  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13339, 2, 14, 2, 1239, 'VELA CARETINHA AZUL Nº 9  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13340, 2, 14, 2, 1240, 'VELA CARETINHA ROSA Nº 0 C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13341, 2, 14, 2, 1241, 'VELA CARETINHA ROSA Nº 1  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13342, 2, 14, 2, 1242, 'VELA CARETINHA ROSA Nº 2  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13343, 2, 14, 2, 1243, 'VELA CARETINHA ROSA Nº 3  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13344, 2, 14, 2, 1244, 'VELA CARETINHA ROSA Nº 4  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13345, 2, 14, 2, 1245, 'VELA CARETINHA ROSA Nº 5  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13346, 2, 14, 2, 1246, 'VELA CARETINHA ROSA Nº 6  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13347, 2, 14, 2, 1247, 'VELA CARETINHA ROSA Nº 7  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13348, 2, 14, 2, 1248, 'VELA CARETINHA ROSA Nº 8  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13349, 2, 14, 2, 1249, 'VELA CARETINHA ROSA Nº 9  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.99, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13350, 2, 14, 2, 1261, 'VELA CHAMA ESTRELAR C/2', 34060000, 2147483647, NULL, NULL, NULL, 1.86, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13351, 2, 14, 2, 1202, 'VELA DECORATIVA CORACAO AZUL C/3', 34060000, 2147483647, NULL, NULL, NULL, 3.68, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13352, 2, 14, 2, 1203, 'VELA DECORATIVA CORACAO ROSA C/3', 34060000, 2147483647, NULL, NULL, NULL, 3.68, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13353, 2, 14, 2, 1200, 'VELA DECORATIVA ESTRELA AZUL C/3', 34060000, 2147483647, NULL, NULL, NULL, 3.68, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13354, 2, 14, 2, 1201, 'VELA DECORATIVA ESTRELA ROSA C/3', 34060000, 2147483647, NULL, NULL, NULL, 3.68, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13355, 2, 14, 2, 1260, 'VELA FONTE ESTRELAR  C/1', 34060000, 2147483647, NULL, NULL, NULL, 3.31, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13356, 2, 14, 2, 1210, 'VELA GLITER AZUL Nº 0  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13357, 2, 14, 2, 1211, 'VELA GLITER AZUL Nº 1  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13358, 2, 14, 2, 1212, 'VELA GLITER AZUL Nº 2  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13359, 2, 14, 2, 1213, 'VELA GLITER AZUL Nº 3  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13360, 2, 14, 2, 1214, 'VELA GLITER AZUL Nº 4  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13361, 2, 14, 2, 1215, 'VELA GLITER AZUL Nº 5  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13362, 2, 14, 2, 1216, 'VELA GLITER AZUL Nº 6  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13363, 2, 14, 2, 1217, 'VELA GLITER AZUL Nº 7  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13364, 2, 14, 2, 1218, 'VELA GLITER AZUL Nº 8  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13365, 2, 14, 2, 1219, 'VELA GLITER AZUL Nº 9  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13366, 2, 14, 2, 1250, 'VELA GLITER BRANCA Nº 0  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13367, 2, 14, 2, 1251, 'VELA GLITER BRANCA Nº 1  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13368, 2, 14, 2, 1252, 'VELA GLITER BRANCA Nº 2  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13369, 2, 14, 2, 1253, 'VELA GLITER BRANCA Nº 3  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13370, 2, 14, 2, 1254, 'VELA GLITER BRANCA Nº 4  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13371, 2, 14, 2, 1255, 'VELA GLITER BRANCA Nº 5  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13372, 2, 14, 2, 1256, 'VELA GLITER BRANCA Nº 6  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13373, 2, 14, 2, 1257, 'VELA GLITER BRANCA Nº 7  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13374, 2, 14, 2, 1258, 'VELA GLITER BRANCA Nº 8  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13375, 2, 14, 2, 1259, 'VELA GLITER BRANCA Nº 9  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13376, 2, 14, 2, 1220, 'VELA GLITER ROSA Nº 0  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13377, 2, 14, 2, 1221, 'VELA GLITER ROSA Nº 1  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13378, 2, 14, 2, 1222, 'VELA GLITER ROSA Nº 2  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13379, 2, 14, 2, 1223, 'VELA GLITER ROSA Nº 3  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13380, 2, 14, 2, 1224, 'VELA GLITER ROSA Nº 4  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13381, 2, 14, 2, 1225, 'VELA GLITER ROSA Nº 5  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13382, 2, 14, 2, 1226, 'VELA GLITER ROSA Nº 6  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13383, 2, 14, 2, 1227, 'VELA GLITER ROSA Nº 7  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13384, 2, 14, 2, 1228, 'VELA GLITER ROSA Nº 8  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13385, 2, 14, 2, 1229, 'VELA GLITER ROSA Nº 9  C/1', 34060000, 2147483647, NULL, NULL, NULL, 1.4, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13386, 2, 14, 2, 1205, 'VELA INTERROGACAO AZUL C/1', 34060000, 2147483647, NULL, NULL, NULL, 2.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13387, 2, 14, 2, 1207, 'VELA INTERROGACAO BRANCA C/1', 34060000, 2147483647, NULL, NULL, NULL, 2.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13388, 2, 14, 2, 1206, 'VELA INTERROGACAO ROSA C/1', 34060000, 2147483647, NULL, NULL, NULL, 2.1, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13389, 2, 14, 2, 1266, 'VELA MUSICAL BOLA C/1', 34060000, 2147483647, NULL, NULL, NULL, 11.8, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13390, 2, 14, 2, 1265, 'VELA MUSICAL FLOR C/1', 34060000, 2147483647, NULL, NULL, NULL, 11.8, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13391, 2, 14, 2, 1262, 'VELA PALITO ESPIRAL AZUL C/ 20 ', 34060000, 2147483647, NULL, NULL, NULL, 1.88, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13392, 2, 14, 2, 1263, 'VELA PALITO ESPIRAL BRANCO C/ 20 ', 34060000, 2147483647, NULL, NULL, NULL, 1.88, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL),
(13393, 2, 14, 2, 1264, 'VELA PALITO ESPIRAL ROSA C/ 20 ', 34060000, 2147483647, NULL, NULL, NULL, 1.88, NULL, NULL, 0, 0, 0, NULL, 0, 0, 1, NULL);

-- --------------------------------------------------------

--
-- Estrutura para tabela `produto_categoria`
--

CREATE TABLE `produto_categoria` (
  `id_produto` int(11) NOT NULL,
  `id_categoria` int(11) NOT NULL,
  `dt_datetime` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Estrutura para tabela `produto_imagem`
--

CREATE TABLE `produto_imagem` (
  `pi_id` int(11) NOT NULL,
  `fk_produto_id` int(11) NOT NULL,
  `fk_imagem_id` int(11) NOT NULL,
  `pi_datetime` datetime DEFAULT NULL,
  `pi_resumo` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='Imagens do produtos.';

-- --------------------------------------------------------

--
-- Estrutura para tabela `produto_mensagem`
--

CREATE TABLE `produto_mensagem` (
  `prm_prod_id` int(11) NOT NULL,
  `prm_men_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='Relação entre produto e mensagem.';

-- --------------------------------------------------------

--
-- Estrutura para tabela `produto_particularidade_opcoes`
--

CREATE TABLE `produto_particularidade_opcoes` (
  `id_produto` int(11) NOT NULL,
  `id_produto_opcoes` int(11) NOT NULL,
  `dt_datetime` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Estrutura para tabela `retorno_pagseguro`
--

CREATE TABLE `retorno_pagseguro` (
  `rps_id` int(11) NOT NULL,
  `Referencia` int(11) NOT NULL,
  `TransacaoID` varchar(255) NOT NULL,
  `DataTransacao` datetime NOT NULL,
  `VendedorEmail` varchar(255) DEFAULT NULL,
  `Extras` varchar(255) DEFAULT NULL,
  `TipoFrete` varchar(10) DEFAULT NULL,
  `ValorFrete` varchar(11) DEFAULT NULL,
  `Anotacao` varchar(255) DEFAULT NULL,
  `TipoPagamento` varchar(255) DEFAULT NULL,
  `StatusTransacao` varchar(255) DEFAULT NULL,
  `CliNome` varchar(255) DEFAULT NULL,
  `CliEmail` varchar(200) DEFAULT NULL,
  `CliEndereco` varchar(200) DEFAULT NULL,
  `CliNumero` varchar(10) DEFAULT NULL,
  `CliComplemento` varchar(100) DEFAULT NULL,
  `CliBairro` varchar(100) DEFAULT NULL,
  `CliCidade` varchar(100) DEFAULT NULL,
  `CliEstado` varchar(2) DEFAULT NULL,
  `CliCEP` varchar(8) DEFAULT NULL,
  `CliTelefone` varchar(45) DEFAULT NULL,
  `NumItens` int(11) DEFAULT NULL,
  `Parcelas` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='Retorno do pedido do cliente.';

-- --------------------------------------------------------

--
-- Estrutura para tabela `retorno_pagseguro_produtos`
--

CREATE TABLE `retorno_pagseguro_produtos` (
  `rpsp` int(11) NOT NULL,
  `ProdID` int(11) NOT NULL,
  `RetornoPagSeguroID` int(11) NOT NULL,
  `ProdDescricao` varchar(255) COLLATE utf8_bin NOT NULL,
  `ProdValor` float NOT NULL,
  `ProdQuantidade` int(11) NOT NULL,
  `ProdFrete` float NOT NULL,
  `ClienteID` int(11) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_bin;

-- --------------------------------------------------------

--
-- Estrutura para tabela `telefone`
--

CREATE TABLE `telefone` (
  `id` int(11) NOT NULL,
  `id_usuario` int(11) DEFAULT NULL,
  `tx_ddd` varchar(2) NOT NULL,
  `tx_telefone` varchar(9) NOT NULL,
  `nu_ramal` varchar(4) DEFAULT NULL,
  `dt_datetime` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Despejando dados para a tabela `telefone`
--

INSERT INTO `telefone` (`id`, `id_usuario`, `tx_ddd`, `tx_telefone`, `nu_ramal`, `dt_datetime`) VALUES
(1, 14, '61', '996711594', '1594', '2019-07-03 14:05:24'),
(2, 14, '61', '36203019', '3019', '2019-07-03 14:05:24');

-- --------------------------------------------------------

--
-- Estrutura para tabela `usuario`
--

CREATE TABLE `usuario` (
  `id` int(11) NOT NULL,
  `no_nome` varchar(60) NOT NULL,
  `nu_cpf` varchar(11) NOT NULL,
  `dt_nascimento` date DEFAULT NULL,
  `tx_sobremim` varchar(140) DEFAULT NULL,
  `tx_descricao` text DEFAULT NULL,
  `is_newsletter` tinyint(1) DEFAULT NULL,
  `st_ativo` tinyint(1) DEFAULT 1,
  `dt_datetime` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Despejando dados para a tabela `usuario`
--

INSERT INTO `usuario` (`id`, `no_nome`, `nu_cpf`, `dt_nascimento`, `tx_sobremim`, `tx_descricao`, `is_newsletter`, `st_ativo`, `dt_datetime`) VALUES
(14, 'Carlos Eduardo', '97714267100', '1983-12-07', 'Sincero e Belo', 'Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Curabitur aliquet quam id dui posuere blandit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Donec velit neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula. Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem. Nulla porttitor accumsan tincidunt. Cras ultricies ligula sed magna dictum porta. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Donec velit neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula. Sed porttitor lectus nibh. Nulla quis lorem ut libero malesuada feugiat. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus.', 1, 1, '2019-05-08 08:47:00'),
(16, 'Brenna Lídia', '02505646104', '1988-09-23', 'Nulla porttitor accumsan tincidunt.', 'Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla quis lorem ut libero malesuada feugiat. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Cras ultricies ligula sed magna dictum porta.', 1, 1, '2019-05-08 00:00:00'),
(17, 'Cleiton', '15559000035', '1986-05-06', 'Sobremim 1', 'Descricao 2', NULL, 1, '2019-05-30 11:27:29'),
(18, 'Geovana', '66668374018', '2007-02-10', 'Sobremim 2', 'Descricao 2', NULL, 1, '2019-05-30 09:22:22');

-- --------------------------------------------------------

--
-- Estrutura para tabela `usuario_logins`
--

CREATE TABLE `usuario_logins` (
  `id_usuario` int(11) NOT NULL,
  `id_login` int(11) NOT NULL,
  `is_main` tinyint(1) DEFAULT NULL,
  `dt_datetime` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Despejando dados para a tabela `usuario_logins`
--

INSERT INTO `usuario_logins` (`id_usuario`, `id_login`, `is_main`, `dt_datetime`) VALUES
(14, 1, 1, '2019-07-11 14:55:20');

-- --------------------------------------------------------

--
-- Estrutura para tabela `usuario_telefone`
--

CREATE TABLE `usuario_telefone` (
  `id_usuario` int(11) NOT NULL,
  `id_telefone` int(11) NOT NULL,
  `is_main` int(11) DEFAULT NULL,
  `dt_datetime` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Índices de tabelas apagadas
--

--
-- Índices de tabela `acesso_emails`
--
ALTER TABLE `acesso_emails`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `auth_strategy_tipo`
--
ALTER TABLE `auth_strategy_tipo`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `categoria`
--
ALTER TABLE `categoria`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_cat_pai_id` (`id_pai`),
  ADD KEY `fk_empresa` (`id_empresa`);

--
-- Índices de tabela `empreendimento`
--
ALTER TABLE `empreendimento`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `empresa`
--
ALTER TABLE `empresa`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_usuario` (`id_usuario`);

--
-- Índices de tabela `empresa_endereco`
--
ALTER TABLE `empresa_endereco`
  ADD PRIMARY KEY (`id_empresa`,`id_endereco`),
  ADD KEY `fk_endereco_c` (`id_endereco`);

--
-- Índices de tabela `empresa_imagem`
--
ALTER TABLE `empresa_imagem`
  ADD PRIMARY KEY (`emi_emp_id`,`emi_img_id`);

--
-- Índices de tabela `empresa_telefone`
--
ALTER TABLE `empresa_telefone`
  ADD PRIMARY KEY (`id_empresa`,`id_telefone`),
  ADD KEY `fk_telefone_d` (`id_telefone`);

--
-- Índices de tabela `endereco`
--
ALTER TABLE `endereco`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_cliente_endereco_1` (`id_usuario`);

--
-- Índices de tabela `imagem`
--
ALTER TABLE `imagem`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `mensagem`
--
ALTER TABLE `mensagem`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_men_cliente_id` (`fk_usuario_id`);

--
-- Índices de tabela `particularidade`
--
ALTER TABLE `particularidade`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `particularidade_opcoes`
--
ALTER TABLE `particularidade_opcoes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_tro_tr_id` (`id_particularidade`);

--
-- Índices de tabela `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `pedido_produtos`
--
ALTER TABLE `pedido_produtos`
  ADD PRIMARY KEY (`id_pedido`,`id_produto`),
  ADD UNIQUE KEY `id_pedido` (`id_pedido`,`id_produto`);

--
-- Índices de tabela `perfil`
--
ALTER TABLE `perfil`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_perfil_f` (`id_empreendimento`);

--
-- Índices de tabela `perfil_empresa_usuario`
--
ALTER TABLE `perfil_empresa_usuario`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `id_usuario` (`id_usuario`,`id_empresa`,`id_perfil`),
  ADD KEY `fk_empresa_a` (`id_empresa`),
  ADD KEY `fk_perfil_a` (`id_perfil`);

--
-- Índices de tabela `produto`
--
ALTER TABLE `produto`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_pr_em_id` (`id_empresa`),
  ADD KEY `fk_pr_us_id` (`id_usuario`);

--
-- Índices de tabela `produto_categoria`
--
ALTER TABLE `produto_categoria`
  ADD PRIMARY KEY (`id_produto`,`id_categoria`),
  ADD KEY `fk_pc_cat_id` (`id_categoria`);

--
-- Índices de tabela `produto_imagem`
--
ALTER TABLE `produto_imagem`
  ADD PRIMARY KEY (`pi_id`),
  ADD KEY `fk_prim_pr_id` (`fk_produto_id`),
  ADD KEY `fk_prim_im_id` (`fk_imagem_id`);

--
-- Índices de tabela `produto_mensagem`
--
ALTER TABLE `produto_mensagem`
  ADD PRIMARY KEY (`prm_prod_id`,`prm_men_id`),
  ADD KEY `fk_prm_men_id` (`prm_men_id`);

--
-- Índices de tabela `produto_particularidade_opcoes`
--
ALTER TABLE `produto_particularidade_opcoes`
  ADD PRIMARY KEY (`id_produto`,`id_produto_opcoes`),
  ADD KEY `id_tipo_referencia_opcoes` (`id_produto_opcoes`);

--
-- Índices de tabela `retorno_pagseguro`
--
ALTER TABLE `retorno_pagseguro`
  ADD PRIMARY KEY (`rps_id`),
  ADD KEY `fk_Referencia_cliente_id` (`Referencia`);

--
-- Índices de tabela `retorno_pagseguro_produtos`
--
ALTER TABLE `retorno_pagseguro_produtos`
  ADD PRIMARY KEY (`rpsp`);

--
-- Índices de tabela `telefone`
--
ALTER TABLE `telefone`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_usuario_b` (`id_usuario`);

--
-- Índices de tabela `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nu_cpf` (`nu_cpf`);

--
-- Índices de tabela `usuario_logins`
--
ALTER TABLE `usuario_logins`
  ADD UNIQUE KEY `id_usuario` (`id_usuario`,`id_login`,`is_main`);

--
-- AUTO_INCREMENT de tabelas apagadas
--

--
-- AUTO_INCREMENT de tabela `acesso_emails`
--
ALTER TABLE `acesso_emails`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT de tabela `auth_strategy_tipo`
--
ALTER TABLE `auth_strategy_tipo`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de tabela `categoria`
--
ALTER TABLE `categoria`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de tabela `empreendimento`
--
ALTER TABLE `empreendimento`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de tabela `empresa`
--
ALTER TABLE `empresa`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de tabela `endereco`
--
ALTER TABLE `endereco`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de tabela `imagem`
--
ALTER TABLE `imagem`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de tabela `particularidade`
--
ALTER TABLE `particularidade`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de tabela `particularidade_opcoes`
--
ALTER TABLE `particularidade_opcoes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de tabela `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=90;

--
-- AUTO_INCREMENT de tabela `perfil`
--
ALTER TABLE `perfil`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de tabela `perfil_empresa_usuario`
--
ALTER TABLE `perfil_empresa_usuario`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT de tabela `produto`
--
ALTER TABLE `produto`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Número do primeiro produto do carrinho. Número único que identifica o produto em sua loja (não pode se repetir).', AUTO_INCREMENT=13394;

--
-- AUTO_INCREMENT de tabela `produto_imagem`
--
ALTER TABLE `produto_imagem`
  MODIFY `pi_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=179;

--
-- AUTO_INCREMENT de tabela `retorno_pagseguro`
--
ALTER TABLE `retorno_pagseguro`
  MODIFY `rps_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=97;

--
-- AUTO_INCREMENT de tabela `retorno_pagseguro_produtos`
--
ALTER TABLE `retorno_pagseguro_produtos`
  MODIFY `rpsp` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT de tabela `telefone`
--
ALTER TABLE `telefone`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de tabela `usuario`
--
ALTER TABLE `usuario`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=83;

--
-- Restrições para dumps de tabelas
--

--
-- Restrições para tabelas `categoria`
--
ALTER TABLE `categoria`
  ADD CONSTRAINT `fk_cat_pai_id` FOREIGN KEY (`id_pai`) REFERENCES `categoria` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_empresa` FOREIGN KEY (`id_empresa`) REFERENCES `empresa` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `empresa`
--
ALTER TABLE `empresa`
  ADD CONSTRAINT `fk_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `empresa_endereco`
--
ALTER TABLE `empresa_endereco`
  ADD CONSTRAINT `fk_empresa_c` FOREIGN KEY (`id_empresa`) REFERENCES `empresa` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_endereco_c` FOREIGN KEY (`id_endereco`) REFERENCES `endereco` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `empresa_telefone`
--
ALTER TABLE `empresa_telefone`
  ADD CONSTRAINT `fk_empresa_d` FOREIGN KEY (`id_empresa`) REFERENCES `empresa` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_telefone_d` FOREIGN KEY (`id_telefone`) REFERENCES `telefone` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `endereco`
--
ALTER TABLE `endereco`
  ADD CONSTRAINT `fk_cliente_endereco_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `mensagem`
--
ALTER TABLE `mensagem`
  ADD CONSTRAINT `fk_men_cliente_id` FOREIGN KEY (`fk_usuario_id`) REFERENCES `usuario` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `particularidade_opcoes`
--
ALTER TABLE `particularidade_opcoes`
  ADD CONSTRAINT `fk_tro_tr_id` FOREIGN KEY (`id_particularidade`) REFERENCES `particularidade` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `perfil`
--
ALTER TABLE `perfil`
  ADD CONSTRAINT `fk_perfil_f` FOREIGN KEY (`id_empreendimento`) REFERENCES `empreendimento` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `perfil_empresa_usuario`
--
ALTER TABLE `perfil_empresa_usuario`
  ADD CONSTRAINT `fk_empresa_a` FOREIGN KEY (`id_empresa`) REFERENCES `empresa` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_perfil_a` FOREIGN KEY (`id_perfil`) REFERENCES `perfil` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_usuario_a` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `produto`
--
ALTER TABLE `produto`
  ADD CONSTRAINT `fk_pr_em_id` FOREIGN KEY (`id_empresa`) REFERENCES `empresa` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_pr_us_id` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `produto_categoria`
--
ALTER TABLE `produto_categoria`
  ADD CONSTRAINT `fk_pc_cat_id` FOREIGN KEY (`id_categoria`) REFERENCES `categoria` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_pc_prod_id` FOREIGN KEY (`id_produto`) REFERENCES `produto` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `produto_imagem`
--
ALTER TABLE `produto_imagem`
  ADD CONSTRAINT `fk_prim_im_id` FOREIGN KEY (`fk_imagem_id`) REFERENCES `imagem` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_prim_pr_id` FOREIGN KEY (`fk_produto_id`) REFERENCES `produto` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `produto_mensagem`
--
ALTER TABLE `produto_mensagem`
  ADD CONSTRAINT `fk_prm_men_id` FOREIGN KEY (`prm_men_id`) REFERENCES `mensagem` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_prm_prod_id` FOREIGN KEY (`prm_prod_id`) REFERENCES `produto` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `produto_particularidade_opcoes`
--
ALTER TABLE `produto_particularidade_opcoes`
  ADD CONSTRAINT `fk_produto` FOREIGN KEY (`id_produto`) REFERENCES `produto` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `id_tipo_referencia_opcoes` FOREIGN KEY (`id_produto_opcoes`) REFERENCES `particularidade_opcoes` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `retorno_pagseguro`
--
ALTER TABLE `retorno_pagseguro`
  ADD CONSTRAINT `fk_Referencia_cliente_id` FOREIGN KEY (`Referencia`) REFERENCES `usuario` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Restrições para tabelas `telefone`
--
ALTER TABLE `telefone`
  ADD CONSTRAINT `fk_usuario_b` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
