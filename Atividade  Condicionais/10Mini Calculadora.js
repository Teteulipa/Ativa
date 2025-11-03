let num1 =12
let num2 =22
let operador = "+"
let resultado;

if(operador === "+"){
   resultado = num1 + num2;
}else if(operador === "-"){
    resultado = num1 - num2;
}else if(operador === "*"){
    resultado = num1 * num2;
}else if(operador === "/"){
 if(num2 ===0){
    console.log("Erro: divisão por zero não é permitida!");
 }else{
    resultado = num1 / num2
 }

}else{
    console.log("Operador inválido! Use apenas +, -, * ou /");
}
if(resultado !== undefined){
    console.log("resultado: " + resultado);
}



