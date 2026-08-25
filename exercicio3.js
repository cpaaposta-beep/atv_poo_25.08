class ContaBancaria{
        constructor(titular, saldo, agencia){
            this.titular = titular;
            this.saldo = saldo;
            this.agencia = agencia;
        } 
        
    ConsultarSaldo(){
         console.log(`Ola ${this.titular}, o seu saldo atual e de R$ ${this.saldo}`);
    }}

var conta1 = new ContaBancaria("Gabriel" , 24.235 , "1841.")
var conta2 = new ContaBancaria("Thiago" , 23.342 , "8271.")
var conta3 = new ContaBancaria("Lucas" , 19.423 , "2431.")

conta1.ConsultarSaldo();
conta2.ConsultarSaldo();
conta3.ConsultarSaldo();
