-- apagando banco de dados
drop database dbRoterioDiario;

-- criando o banco de dados
create database dbRoterioDiario;

-- acessando o banco de dados criado
use dbRoterioDiario;

-- criando as tabelas do banco de dados
create table tbRegistrosDiarios(
codReg int not null auto_increment,
atividade varchar(100) not null,
status_atv varchar(50),
primary key(codReg));

create table tbInstrutores(
codInst int not null auto_increment,
nome_inst varchar(100),
especialidade varchar(100),
telefone varchar(20),
primary key(codInst));

create table tbEquipamentos(
codEquip int not null auto_increment,
nome_equip varchar(100),
quantidade int,
status_equip varchar(50),
primary key(codEquip));

-- visualizando as tabelas criadas
show tables;

-- visualizando as estruturas das tabelas criadas
desc tbRegistrosDiarios;

-- inserindo registros nas tabelas

insert into tbRegistrosDiarios(atividade,status_atv)values('Canoagem','alugado');
insert into tbRegistrosDiarios(atividade,status_atv)values('Paraquedismo','disponivel');
insert into tbRegistrosDiarios(atividade,status_atv)values('Arco e flecha','reservado');
insert into tbRegistrosDiarios(atividade,status_atv)values('Hipismo','disponivel');
insert into tbRegistrosDiarios(atividade,status_atv)values('Escalagem','alugado');

-- visualizando os registros/dados nas tabelas
select * from tbRegistrosDiarios;

-- busca por nome
select * from tbRegistrosDiarios where atividade like '%i%';

-- busca por código
select * from tbRegistrosDiarios where codReg = 3;

-- alterando registros diários
-- update tbRegistrosDiarios set atividade=?, status_atv=? where codReg=?;

-- excluindo registro diários
-- delete from tbRegistrosDiarios where codReg = ?