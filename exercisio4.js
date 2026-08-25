class Aluno{
        constructor(nome, idade, matricula){
            this.nome = nome;
            this.idade = idade;
            this.matricula = matricula;
        } 
        
    apresentar(){
        console.log(`Nome: ${this.nome}, Idade:  ${this.idade}, Matricula: ${this.matricula}`);
    }}



var aluno1 = new Aluno("Bruno" , 16 , "2423")
var aluno2 = new Aluno("Henrique" , 16 , "3523")
var aluno3 = new Aluno("Souza" , 16 , "1124")

aluno1.apresentar();
aluno2.apresentar();
aluno3.apresentar();

