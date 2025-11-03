let medidaA = 30;
let medidaB = 40;
let medidaC = 10;

if(medidaA + medidaB > medidaC && medidaA + medidaC > medidaB && medidaB + medidaC > medidaA){
    if(medidaA === medidaB && medidaB === medidaC){
        console.log("Triângulo equilátero");
    }else if (medidaA === medidaB || medidaA === medidaC || medidaB === medidaC){
        console.log("Triângulo isósceles");
    }else{
        console.log("Triângulo escaleno");
    }
}else{
    console.log("Essas medidas não formam um triângulo");
}
