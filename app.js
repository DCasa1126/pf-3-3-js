// aqui va tu codigo
function sumar(a, b){
    return a + b;
}
function resta(a,b){
    let res;
    res = a - b;
    return res;
}
const mult = (a, b) => {
    let res = a * b;
    return res;
}
const div = (a, b) => a / b;

let option = prompt("¿Qué operación deseas realizar? (+, -, *, /)");
if(option === "+"){
    let n1 = Number(prompt("Ingresa el primer número: "));
    let n2 = Number(prompt("Ingresa el segundo número: "));
    console.log("El resultado es :" + sumar(n1, n2));
}else if(option === "-"){
    let n1 = Number(prompt("Ingresa el primer número: "));
    let n2 = Number(prompt("Ingresa el segundo número: "));
    console.log("El resultado es :" + resta(n1, n2));
}else if(option === "*"){
    let n1 = Number(prompt("Ingresa el primer número: "));
    let n2 = Number(prompt("Ingresa el segundo número: "));
    console.log("El resultado es :" + mult(n1, n2));
}else if(option === "/"){
    let n1 = Number(prompt("Ingresa el primer número: "));
    let n2 = Number(prompt("Ingresa el segundo número: "));
    if(n2 != 0){
    console.log("El resultado es :" + div(n1, n2));
    }else{
        console.log("no se puede dividir entre 0");
    }
}else{
    console.log("No se detecto ninguna operacion.");
}
