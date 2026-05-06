// 1. variable nombre
let nombre = "Yesenia Yamilet Huanca Coila";
console.log("Nombre:", nombre);

// 2. dos variables a y b
let a = 5;
let b = 3;
console.log("Suma:", a + b);

// 3. variable edad 
let edad = 20;
console.log("Mi edad es:", edad);

// 4. número a cadena usando .toString()
let numero = 123;
let numeroCadena = numero.toString();
console.log("Número como cadena:", numeroCadena);

// 5. constante PI 
const PI = 3.1416;
console.log("Valor de PI:", PI);

// 6. área de un rectángulo
let base = 10;
let altura = 5;
let area = base * altura;
console.log("Área del rectángulo:", area);

// 7. residuo de una división usando %
let residuo = 10 % 3;
console.log("Residuo:", residuo);

// 8. variable con ++
let contador = 1;
contador++;
console.log("Contador incrementado:", contador);

// 9. números usando operadores
let num1 = 8;
let num2 = 5;
console.log("¿num1 > num2?", num1 > num2);
console.log("¿num1 < num2?", num1 < num2);
console.log("¿num1 == num2?", num1 == num2);

// 10.  número es mayor que 10
let numeroEvaluar = 12;
if (numeroEvaluar > 10) {
    console.log("El número es mayor que 10");
} else {
    console.log("El número no es mayor que 10");
}

// 11. número es par o impar
let numPar = 7;
if (numPar % 2 === 0) {
    console.log("Es par");
} else {
    console.log("Es impar");
}

// 12. persona es mayor de edad
let edadPersona = 18;
if (edadPersona >= 18) {
    console.log("Es mayor de edad");
} else {
    console.log("Es menor de edad");
}

// 13. números usando if...else
let x = 10;
let y = 20;
if (x > y) {
    console.log("x es mayor que y");
} else {
    console.log("y es mayor o igual que x");
}

// 14. Clasificar nota
let nota = 15;
if (nota >= 11) {
    console.log("Aprobado");
} else {
    console.log("Desaprobado");
}

// 15.día de la semana
let dia = 3;
switch (dia) {
    case 1:
        console.log("Lunes");
        break;
    case 2:
        console.log("Martes");
        break;
    case 3:
        console.log("Miércoles");
        break;
    case 4:
        console.log("Jueves");
        break;
    case 5:
        console.log("Viernes");
        break;
    case 6:
        console.log("Sábado");
        break;
    case 7:
        console.log("Domingo");
        break;
    default:
        console.log("Día inválido");
}

// 16. números del 1 al 10 
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 17. Sumar números del 1 al 100
let sumaTotal = 0;
for (let i = 1; i <= 100; i++) {
    sumaTotal += i;
}
console.log("Suma del 1 al 100:", sumaTotal);

// 18.tabla de multiplicar de un número
let numeroTabla = 7;
for (let i = 1; i <= 10; i++) {
    console.log(numeroTabla + " x " + i + " = " + (numeroTabla * i));
}

// 19. Contar del 10 al 1
let i = 10;
while (i >= 1) {
    console.log(i);
    i--;
}

// 20. arreglo e imprimir 
let frutas = ["Manzana", "Plátano", "Uva", "Naranja"];
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}