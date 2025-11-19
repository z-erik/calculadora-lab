
let desicion=1;
let opcionNoValida=false;

//funcion para escojer que operacion realizar
function determinarOperacion(num){
 opcionNoValida=false;
    switch(num){
    case 1:console.log("Usted ha ingresado Suma");
    break;
    case 2:console.log("Usted ha ingresado Resta");
    break;
    case 3:console.log("Usted ha ingresado Multiplicacion");
    break;
    case 4:console.log("Usted ha ingresado Division");
    break;
    default:console.log("Ingrese un valor valido");
    opcionNoValida=true;
    break;

    }
}


function hacerOperacion(num1,num2,desicion){

   switch(desicion){
    case 1:console.log(`El resultado de la suma es ${num1+num2}`);
    break;
    case 2:console.log(`El resultado de la resta es ${num1-num2}`);
    break;
    case 3:console.log(`El resultado de la Multiplicacion es ${num1*num2}`);
    break;
    case 4:
        if(num2==0){
            console.log("No se puede dividir entre cero ingrese otros valor")
        }else{
             console.log(`El resultado de Division es ${num1/num2}`);
        }

    break;
}
}



//mientras sea dieferente a las opciones mostradas no se puede avanzar
do{
desicion=parseInt(prompt("Ingrese el numero de la operacion a realizar \n1.Suma\n2.Resta\n3.Multplicacion\n4.Division"));
determinarOperacion(desicion);
}while(opcionNoValida);

//Mientras que los valores no sean enteros no se puede avanzar
do{
valor1=parseInt(prompt("Ingrese el primer valor"));
valor2=parseInt(prompt("Ingrese el segundo valor"));
}while(Number.isNaN(valor1) || Number.isNaN(valor2) );

hacerOperacion(valor1,valor2,desicion);






