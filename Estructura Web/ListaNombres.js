// Define el objeto grupo con una lista de nombres
let grupo = {
  nombres: [
    "Juan",
    "Joaquín ",
    "Pedro",
    "Ana",
    "Luis",
    "Sofía",
    "Carlos",
    "Elena",
    "Radames",
    "Valeria"
  ]
};

// Funcion para la imprimir los nombres
function imprimirNombres(grupo) {
  grupo.nombres.forEach(nombre => {
    console.log(nombre);
  });
}

// Llamas a la función imprimirNombres
imprimirNombres(grupo);