// Ejercicio 1: Repetir palabra

const palabra = document.querySelector('#palabra');
const vecesRepetir = document.querySelector('#veces');
const forms = document.querySelectorAll('form');
const repeticiones = document.querySelector('#repeticiones');

const repetirPalabras = (palabra, cantidad) => {
  palabra.trim(); // quitar espacios en blanco
  palabra += ' '; // añadir un espacio al final de la palabra para que no queden pegadas
  return palabra.repeat(cantidad);
};

console.log(forms[0]);
forms[0].addEventListener('submit', (event) => {
  event.preventDefault();
  result = repetirPalabras(palabra.value, vecesRepetir.value);

  repeticiones.textContent = result;

  forms[0].reset();
});

// Ejercicio 2: Cambiar fonro

const color = document.getElementById('color');
const parrafo = document.getElementById('cambiarFondo');

forms[1].addEventListener('submit', (event) => {
  event.preventDefault();

  parrafo.style.backgroundColor = color.value;

  forms[1].reset();
});

// Ejercicio 3: Invertir Palabra
const palabraInvertir = document.getElementById('palabraInvertir');
const invertido = document.getElementById('invertido');

const invertirPalabra = (palabra) => {
  let resultado = '';

  for (let i = 0; i < palabra.length; i++) {
    resultado = palabra[i] + resultado;
  }

  return resultado;
};

forms[2].addEventListener('submit', (event) => {
  event.preventDefault();

  const result = invertirPalabra(palabraInvertir.value);
  invertido.textContent = result;
  // alternativa para no volver a seleccionar el formulario
  event.target.reset();
});
