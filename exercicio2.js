class Produto{
        constructor(nome, preco, descricao){
            this.nome = nome;
            this.preco = preco;
            this.descricao = descricao;
        } 
        
    apresentar(){
        console.log(`O ${this.nome},  esta saindo no valor de R$ ${this.preco}, ${this.descricao}`);
    }}



var produto1 = new Produto("Sapato masculino" , 250 , "Sapato masculino casual, para ocasioes especiais.")
var produto2 = new Produto("Perfume importado" , 700 , "Perfume importado, para chamar a atencao por onde passar.")
var produto3 = new Produto("Relogio" , 450 , "Relogio para deixar o seu traje sofisticado.")

produto1.apresentar();
produto2.apresentar();
produto3.apresentar();
