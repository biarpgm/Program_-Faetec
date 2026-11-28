CREATE TABLE ALUNO  
( 
 id INT PRIMARY KEY,  
 nome VARCHAR,  
); 

CREATE TABLE TURMA  
( 
 id INT PRIMARY KEY,  
 semestre VARCHAR,  
 ano VARCHAR,  
 disciplina_id INT,  
); 

CREATE TABLE PROFESSOR 
( 
 id INT PRIMARY KEY,  
 nome VARCHAR,  
); 

CREATE TABLE DISCIPLINA 
( 
 id INT PRIMARY KEY,  
 nome VARCHAR,  
 professor_id INT,  
); 

CREATE TABLE matrícula_turma (N:N) 
( 
 aluno_id INT PRIMARY KEY,  
 turma_id INT PRIMARY KEY,  
 nota_final FLOAT,  
 frequência INT,  
); 

ALTER TABLE TURMA  ADD FOREIGN KEY(disciplina_id) REFERENCES DISCIPLINA (disciplina_id)
ALTER TABLE DISCIPLINA ADD FOREIGN KEY(professor_id) REFERENCES PROFESSOR (professor_id)
ALTER TABLE matrícula_turma (N:N) ADD FOREIGN KEY(aluno_id) REFERENCES ALUNO  (aluno_id)
ALTER TABLE matrícula_turma (N:N) ADD FOREIGN KEY(turma_id) REFERENCES TURMA  (turma_id)
