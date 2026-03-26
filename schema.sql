CREATE DATABASE IF NOT EXISTS empresa DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE empresa;


CREATE TABLE IF NOT EXISTS clientes (
id INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(150) NOT NULL,
cpf CHAR(14) NOT NULL,
rg VARCHAR(20),
data_nasc DATE,
endereco VARCHAR(200),
cidade VARCHAR(100),
estado CHAR(2),
telefone VARCHAR(15),
celular VARCHAR(16),
email VARCHAR(150),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
UNIQUE KEY uk_clientes_cpf (cpf),
KEY idx_clientes_nome (nome)
);