
let desicion=1;
let opcionNoValida=false;
let terminar=false;

//funciones de operaciones
function suma(num1,num2){
    return num1+num2;
}
function resta(num1,num2){
    return num1-num2;
}
function multiplicacion(num1,num2){
    return num1*num2;
}
function division(num1,num2){
    return num1/num2;
}





//funcion para escojer que operacion realizar
//en caso de que no sea ninguna de las siguientes se activa la variable
//  opcion no valida que impide que el programa siga
function determinarOperacion(num){
 opcionNoValida=false;
    switch(num){
    case 1:return "Usted ha ingresado Suma";
    break;
    case 2:return "Usted ha ingresado Resta";
    break;
    case 3: return "Usted ha ingresado Multiplicacion";
    break;
    case 4:return "Usted ha ingresado Division";
    break;
    default:
    opcionNoValida=true;
    return"Ingrese una operacion valida";
    
    break;

    }
}

//funcion que devuelve el resultado determinando la operacion con la variable desicion
//derechos reservados de erik
function hacerOperacion(num1,num2,desicion){

   switch(desicion){
    case 1: 
    return suma(num1,num2);
    break;
    case 2:
    return resta(num1,num2);
    break;
    case 3:
    return multiplicacion(num1,num2);
    break;
    case 4:
        if(num2==0){
            return "No se puede dividir entre cero ingrese otro valor";
        
        }else{
            return division(num1,num2);
        }

    break;
}
}


//mientras sea diferente a las opciones mostradas no se puede avanzar
do{
desicion=parseInt(prompt("♦♦♦CALCULADORA♦♦♦ \n \nIngrese el numero de la operacion a realizar\n \n1. Suma\n2. Resta\n3. Multplicacion\n4. Division "));
determinarOperacion(desicion);
console.log(determinarOperacion(desicion));
}while(opcionNoValida);

//Mientras que los valores no sean float no se puede avanzar
do{
valor1=parseFloat(prompt("Ingrese el primer valor"));
console.log(Number.isNaN(valor1)?"VALOR NO VALIDO":valor1);


valor2=parseFloat(prompt("Ingrese el segundo valor"));
console.log(Number.isNaN(valor2)?"VALOR NO VALIDO":valor2);

}while(Number.isNaN(valor1) || Number.isNaN(valor2) );


//si todo lo demas es correcto se imprime lo siguiente
console.log(determinarOperacion(desicion));
console.log(`El resultado de la operacion con los valores  ${valor1} y ${valor2} es ${hacerOperacion(valor1,valor2,desicion)}`);





