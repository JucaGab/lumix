set NAMES utf8mb4;
drop database if exists streaming;
create database streaming character set utf8mb4 collate utf8mb4_general_ci;
use streaming;

create table usuarios(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,              
    criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

create table titulos(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    sinopse text NOT NULL,
    ano_lancamento int NOT NULL,
    tipo enum('filme', 'serie') NOT NULL,
    nota decimal(3,1),
    imagem varchar(255),
    trailer_url varchar(255)
);

CREATE TABLE temporadas(
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero INT NOT NULL,
    titulo_id INT NOT NULL,
    CONSTRAINT fk_temporadas_titulos FOREIGN KEY (titulo_id)
    REFERENCES titulos(id) ON DELETE CASCADE
);

CREATE TABLE episodios(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL, 
    numero INT NOT NULL,
    temporada_id INT NOT NULL,
    duracao_min INT NOT NULL,
    sinopse TEXT NOT NULL,
    CONSTRAINT fk_episodios_temporadas FOREIGN KEY (temporada_id)
    REFERENCES temporadas(id) ON DELETE CASCADE
);

CREATE TABLE generos(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE titulos_generos(
    titulo_id INT NOT NULL,
    genero_id INT NOT NULL,
    PRIMARY KEY (titulo_id, genero_id),
    CONSTRAINT fk_titulos_generos_titulo FOREIGN KEY (titulo_id)
    REFERENCES titulos(id) ON DELETE CASCADE,
    CONSTRAINT fk_titulos_generos_genero FOREIGN KEY (genero_id)
    REFERENCES generos(id) ON DELETE CASCADE
);

CREATE TABLE lista(
    usuario_id INT NOT NULL,
    titulo_id INT NOT NULL,
    assistido TINYINT(1) NOT NULL DEFAULT 0,
    PRIMARY KEY (usuario_id, titulo_id),
    CONSTRAINT fk_lista_usuario FOREIGN KEY (usuario_id)
    REFERENCES usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_lista_titulo FOREIGN KEY (titulo_id)
    REFERENCES titulos(id) ON DELETE CASCADE
);

INSERT INTO usuarios (nome, email, senha) VALUES
 ('Raphael', 'raphael@etecamp.com',
'$2b$10$GwgInX./YJ4FCWCj65Lc6.hP7gFjchWWWCKad5269zBfOi/RIYlZK'),
 ('Juca', 'juca@etecamp.com',   
'$2b$10$GwgInX./YJ4FCWCj65Lc6.hP7gFjchWWWCKad5269zBfOi/RIYlZK');

INSERT INTO titulos (nome, sinopse, ano_lancamento, tipo, nota, imagem) VALUES
 ('Interestelar', 'Um grupo de astronautas viaja por um buraco de minhoca para salvar a humanidade.', 2014, 'filme', 8.7, NULL),
 ('Breaking Bad', 'Um professor de química se torna um fabricante de metanfetamina.', 2008, 'serie', 9.5, NULL),
 ('Espetacular Homem-Aranha', 'Peter Parker ganha poderes de aranha e enfrenta vilões.', 2012, 'filme', 8.3, NULL);

INSERT INTO temporadas (numero, titulo_id) VALUES
 (1, 1),
 (1, 2),
 (1, 3),
 (2, 2);

INSERT INTO episodios (nome, numero, temporada_id, duracao_min, sinopse) VALUES
 ('Interstellar', 1, 1, 169, 'Um grupo de astronautas viaja por um buraco de minhoca para salvar a humanidade.'),
 ('Episódio 1', 1, 2, 58, 'Walter White começa sua jornada no mundo das drogas.'),
 ('Episódio 2', 2, 2, 48, 'Jesse Pinkman enfrenta desafios em seu caminho.'),
 ('Espetacular Homem-Aranha', 1, 3, 136, 'Peter Parker ganha poderes de aranha e enfrenta vilões.'),
 ('Episódio 1', 1, 4, 58, 'Walter White continua sua jornada no mundo das drogas.'),
 ('Episódio 2', 2, 4, 48, 'Jesse Pinkman enfrenta novos desafios em seu caminho.');
    
INSERT INTO generos (nome) VALUES
 ('Ação'),
 ('Drama'),
 ('Ficção Científica'),
 ('Romance');

INSERT INTO titulos_generos (titulo_id, genero_id) VALUES
(1, 3),
(1, 2),
(2, 2),
(2, 1),
(3, 1),
(3, 4);
INSERT INTO lista (usuario_id, titulo_id, assistido) VALUES
(1, 3, 1),
(1, 1, 1),
(1, 2, 0),
(2, 2, 1),
(2, 3, 0); 

UPDATE titulos
SET imagem = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe5UpwkVNohRSdhwIwO49-f-J1SStlfGcDhcEoWoLUtQ&s=10',
    trailer_url = 'https://www.youtube.com/embed/zSWdZVtXT7E'
WHERE nome = 'Interestelar';


UPDATE titulos
SET imagem = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW_VKsF8LAzGCQX1nte6nJ20pDHbS5NwqKoOskBZ9g2A&s=10',
    trailer_url = 'https://www.youtube.com/embed/-tnxzJ0SSOw'
WHERE nome = 'Espetacular Homem-Aranha';


UPDATE titulos
SET imagem = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsaU70LeqrcOhtLvFbajq9O2ro87I7T-hZd91evM8ElQ&s=10',
    trailer_url = 'https://www.youtube.com/embed/HhesaQXLuRY'
WHERE nome = 'Breaking Bad';
