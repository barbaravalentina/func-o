
const promp = require ("prompt-sync")(); 
function exibirDadosPessoa(nome, idade){

    const idadeAtual = verificarMaior(idade);
    console.log(`${nome} tem ${idade} anos e ${idadeAtual}.`)

}
function verificarMaior(idade){
   return "voce é maior de idade"   

}else{
       
   return "voce é mmenos de idade"

}

exibirDadosPessoa("tomas",30);



  


