CREATE TABLE aluno (
    id_aluno BIGINT NOT NULL,
    nome CHARACTER VARYING NOT NULL,
    cpf CHARACTER VARYING NOT NULL,
    telefone CHARACTER VARYING NOT NULL,
    data_nascimento DATE NOT NULL
);

CREATE TABLE aluno_plano (
    id_aluno_plano BIGINT NOT NULL,
    id_aluno BIGINT NOT NULL,
    id_plano BIGINT NOT NULL,
    data_inicio DATE NOT NULL,
    data_fim DATE NOT NULL
);

CREATE TABLE exercicio (
    id_exercicio BIGINT NOT NULL,
    nome CHARACTER VARYING NOT NULL,
    grupo_muscular CHARACTER VARYING NOT NULL
);

CREATE TABLE pagamento (
    id_pagamento BIGINT NOT NULL,
    id_aluno BIGINT NOT NULL,
    valor REAL NOT NULL,
    data_pagamento DATE NOT NULL,
    status BOOLEAN NOT NULL
);

CREATE TABLE plano (
    id_plano BIGINT NOT NULL,
    nome CHARACTER VARYING NOT NULL,
    valor REAL NOT NULL
);

CREATE TABLE presenca (
    id_presenca BIGINT NOT NULL,
    id_aluno BIGINT NOT NULL,
    data DATE NOT NULL,
    horario TIME WITHOUT TIME ZONE NOT NULL
);

CREATE TABLE professor (
    id_professor BIGINT NOT NULL,
    nome CHARACTER VARYING NOT NULL,
    especialidade CHARACTER VARYING NOT NULL
);

CREATE TABLE serie (
    id_serie BIGINT NOT NULL,
    nome CHARACTER VARYING NOT NULL,
    objetivo CHARACTER VARYING NOT NULL,
    id_professor BIGINT NOT NULL,
    id_aluno BIGINT NOT NULL
);

CREATE TABLE serie_exercicio (
    id_serie_exercicio BIGINT NOT NULL,
    id_serie BIGINT NOT NULL,
    id_exercicio BIGINT NOT NULL,
    repeticoes CHARACTER VARYING NOT NULL
);