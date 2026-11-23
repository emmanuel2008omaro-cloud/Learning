// ============================================================
//  EJERCICIOS DE JAVASCRIPT: split, map, filter, reduce y más
// ============================================================
// CÓMO USARLO:
//  1. Ejecuta el archivo:  node ejercicios.js
//     (o pega todo en la consola del navegador con F12)
//  2. Cada ejercicio es una función vacía. Escribe tu código dentro.
//  3. Abajo del todo hay pruebas: ✅ = bien, ❌ = mal (te dice qué
//     obtuviste y qué se esperaba).
//  4. Haz un ejercicio, ejecuta, arregla. Repite.
//  5. Mira soluciones.js solo cuando lleves un rato atascado.
//
// Todas las funciones deben DEVOLVER el resultado con return.
// ============================================================


// ============================================================
// 1. TEXTOS (strings)
// Comandos: split, join, trim, toUpperCase, slice, includes,
//           replaceAll, endsWith, length
// ============================================================

// 1.1 Separa una frase en palabras.
// Ejemplo: "hola mundo bonito" -> ["hola", "mundo", "bonito"]
function separarPalabras(frase) {
  // TU CÓDIGO AQUÍ
  let array = "hola mundo bonito";
  const myArray =array.split(" ");
  return myArray;
}

// 1.2 Une un array de palabras con guiones.
// Ejemplo: ["a", "b", "c"] -> "a-b-c"
function unirConGuiones(palabras) {
  // TU CÓDIGO AQUÍ
  let letras = ["a","b","c"];
   const letrasJuntas= letras.join("-");
  return letrasJuntas;
}

// 1.3 Devuelve cuántos caracteres tiene un texto.
// Ejemplo: "hola" -> 4
function contarLetras(texto) {
  // TU CÓDIGO AQUÍ
  let text = "hola";
  const Nletras = texto.length;
}

// 1.4 Quita los espacios de los lados y pásalo a mayúsculas.
// Ejemplo: "  hola  " -> "HOLA"
function limpiarYMayusculas(texto) {
  // TU CÓDIGO AQUÍ
}

// 1.5 Devuelve las 3 primeras letras.
// Ejemplo: "javascript" -> "jav"
function primerasTresLetras(texto) {
  // TU CÓDIGO AQUÍ
}

// 1.6 Devuelve true si la frase contiene la palabra.
// Ejemplo: ("me gusta programar", "gusta") -> true
function contienePalabra(frase, palabra) {
  // TU CÓDIGO AQUÍ
}

// 1.7 Cambia todos los espacios por guiones bajos.
// Ejemplo: "a b c" -> "a_b_c"
function reemplazarEspacios(frase) {
  // TU CÓDIGO AQUÍ
}

// 1.8 Invierte un texto.
// Ejemplo: "hola" -> "aloh"
// Pista: texto -> array de letras -> dar la vuelta -> texto
function invertirTexto(texto) {
  // TU CÓDIGO AQUÍ
}

// 1.9 Devuelve true si el texto contiene "@" Y termina en ".com".
// Ejemplo: "ana@gmail.com" -> true | "ana@gmail.es" -> false
function esCorreo(texto) {
  // TU CÓDIGO AQUÍ
}


// ============================================================
// 2. ARRAYS BÁSICOS
// Comandos: push, shift, indexOf, slice, splice, concat,
//           spread (...), sort, new Set
// ============================================================

// 2.1 Devuelve el último elemento del array.
// Ejemplo: [4, 8, 15] -> 15
function ultimoElemento(arr) {
  // TU CÓDIGO AQUÍ
}

// 2.2 Añade x al final del array (modificándolo) y devuelve el array.
// Ejemplo: ([1, 2], 3) -> [1, 2, 3]
function agregarAlFinal(arr, x) {
  // TU CÓDIGO AQUÍ
}

// 2.3 Quita el primer elemento (modificando el array) y devuelve el array.
// Ejemplo: [1, 2, 3] -> [2, 3]
function quitarPrimero(arr) {
  // TU CÓDIGO AQUÍ
}

// 2.4 Devuelve la posición de x en el array (o -1 si no está).
// Ejemplo: (["a", "b", "c"], "c") -> 2
function posicionDe(arr, x) {
  // TU CÓDIGO AQUÍ
}

// 2.5 Devuelve un array NUEVO con x al final, SIN modificar el original.
// Ejemplo: ([1, 2], 3) -> [1, 2, 3] y el original sigue siendo [1, 2]
// Pista: spread (...)
function copiaYAgrega(arr, x) {
  // TU CÓDIGO AQUÍ
}

// 2.6 Devuelve solo los dos primeros elementos.
// Ejemplo: [5, 6, 7, 8] -> [5, 6]
function dosPrimeros(arr) {
  // TU CÓDIGO AQUÍ
}

// 2.7 Junta dos arrays en uno.
// Ejemplo: ([1, 2], [3, 4]) -> [1, 2, 3, 4]
function unirArrays(a, b) {
  // TU CÓDIGO AQUÍ
}

// 2.8 Ordena números de menor a mayor.
// Ejemplo: [10, 2, 33, 4] -> [2, 4, 10, 33]
// Cuidado: sort() sin nada ordena como TEXTO. Pruébalo y míralo romperse.
function ordenarNumeros(arr) {
  // TU CÓDIGO AQUÍ
}

// 2.9 Quita los elementos repetidos.
// Ejemplo: [1, 2, 2, 3, 3, 3] -> [1, 2, 3]
function sinDuplicados(arr) {
  // TU CÓDIGO AQUÍ
}

// 2.10 Elimina el elemento en la posición indicada y devuelve el array.
// Ejemplo: (["a", "b", "c"], 1) -> ["a", "c"]
function quitarElemento(arr, indice) {
  // TU CÓDIGO AQUÍ
}


// ============================================================
// 3. MAP: transforma cada elemento y devuelve un array nuevo
// ============================================================

// 3.1 Dobla cada número.
// Ejemplo: [1, 2, 3] -> [2, 4, 6]
function doblar(nums) {
  // TU CÓDIGO AQUÍ
}

// 3.2 Devuelve la longitud de cada palabra.
// Ejemplo: ["hola", "js", "código"] -> [4, 2, 6]
function longitudes(palabras) {
  // TU CÓDIGO AQUÍ
}

// 3.3 Pasa cada palabra a mayúsculas.
// Ejemplo: ["ana", "luis"] -> ["ANA", "LUIS"]
function ponerMayusculas(palabras) {
  // TU CÓDIGO AQUÍ
}

// 3.4 Convierte cada nombre en un objeto { nombre: ... }.
// Ejemplo: ["Ana", "Luis"] -> [{ nombre: "Ana" }, { nombre: "Luis" }]
function aObjetos(nombres) {
  // TU CÓDIGO AQUÍ
}

// 3.5 Resta 5 a cada precio.
// Ejemplo: [10, 20, 30] -> [5, 15, 25]
function restarCinco(precios) {
  // TU CÓDIGO AQUÍ
}

// 3.6 Convierte cada precio en texto con el símbolo €.
// Ejemplo: [5, 10] -> ["5€", "10€"]
function aEtiquetas(precios) {
  // TU CÓDIGO AQUÍ
}


// ============================================================
// 4. FILTER: se queda solo con los que cumplen una condición
// ============================================================

// 4.1 Devuelve solo los números pares.
// Ejemplo: [1, 2, 3, 4, 5, 6] -> [2, 4, 6]
function soloPares(nums) {
  // TU CÓDIGO AQUÍ
}

// 4.2 Devuelve las edades de mayores de edad (18 o más).
// Ejemplo: [12, 18, 25, 16, 40] -> [18, 25, 40]
function mayoresDeEdad(edades) {
  // TU CÓDIGO AQUÍ
}

// 4.3 Devuelve las palabras con MÁS de 4 letras.
// Ejemplo: ["sol", "casa", "programar", "js", "teclado"] -> ["programar", "teclado"]
function palabrasLargas(palabras) {
  // TU CÓDIGO AQUÍ
}

// 4.4 Quita los textos vacíos.
// Ejemplo: ["a", "", "b", ""] -> ["a", "b"]
function sinVacios(textos) {
  // TU CÓDIGO AQUÍ
}

// 4.5 Quita TODAS las apariciones de un valor.
// Ejemplo: ([1, 2, 1, 3], 1) -> [2, 3]
function sinElValor(arr, valor) {
  // TU CÓDIGO AQUÍ
}


// ============================================================
// 5. FIND, FINDINDEX, SOME, EVERY
// ============================================================

// 5.1 Busca la persona con ese nombre. Si no existe, devuelve null.
// Ejemplo: (personas, "Luis") -> { nombre: "Luis", edad: 15 }
// Pista: find devuelve undefined si no encuentra; el operador ?? te ayuda
function buscarPorNombre(personas, nombre) {
  // TU CÓDIGO AQUÍ
}

// 5.2 Devuelve la posición del primer número negativo (o -1).
// Ejemplo: [3, 5, -2, 8, -1] -> 2
function posicionPrimerNegativo(nums) {
  // TU CÓDIGO AQUÍ
}

// 5.3 Devuelve true si ALGUNA nota es menor que 5.
// Ejemplo: [7, 3, 9] -> true | [7, 8] -> false
function hayAlgunSuspenso(notas) {
  // TU CÓDIGO AQUÍ
}

// 5.4 Devuelve true si TODAS las notas son 5 o más.
// Ejemplo: [5, 7, 9] -> true | [5, 4, 9] -> false
function todosAprobados(notas) {
  // TU CÓDIGO AQUÍ
}


// ============================================================
// 6. REDUCE: convierte un array en UN solo valor
// ============================================================

// 6.1 Suma todos los números (con reduce). Array vacío -> 0.
// Ejemplo: [1, 2, 3, 4] -> 10
function sumar(nums) {
  // TU CÓDIGO AQUÍ
}

// 6.2 Devuelve el número más grande (con reduce, no con Math.max).
// Ejemplo: [3, 9, 2] -> 9
function maximo(nums) {
  // TU CÓDIGO AQUÍ
}

// 6.3 Calcula el total del carrito: suma de precio * cantidad.
// Ejemplo: [{ precio: 10, cantidad: 2 }, { precio: 5, cantidad: 3 }] -> 35
function totalCarrito(productos) {
  // TU CÓDIGO AQUÍ
}

// 6.4 Cuenta cuántas veces aparece cada elemento. Devuelve un objeto.
// Ejemplo: ["a", "b", "a", "c", "a"] -> { a: 3, b: 1, c: 1 }
function contarRepetidos(arr) {
  // TU CÓDIGO AQUÍ
}


// ============================================================
// 7. OBJETOS
// Comandos: Object.keys, Object.values, Object.entries,
//           spread {...}, destructuring { a, b }
// ============================================================

// 7.1 Devuelve las claves del objeto.
// Ejemplo: { nombre: "Ana", edad: 20 } -> ["nombre", "edad"]
function claves(obj) {
  // TU CÓDIGO AQUÍ
}

// 7.2 Suma todos los valores (que son números).
// Ejemplo: { a: 1, b: 2, c: 3 } -> 6
function sumaValores(obj) {
  // TU CÓDIGO AQUÍ
}

// 7.3 Fusiona dos objetos en uno nuevo. Si hay una clave repetida, gana b.
// Ejemplo: ({ x: 1 }, { y: 2 }) -> { x: 1, y: 2 }
function fusionar(a, b) {
  // TU CÓDIGO AQUÍ
}

// 7.4 Recibe un objeto y devuelve un saludo. Usa destructuring en el parámetro:
// function saludar({ nombre, edad }) { ... }
// Ejemplo: { nombre: "Ana", edad: 20 } -> "Hola Ana, tienes 20 años"
function saludar(persona) {
  // TU CÓDIGO AQUÍ
}

// 7.5 Convierte el objeto en un array de textos "clave=valor".
// Ejemplo: { a: 1, b: 2 } -> ["a=1", "b=2"]
function paresClaveValor(obj) {
  // TU CÓDIGO AQUÍ
}

// 7.6 Devuelve un objeto NUEVO con la edad cambiada, sin tocar el original.
// Ejemplo: ({ nombre: "Ana", edad: 20 }, 21) -> { nombre: "Ana", edad: 21 }
function cambiarEdad(persona, nuevaEdad) {
  // TU CÓDIGO AQUÍ
}


// ============================================================
// 8. NÚMEROS
// Comandos: parseInt, toFixed, Math.max, Math.random, Math.floor,
//           Number, isNaN
// ============================================================

// 8.1 Convierte un texto con unidades a número entero.
// Ejemplo: "42px" -> 42
function aEntero(texto) {
  // TU CÓDIGO AQUÍ
}

// 8.2 Redondea a 2 decimales y devuelve el resultado como texto.
// Ejemplo: 3.14159 -> "3.14"
function redondear2(n) {
  // TU CÓDIGO AQUÍ
}

// 8.3 Devuelve el número más grande usando Math.max.
// Ejemplo: [4, 19, 7] -> 19
// Pista: Math.max no acepta un array directamente, pero sí "esparcido"
function mayorDeLista(nums) {
  // TU CÓDIGO AQUÍ
}

// 8.4 Devuelve un número entero aleatorio entre min y max (ambos incluidos).
// Ejemplo: (1, 3) -> 1, 2 o 3
function numeroAleatorio(min, max) {
  // TU CÓDIGO AQUÍ
}

// 8.5 Devuelve true si el texto se puede convertir en número.
// Ejemplo: "12.5" -> true | "hola" -> false
function esNumeroValido(texto) {
  // TU CÓDIGO AQUÍ
}


// ============================================================
// 9. RETOS COMBINADOS (aquí se mezcla todo, como en el trabajo real)
// ============================================================

// 9.1 Devuelve las iniciales en mayúsculas.
// Ejemplo: "Emmanuel García López" -> "EGL"
// Pista: split -> map -> join
function iniciales(nombreCompleto) {
  // TU CÓDIGO AQUÍ
}

// 9.2 Devuelve true si se lee igual al revés, ignorando mayúsculas y espacios.
// Ejemplo: "Anita lava la tina" -> true | "hola" -> false
function esPalindromo(texto) {
  // TU CÓDIGO AQUÍ
}

// 9.3 Cuenta las vocales (a, e, i, o, u) de un texto.
// Ejemplo: "Murcielago" -> 5
function contarVocales(texto) {
  // TU CÓDIGO AQUÍ
}

// 9.4 Devuelve los NOMBRES de las personas mayores de edad (18 o más).
// Ejemplo: (personas) -> ["Ana", "Marta"]
// Pista: filter -> map
function nombresDeAdultos(personas) {
  // TU CÓDIGO AQUÍ
}

// 9.5 Devuelve la nota media de los alumnos.
// Ejemplo: [{ nombre: "Ana", nota: 8 }, { nombre: "Luis", nota: 6 }] -> 7
function mediaDeNotas(alumnos) {
  // TU CÓDIGO AQUÍ
}

// 9.6 Devuelve la palabra más larga de una frase.
// Ejemplo: "me gusta programar hoy" -> "programar"
function palabraMasLarga(frase) {
  // TU CÓDIGO AQUÍ
}

// 9.7 Pon la primera letra de cada palabra en mayúscula.
// Ejemplo: "hola mundo bonito" -> "Hola Mundo Bonito"
function capitalizar(frase) {
  // TU CÓDIGO AQUÍ
}

// 9.8 Ordena las personas por edad (de menor a mayor) SIN modificar el array original.
// Ejemplo: (personas) -> Luis (15), Ana (20), Marta (30)
// Cuidado: sort modifica el array. Haz una copia antes.
function ordenarPorEdad(personas) {
  // TU CÓDIGO AQUÍ
}

// 9.9 Cuenta cuántas veces aparece cada palabra de una frase.
// Ejemplo: "hola mundo hola" -> { hola: 2, mundo: 1 }
function contarPalabras(frase) {
  // TU CÓDIGO AQUÍ
}

// 9.10 RETO FINAL. Dado un array de productos { nombre, precio, stock }:
//  - quédate solo con los que tengan stock mayor que 0
//  - ordénalos por precio de menor a mayor
//  - devuelve un array de textos con el formato "Nombre - precio€"
// Ejemplo: [{ nombre: "Teclado", precio: 30, stock: 2 },
//           { nombre: "Ratón", precio: 15, stock: 5 },
//           { nombre: "Monitor", precio: 150, stock: 0 }]
//   -> ["Ratón - 15€", "Teclado - 30€"]
function resumenTienda(productos) {
  // TU CÓDIGO AQUÍ
}


// ===== PRUEBAS (no toques nada de aquí para abajo) =====

let aprobados = 0;
let total = 0;

function probar(nombre, funcion, esperado) {
  total++;
  let obtenido;
  try {
    obtenido = funcion();
  } catch (error) {
    console.log(`❌ ${nombre}`);
    console.log(`     tu código lanzó un error: ${error.message}`);
    return;
  }
  const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
  if (ok) {
    aprobados++;
    console.log(`✅ ${nombre}`);
  } else {
    console.log(`❌ ${nombre}`);
    console.log(`     obtuviste: ${JSON.stringify(obtenido)}`);
    console.log(`     esperado:  ${JSON.stringify(esperado)}`);
  }
}

const personas = [
  { nombre: "Ana", edad: 20 },
  { nombre: "Luis", edad: 15 },
  { nombre: "Marta", edad: 30 },
];

console.log("\n--- 1. TEXTOS ---");
probar("1.1 separarPalabras", () => separarPalabras("hola mundo bonito"), ["hola", "mundo", "bonito"]);
probar("1.2 unirConGuiones", () => unirConGuiones(["a", "b", "c"]), "a-b-c");
probar("1.3 contarLetras", () => contarLetras("hola"), 4);
probar("1.4 limpiarYMayusculas", () => limpiarYMayusculas("  hola  "), "HOLA");
probar("1.5 primerasTresLetras", () => primerasTresLetras("javascript"), "jav");
probar("1.6 contienePalabra (sí)", () => contienePalabra("me gusta programar", "gusta"), true);
probar("1.6 contienePalabra (no)", () => contienePalabra("me gusta programar", "java"), false);
probar("1.7 reemplazarEspacios", () => reemplazarEspacios("a b c"), "a_b_c");
probar("1.8 invertirTexto", () => invertirTexto("hola"), "aloh");
probar("1.9 esCorreo (sí)", () => esCorreo("ana@gmail.com"), true);
probar("1.9 esCorreo (sin @)", () => esCorreo("ana.gmail.com"), false);
probar("1.9 esCorreo (no .com)", () => esCorreo("ana@gmail.es"), false);

console.log("\n--- 2. ARRAYS BÁSICOS ---");
probar("2.1 ultimoElemento", () => ultimoElemento([4, 8, 15]), 15);
probar("2.2 agregarAlFinal", () => agregarAlFinal([1, 2], 3), [1, 2, 3]);
probar("2.3 quitarPrimero", () => quitarPrimero([1, 2, 3]), [2, 3]);
probar("2.4 posicionDe (está)", () => posicionDe(["a", "b", "c"], "c"), 2);
probar("2.4 posicionDe (no está)", () => posicionDe(["a", "b", "c"], "z"), -1);
probar("2.5 copiaYAgrega (sin tocar el original)", () => {
  const original = [1, 2];
  const nueva = copiaYAgrega(original, 3);
  return [nueva, original];
}, [[1, 2, 3], [1, 2]]);
probar("2.6 dosPrimeros", () => dosPrimeros([5, 6, 7, 8]), [5, 6]);
probar("2.7 unirArrays", () => unirArrays([1, 2], [3, 4]), [1, 2, 3, 4]);
probar("2.8 ordenarNumeros", () => ordenarNumeros([10, 2, 33, 4]), [2, 4, 10, 33]);
probar("2.9 sinDuplicados", () => sinDuplicados([1, 2, 2, 3, 3, 3]), [1, 2, 3]);
probar("2.10 quitarElemento", () => quitarElemento(["a", "b", "c"], 1), ["a", "c"]);

console.log("\n--- 3. MAP ---");
probar("3.1 doblar", () => doblar([1, 2, 3]), [2, 4, 6]);
probar("3.2 longitudes", () => longitudes(["hola", "js", "código"]), [4, 2, 6]);
probar("3.3 ponerMayusculas", () => ponerMayusculas(["ana", "luis"]), ["ANA", "LUIS"]);
probar("3.4 aObjetos", () => aObjetos(["Ana", "Luis"]), [{ nombre: "Ana" }, { nombre: "Luis" }]);
probar("3.5 restarCinco", () => restarCinco([10, 20, 30]), [5, 15, 25]);
probar("3.6 aEtiquetas", () => aEtiquetas([5, 10]), ["5€", "10€"]);

console.log("\n--- 4. FILTER ---");
probar("4.1 soloPares", () => soloPares([1, 2, 3, 4, 5, 6]), [2, 4, 6]);
probar("4.2 mayoresDeEdad", () => mayoresDeEdad([12, 18, 25, 16, 40]), [18, 25, 40]);
probar("4.3 palabrasLargas", () => palabrasLargas(["sol", "casa", "programar", "js", "teclado"]), ["programar", "teclado"]);
probar("4.4 sinVacios", () => sinVacios(["a", "", "b", ""]), ["a", "b"]);
probar("4.5 sinElValor", () => sinElValor([1, 2, 1, 3], 1), [2, 3]);

console.log("\n--- 5. FIND, FINDINDEX, SOME, EVERY ---");
probar("5.1 buscarPorNombre (existe)", () => buscarPorNombre(personas, "Luis"), { nombre: "Luis", edad: 15 });
probar("5.1 buscarPorNombre (no existe)", () => buscarPorNombre(personas, "Pepe"), null);
probar("5.2 posicionPrimerNegativo", () => posicionPrimerNegativo([3, 5, -2, 8, -1]), 2);
probar("5.3 hayAlgunSuspenso (sí)", () => hayAlgunSuspenso([7, 3, 9]), true);
probar("5.3 hayAlgunSuspenso (no)", () => hayAlgunSuspenso([7, 8]), false);
probar("5.4 todosAprobados (sí)", () => todosAprobados([5, 7, 9]), true);
probar("5.4 todosAprobados (no)", () => todosAprobados([5, 4, 9]), false);

console.log("\n--- 6. REDUCE ---");
probar("6.1 sumar", () => sumar([1, 2, 3, 4]), 10);
probar("6.1 sumar (vacío)", () => sumar([]), 0);
probar("6.2 maximo", () => maximo([3, 9, 2]), 9);
probar("6.3 totalCarrito", () => totalCarrito([{ precio: 10, cantidad: 2 }, { precio: 5, cantidad: 3 }]), 35);
probar("6.4 contarRepetidos", () => contarRepetidos(["a", "b", "a", "c", "a"]), { a: 3, b: 1, c: 1 });

console.log("\n--- 7. OBJETOS ---");
probar("7.1 claves", () => claves({ nombre: "Ana", edad: 20 }), ["nombre", "edad"]);
probar("7.2 sumaValores", () => sumaValores({ a: 1, b: 2, c: 3 }), 6);
probar("7.3 fusionar", () => fusionar({ x: 1 }, { y: 2 }), { x: 1, y: 2 });
probar("7.3 fusionar (clave repetida)", () => fusionar({ x: 1 }, { x: 9 }), { x: 9 });
probar("7.4 saludar", () => saludar({ nombre: "Ana", edad: 20 }), "Hola Ana, tienes 20 años");
probar("7.5 paresClaveValor", () => paresClaveValor({ a: 1, b: 2 }), ["a=1", "b=2"]);
probar("7.6 cambiarEdad (sin tocar el original)", () => {
  const original = { nombre: "Ana", edad: 20 };
  const nuevo = cambiarEdad(original, 21);
  return [nuevo, original];
}, [{ nombre: "Ana", edad: 21 }, { nombre: "Ana", edad: 20 }]);

console.log("\n--- 8. NÚMEROS ---");
probar("8.1 aEntero", () => aEntero("42px"), 42);
probar("8.2 redondear2", () => redondear2(3.14159), "3.14");
probar("8.3 mayorDeLista", () => mayorDeLista([4, 19, 7]), 19);
probar("8.4 numeroAleatorio (entre 1 y 3, enteros)", () => {
  const muestras = Array.from({ length: 300 }, () => numeroAleatorio(1, 3));
  return (
    muestras.every((n) => Number.isInteger(n) && n >= 1 && n <= 3) &&
    muestras.includes(1) &&
    muestras.includes(3)
  );
}, true);
probar("8.5 esNumeroValido (12.5)", () => esNumeroValido("12.5"), true);
probar("8.5 esNumeroValido (hola)", () => esNumeroValido("hola"), false);

console.log("\n--- 9. RETOS COMBINADOS ---");
probar("9.1 iniciales", () => iniciales("Emmanuel García López"), "EGL");
probar("9.2 esPalindromo (sí)", () => esPalindromo("Anita lava la tina"), true);
probar("9.2 esPalindromo (no)", () => esPalindromo("hola"), false);
probar("9.3 contarVocales", () => contarVocales("Murcielago"), 5);
probar("9.4 nombresDeAdultos", () => nombresDeAdultos(personas), ["Ana", "Marta"]);
probar("9.5 mediaDeNotas", () => mediaDeNotas([{ nombre: "Ana", nota: 8 }, { nombre: "Luis", nota: 6 }]), 7);
probar("9.6 palabraMasLarga", () => palabraMasLarga("me gusta programar hoy"), "programar");
probar("9.7 capitalizar", () => capitalizar("hola mundo bonito"), "Hola Mundo Bonito");
probar("9.8 ordenarPorEdad (sin tocar el original)", () => {
  const resultado = ordenarPorEdad(personas);
  return [resultado.map((p) => p.nombre), personas[0].nombre];
}, [["Luis", "Ana", "Marta"], "Ana"]);
probar("9.9 contarPalabras", () => contarPalabras("hola mundo hola"), { hola: 2, mundo: 1 });
probar("9.10 resumenTienda", () => resumenTienda([
  { nombre: "Teclado", precio: 30, stock: 2 },
  { nombre: "Ratón", precio: 15, stock: 5 },
  { nombre: "Monitor", precio: 150, stock: 0 },
]), ["Ratón - 15€", "Teclado - 30€"]);

console.log(`\nResultado: ${aprobados}/${total} correctos`);
if (aprobados === total) {
  console.log("🎉 ¡Todo correcto!");
}
