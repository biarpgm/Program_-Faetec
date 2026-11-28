CREATE TABLE ALUNO  
( 
 id_aluno INT PRIMARY KEY,  
 nome VARCHAR,  
 idade INT,  
 cpf  INT,  
); 

CREATE TABLE CURSO 
( 
 id_curso  INT PRIMARY KEY,  
 nome VARCHAR,  
 carga_horaria  INT,  
 id_professor INT,  
); 

CREATE TABLE PROFESSOR  
( 
 id_professor INT PRIMARY KEY,  
 nome VARCHAR,  
 cpf  INT,  
 formacao  VARCHAR,  
 id_departamento INT,  
); 

CREATE TABLE MATRICULA  
( 
 id_matricula INT PRIMARY KEY,  
 id_aluno INT,  
 id_curso INT,  
); 

CREATE TABLE DEPARTAMENTO  
( 
 id_departamento INT PRIMARY KEY,  
 nome  VARCHAR,  
); 

ALTER TABLE CURSO ADD FOREIGN KEY(id_professor) REFERENCES PROFESSOR  (id_professor)
ALTER TABLE PROFESSOR  ADD FOREIGN KEY(id_departamento) REFERENCES DEPARTAMENTO  (id_departamento)
ALTER TABLE MATRICULA  ADD FOREIGN KEY(id_aluno) REFERENCES ALUNO  (id_aluno)
ALTER TABLE MATRICULA  ADD FOREIGN KEY(id_curso) REFERENCES CURSO (id_curso)
