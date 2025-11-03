let diasDaSemana = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
let agora = 2;

function diaDeHj(dia){
    let indice = dia -1;
    if(indice >=0 && indice < diasDaSemana.length){
        console.log("hoje é " + diasDaSemana[indice]);
    }
    else{
        console.log("Dia inválido");
    }
}
diaDeHj(agora);