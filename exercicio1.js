class Pessoa{
        constructor(nome, idade, profissao){
            this.nome = nome;
            this.idade = idade;
            this.profissao = profissao;
        } 
        
    apresentar(){
        console.log(`Ola, eu me chamo ${this.nome},  tenho ${this.idade} anos, e trabalho como ${this.profissao}`);
    }}



var pessoa1 = new Pessoa("Travierson" , 45 , "Pedreiro")
var pessoa2 = new Pessoa("Cleber" , 39 , "Aux. de Producao")
var pessoa3 = new Pessoa("Augusto" , 47 , "Engenheiro")

pessoa1.apresentar();
pessoa2.apresentar();
pessoa3.apresentar();
