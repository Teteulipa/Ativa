let nome = "Maria";
let senha = "Vaida123";

function validarAcesso(nome, senha){
    if(nome === "Maria" && senha === "Vaida123"){
        console.log("Acesso permitido");
    }
    else{
        console.log("Acesso negado");
    }
}
validarAcesso(nome, senha);