





-------------------------------------------------------

SELECT * FROM u573575673_ispon.empresa_imagem;

select * from u573575673_ispon.empresa;
delete from u573575673_ispon.empresa where id > 2;

SELECT * FROM u573575673_ispon.telefone;
delete FROM u573575673_ispon.telefone where id > 18;

SELECT * FROM u573575673_ispon.empresa_telefone;
delete from u573575673_ispon.empresa_telefone where id_empresa > 2;

SELECT * FROM u573575673_ispon.endereco;
DELETE FROM u573575673_ispon.endereco where id > 5;

SELECT * FROM u573575673_ispon.empresa_endereco;
DELETE FROM u573575673_ispon.empresa_endereco where id_endereco > 5;








-------------------------------------------------------








WITH RECURSIVE sponsorme AS (

( SELECT id as id_pico
, id_usuario
, no_nome
, tx_descricao
, tx_latitude
, tx_longitude
, id_empresa
, dt_datetime 
, true as is_empresa
, SQRT(POW((69.1 * (tx_latitude - -16.211338)) , 2 ) + POW((53 * (tx_longitude - -47.923605)), 2)) AS distance 
FROM u573575673_ispon.picos )

UNION

( SELECT pi.id as id_pico
, pi.id_usuario
, usuario.no_nome
, null as tx_descricao
, pi.tx_latitude
, pi.tx_longitude
, null as id_empresa
, pi.dt_datetime 
, false as is_empresa
, SQRT(POW((69.1 * (pi.tx_latitude - -16.211338)) , 2 ) + POW((53 * (pi.tx_longitude - -47.923605)), 2)) AS distance 
FROM u573575673_ispon.picos_usuarios pi
INNER JOIN usuario ON usuario.id = pi.id_usuario )

) SELECT * FROM sponsorme 
ORDER BY distance ASC;






-------------------------------------------------------

SELECT * FROM u573575673_ispon.empresa;

SELECT * FROM u573575673_ispon.empresa_endereco;

SELECT * FROM u573575673_ispon.endereco;


select * from u573575673_ispon.picos_usuarios;

update u573575673_ispon.picos_usuarios set tx_latitude = '-16.109577', tx_longitude = '-47.941934' where id = 1




			WITH RECURSIVE sponsorme AS (  (
                    SELECT empresa.id as id
                         , 1 as id_pico_tipo
                         , empresa.no_razao_social as no_nome
                         , empresa.tx_inscricao as tx_descricao
                         , endereco.tx_latitude
                         , endereco.tx_longitude
                         , empresa.dt_datetime 
                         , SQRT(POW((69.1 * (endereco.tx_latitude - 0)) , 2 ) + POW((53 * (endereco.tx_longitude - 0)), 2)) AS distance 
                      FROM empresa 
                INNER JOIN empresa_endereco emp_end ON (emp_end.id_empresa = empresa.id AND emp_end.is_main = true)
                INNER JOIN endereco ON endereco.id = emp_end.id_endereco

                ) UNION ( 

                    SELECT id
                         , 2 as id_pico_tipo
                         , no_nome
                         , tx_descricao
                         , tx_latitude
                         , tx_longitude
                         , dt_datetime 
                         , SQRT(POW((69.1 * (tx_latitude - 0)) , 2 ) + POW((53 * (tx_longitude - 0)), 2)) AS distance 
                      FROM picos 

              ) UNION ( 

                    SELECT pi.id_usuario as id
                         , 3 as id_pico_tipo
                         , usuario.no_nome
                         , null as tx_descricao
                         , pi.tx_latitude
                         , pi.tx_longitude
                         , pi.dt_datetime
                         , SQRT(POW((69.1 * (pi.tx_latitude - 0)) , 2 ) + POW((53 * (pi.tx_longitude - 0)), 2)) AS distance 
                      FROM picos_usuarios pi
                INNER JOIN usuario ON usuario.id = pi.id_usuario 
                
				)

            ) SELECT * FROM sponsorme ORDER BY distance ASC;





------------------------------------------


insert into u573575673_ispon.picos (id_usuario, no_nome, tx_descricao, tx_latitude, tx_longitude, id_empresa) values (14, 'Mini Ramp 1', 'Desc 1', '-16.211338', '-47.923605', 2);
insert into u573575673_ispon.picos (id_usuario, no_nome, tx_descricao, tx_latitude, tx_longitude, id_empresa) values (14, 'Mini Ramp 2', 'Desc 2', '-16.250330', '-47.950816', 2);
insert into u573575673_ispon.picos (id_usuario, no_nome, tx_descricao, tx_latitude, tx_longitude, id_empresa) values (14, 'Mini Ramp 3', 'Desc 3', '-16.212605', '-47.929470', 2);
insert into u573575673_ispon.picos (id_usuario, no_nome, tx_descricao, tx_latitude, tx_longitude, id_empresa) values (14, 'Mini Ramp 4', 'Desc 4', '-16.208874', '-47.927159', 2);
insert into u573575673_ispon.picos (id_usuario, no_nome, tx_descricao, tx_latitude, tx_longitude, id_empresa) values (14, 'Mini Ramp 5', 'Desc 5', '-16.205166', '-47.924941', 2);
insert into u573575673_ispon.picos (id_usuario, no_nome, tx_descricao, tx_latitude, tx_longitude, id_empresa) values (14, 'Mini Ramp 6', 'Desc 6', '-16.206165', '-47.925666', 2);
insert into u573575673_ispon.picos (id_usuario, no_nome, tx_descricao, tx_latitude, tx_longitude, id_empresa) values (14, 'Mini Ramp 7', 'Desc 7', '-16.208879', '-47.927378', 2);
insert into u573575673_ispon.picos (id_usuario, no_nome, tx_descricao, tx_latitude, tx_longitude, id_empresa) values (14, 'Mini Ramp 8', 'Desc 8', '-16.216103', '-47.931704', 2);
insert into u573575673_ispon.picos (id_usuario, no_nome, tx_descricao, tx_latitude, tx_longitude, id_empresa) values (14, 'Mini Ramp 9', 'Desc 9', '-16.223807', '-47.936354', 2);


update u573575673_ispon.endereco set tx_latitude = '-15.749941', tx_longitude = '-47.893257' where id = 2;


/*****************************************************************/

SELECT * FROM u573575673_ispon.usuario;
SELECT * FROM u573575673_ispon.empresa;
SELECT * FROM u573575673_ispon.endereco;
update u573575673_ispon.endereco set tx_latitude = '-16.079425', tx_longitude = '-47.984681' where id = 5;
, -47.984681
-15.749941, -47.893257
-16.209284,-47.922210
/*****************************************************************/


SELECT * FROM u573575673_ispon.produto;


update u573575673_ispon.produto set 
id_pedido_forma_compra = 1,
tx_resumo = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
where id > 13398;



/*****************************************************************/




                                 SELECT empresa.id as cd_empresa
                                      , empresa.id_usuario
                                      , empresa.no_razao_social
                                      , empresa.no_fantasia
                                      , empresa.nu_cnpj_cpf
                                      , endereco.tx_latitude
                                      , endereco.tx_longitude
                                      , SQRT(POW((69.1 * (endereco.tx_latitude - 5)) , 2 ) + POW((53 * (endereco.tx_longitude - 5)), 2)) AS distance

                                      , empresa_imagem.is_main
                                      , imagem.id as id_imagem
                                      , imagem.tx_extensao
                                      , imagem.tx_path

                                   FROM empresa 
						LEFT OUTER JOIN empresa_endereco emp_end ON emp_end.id_empresa = empresa.id 
                             INNER JOIN endereco ON endereco.id = emp_end.id_endereco 
						LEFT OUTER JOIN empresa_imagem ON empresa_imagem.id_empresa = empresa.id 
					         INNER JOIN imagem ON ( empresa_imagem.id_imagem = imagem.id AND empresa_imagem.is_main = 1 )

                                  WHERE emp_end.is_main = true
                                    AND empresa.is_ativo = true

                               ORDER BY distance ASC


/*****************************************************************/


WITH RECURSIVE my_cte AS (

			 (SELECT empresa.id as cd_empresa
				  , empresa.id_usuario
				  , empresa.no_razao_social
				  , empresa.no_fantasia
				  , empresa.nu_cnpj_cpf
				  , empresa.nu_ordem
				  , endereco.tx_latitude
				  , endereco.tx_longitude

				  , SQRT(POW((69.1 * (endereco.tx_latitude - 5)) , 2 ) + POW((53 * (endereco.tx_longitude - 5)), 2)) AS distance 
			   FROM empresa 
	LEFT OUTER JOIN empresa_endereco emp_end 
				 ON emp_end.id_empresa = empresa.id
		 INNER JOIN endereco ON endereco.id = emp_end.id_endereco
			  WHERE emp_end.is_main = true
				AND nu_ordem < 100
				AND empresa.is_ativo = true
		   ORDER BY nu_ordem ASC)

UNION

 (SELECT empresa.id as cd_empresa
				  , empresa.id_usuario
				  , empresa.no_razao_social
				  , empresa.no_fantasia
				  , empresa.nu_cnpj_cpf
				  , empresa.nu_ordem
				  , endereco.tx_latitude
				  , endereco.tx_longitude

				  , SQRT(POW((69.1 * (endereco.tx_latitude - 5)) , 2 ) + POW((53 * (endereco.tx_longitude - 5)), 2)) AS distance 
			   FROM empresa 
	LEFT OUTER JOIN empresa_endereco emp_end 
				 ON emp_end.id_empresa = empresa.id
		 INNER JOIN endereco ON endereco.id = emp_end.id_endereco
			  WHERE emp_end.is_main = true
				AND empresa.is_ativo = true
		   ORDER BY distance ASC)

) SELECT * FROM my_cte;



-----------------------------------------------------------


		WITH RECURSIVE sponsorme AS ( 

        ( 	select empresa.id as id
                 , 1 as id_pico_tipo /*tipo empresa*/
                 , empresa.no_razao_social as no_nome
                 , empresa.tx_inscricao as tx_descricao
                 , endereco.tx_latitude
                 , endereco.tx_longitude
                 , empresa.dt_datetime 
                 , SQRT(POW((69.1 * (endereco.tx_latitude - 0)) , 2 ) + POW((53 * (endereco.tx_longitude - 0)), 2)) AS distance 
              from empresa 
        inner join empresa_endereco emp_end on (emp_end.id_empresa = empresa.id and emp_end.is_main = true)
        inner join endereco on (endereco.id = emp_end.id_endereco)

                ) UNION ( 

            SELECT id
				 , 2 as id_pico_tipo /*tipo picos*/
                 , no_nome
                 , tx_descricao
                 , tx_latitude
                 , tx_longitude
                 , dt_datetime 
                 , SQRT(POW((69.1 * (tx_latitude - 0)) , 2 ) + POW((53 * (tx_longitude - 0)), 2)) AS distance 
              FROM picos 
              
              ) UNION ( 
              
            SELECT pi.id_usuario as id
                 , 3 as id_pico_tipo /*tipo usuario*/
				 , usuario.no_nome
                 , null as tx_descricao
                 , pi.tx_latitude
                 , pi.tx_longitude
                 , pi.dt_datetime
                 , SQRT(POW((69.1 * (pi.tx_latitude - 0)) , 2 ) + POW((53 * (pi.tx_longitude - 0)), 2)) AS distance 
              FROM picos_usuarios pi
        INNER JOIN usuario ON usuario.id = pi.id_usuario )

) SELECT * FROM sponsorme ORDER BY distance ASC;


-------------------------------------------------------------


select empresa.id as id
                 , 1 as id_pico_tipo
                 , empresa.no_razao_social as no_nome
                 , empresa.tx_inscricao as tx_descricao
                 , endereco.tx_latitude
                 , endereco.tx_longitude
                 , empresa.dt_datetime 
                 , SQRT(POW((69.1 * (endereco.tx_latitude - 0)) , 2 ) + POW((53 * (endereco.tx_longitude - 0)), 2)) AS distance 
              from empresa 
        inner join empresa_endereco emp_end on emp_end.id_empresa = empresa.id
        inner join endereco on endereco.id = emp_end.id_endereco;
        
        
			select * 
			  from empresa 
        inner join empresa_endereco emp_end on emp_end.id_empresa = empresa.id
        inner join endereco on (endereco.id = emp_end.id_endereco and endereco.is_main = 1);



/*
                select empresa.id as id
                , 1 as id_pico_tipo, empresa.no_razao_social as no_nome, empresa.tx_inscricao as tx_descricao, endereco.tx_latitude, endereco.tx_longitude, empresa.dt_datetime 
                
                from empresa 
                inner join empresa_endereco emp_end on emp_end.id_empresa = empresa.id
                inner join endereco on endereco.id = emp_end.id_endereco;
        
        */

/*****************************************************************/

SELECT empresa_imagem.id_empresa, empresa_imagem.id_imagem, empresa_imagem.is_main, imagem.tx_extensao, imagem.tx_path 
FROM empresa_imagem LEFT OUTER JOIN imagem ON empresa_imagem.id_imagem = imagem.id
WHERE empresa_imagem.id_empresa = 1
AND empresa_imagem.is_main = 1;


SELECT * FROM empresa_imagem;
SELECT * FROM u573575673_ispon.imagem;



SELECT empresa.id as cd_empresa
                                      , empresa.id_usuario
                                      , empresa.no_razao_social
                                      , empresa.no_fantasia
                                      , empresa.nu_cnpj_cpf
                                      , endereco.tx_latitude
                                      , endereco.tx_longitude
                                      , SQRT(POW((69.1 * (endereco.tx_latitude - 5)) , 2 ) + POW((53 * (endereco.tx_longitude - 5)), 2)) AS distance

                                      , empresa_imagem.id_imagem
                                      , empresa_imagem.is_main
                                      , imagem.tx_extensao, imagem.tx_path
                                      
                                   FROM empresa 
                        LEFT OUTER JOIN empresa_endereco emp_end ON emp_end.id_empresa = empresa.id
                             INNER JOIN endereco ON endereco.id = empEnd.id_endereco
						LEFT OUTER JOIN empresa_imagem ON empresa_imagem.id_empresa = empresa.id
						     INNER JOIN imagem ON ( empresa_imagem.id_imagem = imagem.id AND empresa_imagem.is_main = 1 )

                                  WHERE emp_end.is_main = true
                                    AND empresa.is_ativo = true
                                    AND empresa_imagem.id_empresa = true

                               ORDER BY distance ASC
                               
                               
                               
                               
                               

/*****************************************************************/




		 SELECT empresa.id as id_empresa
              , empresa.id_usuario
			  , empresa.no_razao_social
			  , empresa.no_fantasia
			  , empresa.nu_cnpj_cpf
              , endereco.tx_latitude
              , endereco.tx_longitude
			  , SQRT(POW((69.1 * (endereco.tx_latitude - -16.2514778)) , 2 ) + POW((53 * (endereco.tx_longitude - -47.917755799999995)), 2)) AS distance 
		   FROM empresa 
LEFT OUTER JOIN empresa_endereco empEnd ON empEnd.id_empresa = empresa.id
     INNER JOIN endereco ON endereco.id = empEnd.id_endereco
		  WHERE empEnd.is_main = true
			AND empresa.is_ativo = true
	   ORDER BY distance ASC LIMIT 5;





/*
SELECT *, SQRT(POW((69.1 * (locations.latitude - -25.428356)) , 2 ) + POW((53 * (locations.longitude - -49.273252          )), 2)) AS distance FROM locations ORDER BY distance ASC LIMIT 5
SELECT *, SQRT(POW((69.1 * (locations.latitude - -16.2514778)) , 2 ) + POW((53 * (locations.longitude - -47.917755799999995)), 2)) AS distance FROM locations ORDER BY distance ASC LIMIT 5
*/


/*****************************************************************/

UPDATE u573575673_ispon.endereco SET tx_latitude = '-16.23207137853498', tx_longitude = '-47.915095048657214' WHERE id = 1;
UPDATE u573575673_ispon.endereco SET tx_latitude = '-16.23825197532992', tx_longitude = '-47.914065080395495' WHERE id = 2;
UPDATE u573575673_ispon.endereco SET tx_latitude = '-16.242784289574665', tx_longitude = '-47.91724081586913' WHERE id = 5;


SELECT * FROM u573575673_ispon.endereco;
/*
[{"lat":-16.23207137853498,"lng":-47.915095048657214}]
[{"lat":-16.23825197532992,"lng":-47.914065080395495}]
[{"lat":-16.242784289574665,"lng":-47.91724081586913}]



SELECT *, 
		SQRT(
        POW((69.1 * (registro.tx_latitude - -16.2514778)) , 2 ) + POW((53 * (registro.tx_longitude - -47.917755799999995)), 2)) AS distance 
FROM endereco registro ORDER BY distance ASC LIMIT 5

*/

/*****************************************************************/

SELECT * FROM u573575673_ispon.endereco;

[{"lat":-16.23207137853498,"lng":-47.915095048657214}]
[{"lat":-16.23825197532992,"lng":-47.914065080395495}]
[{"lat":-16.242784289574665,"lng":-47.91724081586913}]

SELECT * FROM u573575673_ispon.endereco;



SELECT *, 
		SQRT(
        POW((69.1 * (registro.tx_localizacao_mapa - -16.2514778)) , 2 ) + POW((53 * (registro.tx_localizacao_mapa - -47.917755799999995)), 2)) AS distance 
FROM endereco ORDER BY distance ASC LIMIT 5


-47.917755799999995


/*****************************************************************/

SELECT * FROM u573575673_ispon.endereco;

[{"lat":-16.23207137853498,"lng":-47.915095048657214}]
[{"lat":-16.23825197532992,"lng":-47.914065080395495}]
[{"lat":-16.242784289574665,"lng":-47.91724081586913}]

SELECT * FROM u573575673_ispon.endereco;

tx_longitude
tx_latitude


SELECT *, 
		SQRT(
        POW((69.1 * (registro.tx_localizacao_mapa - -16.2514778)) , 2 ) + POW((53 * (registro.tx_localizacao_mapa - -47.917755799999995)), 2)) AS distance 
FROM endereco ORDER BY distance ASC LIMIT 5


-47.917755799999995

/*****************************************************************/

INSERT INTO u573575673_ispon.telefone
(id_usuario
,tx_ddd
,tx_telefone
,is_main) VALUES (
14
,61
,996711594
,1);

select * from u573575673_ispon.empresa

SELECT `empresa`.`id`,
    `empresa`.`id_usuario`,
    `empresa`.`no_razao_social`,
    `empresa`.`no_fantasia`,
    `empresa`.`nu_cnpj_cpf`,
    `empresa`.`nu_prazo_maximo`,
    `empresa`.`vl_minimo`,
    `empresa`.`tx_inscricao`,
    `empresa`.`ds_email_xml`,
    `empresa`.`is_ativo`,
    `empresa`.`dt_datetime`
FROM `u573575673_ispon`.`empresa`;



delete from u573575673_ispon.telefone where id > 2

select * from u573575673_ispon.telefone


INSERT INTO u573575673_ispon.empresa_telefone (id_empresa,id_telefone,is_main) VALUES (2,2,0) 

select * from u573575673_ispon.empresa_telefone

select 


/*****************************************************************/

SELECT * FROM u573575673_ispon.produto;
SELECT * FROM u573575673_ispon.produto_categoria;
SELECT * FROM u573575673_ispon.produto_imagem;
SELECT * FROM u573575673_ispon.imagem;


SELECT id, id_empresa, id_usuario, id_pedido_forma_compra, nu_codigo, no_produto, nu_ncm, nu_codigo_barras, tx_referencia, tx_resumo, ds_produto, vl_produto, vl_promocional, vl_frete, nu_largura, nu_altura, nu_comprimento, nu_peso, nu_estoque, 1s_destaque, is_ativo, dt_datetime FROM u573575673_ispon.produto;


SELECT produto_categoria.id_produto, produto_categoria.id_categoria, categoria.no_categoria FROM produto_categoria INNER JOIN categoria on categoria.id = produto_categoria.id_categoria where produto_categoria.id_produto =13394;

Delete FROM u573575673_ispon.produto_categoria where id_produto >= 13401;
Delete FROM u573575673_ispon.produto_imagem where id_produto >= 13401;
Delete FROM u573575673_ispon.imagem where id > 9;
Delete FROM u573575673_ispon.produto where id >= 13401;


no_forma_compra
SELECT * FROM pedido_forma_compra
INSERT INTO `u573575673_ispon`.`telefone`
(`id`,
`id_usuario`,
`tx_ddd`,
`tx_telefone`,
`nu_ramal`,
`dt_datetime`,
`is_main`)
VALUES
(<{id: }>,
<{id_usuario: }>,
<{tx_ddd: }>,
<{tx_telefone: }>,
<{nu_ramal: }>,
<{dt_datetime: current_timestamp()}>,
<{is_main: }>);






/*****************************************************************/

SELECT produto_imagem.id as id_produto_imagem,
                         produto_imagem.id_produto
                       , produto_imagem.id_imagem
                       , produto_imagem.is_capa
                       , imagem.tx_path
                    FROM produto_imagem
              INNER JOIN imagem ON produto_imagem.id_imagem = imagem.id
              
              
INSERT INTO `u573575673_ispon`.`produto_imagem`
(id_produto, id_imagem, is_capa)
VALUES
(13394, 7, 1
);


SELECT emp.id as id_empresa
                            , CASE WHEN (emp.id_usuario = 14 ) THEN true else false END is_diretor
                            , emp.id_usuario
            	            , emp.no_fantasia
            	            , emp.no_razao_social
                            , emp.nu_cnpj_cpf
                            , emp.tx_localizacao_mapa
                            , emp.nu_prazo_maximo
                            , emp.vl_minimo
                            , emp.tx_inscricao
                            , emp.ds_email_xml
                         FROM empresa emp 
                        WHERE emp.is_ativo = 1
                          AND emp.id = 2
                          
                          
                          