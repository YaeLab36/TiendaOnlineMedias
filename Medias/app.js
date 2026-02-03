// let elH1 = document.getElementById("h1");
// console.log(elH1.innerHTML);
// console.log(elH1.innerText);

// let lis = document.getElementsByClassName("list");
// console.log(lis);
// console.log(lis[1]);

// let ul = document.getElementsByTagName("ul");

// console.log(ul);

// Modificar nodos

// let elDiv = document.getElementById("div");
// console.log(elDiv.innerHTML);
// console.log(elDiv.innerText);

// elDiv.innerHTML = "<h2>Chau gente!</h2>";

// className

// console.log(elDiv.className);
// console.log(elDiv.classList);

// let modificar = prompt("Elija una opción, 1)Border o 2)Raro");

// if (modificar == "1") {
//   elDiv.className = "border";
// } else if (modificar == "2") {
//   elDiv.className = "raro";
// }

//Ejemplo en vivo

// const frutas = ["Ananá", "Banana", "Durazno", "Kiwi", "Manzana", "Papaya", "Pera"];

// const cargarDOM = () => {
//   let h1 = document.getElementById("titulo");
//   let ul = document.getElementById("listado");

//   h1.innerText = "www.mandafruta.com";

//   frutas.forEach((fruta) => {
//     let li = document.createElement("li");
//     li.innerText = `Fruta: ${fruta}`;
//     ul.appendChild(li);
//   });
// };

// cargarDOM();

// Ejemplo en vivo usando plantillas literales

// const frutas = [
//   { id: 1, nombre: "Ananá", precio: 500 },
//   { id: 2, nombre: "Banana", precio: 400 },
//   { id: 3, nombre: "Durazno", precio: 300 },
//   { id: 4, nombre: "Kiwi", precio: 600 },
//   { id: 5, nombre: "Manzana", precio: 700 },
//   { id: 6, nombre: "Manzana 2", precio: 7000 }
// ];

// const cargarDOM = () => {
//   let contenedor = document.getElementById("contenedor");

//   frutas.forEach((fruta) => {
//     let div = document.createElement("div");
//     div.className = "border";
//     div.innerHTML = `
//         <h3>Id: ${fruta.id}</h3>
//         <h2>Nombre: ${fruta.nombre}</h2>
//         <span>Precio: $${fruta.precio}</span>
//     `;
//     contenedor.appendChild(div);
//   });
// };

// cargarDOM();

// querySelector y querySelectorAll

// let h1 = document.querySelector("#h1");
// console.log(h1);

// let li = document.querySelectorAll("li");
// console.log(li);

// Eventos

let div = document.querySelector("#evento");

// div.addEventListener("mousedown", () => {
//   console.log("mousedown");
// });

// div.addEventListener("mouseup", () => {
//   console.log("mouseup");
// });

// div.addEventListener("mouseover", () => {
//   console.log("mouseover");
// });

// div.addEventListener("mouseout", () => {
//   console.log("mouseout");
// });

// div.addEventListener("mousemove", () => {
//   console.log("mousemove");
// });

// div.addEventListener("click", () => {
//   console.log("click");
// });

// let imp = document.querySelector("#inpText");

// imp.addEventListener("keydown", () => {
//   console.log("keydown");
// });

// imp.addEventListener("keyup", (e) => {
//   if (e.key == "Enter") {
//     console.log("fue enter");
//   } else {
//     console.log("fue otra cosa");
//   }
// });

// imp.addEventListener("change", () => {
//   console.log("cambio");
// });

// imp.addEventListener("input", () => {
//   console.log("input");
// });

// let miFormulario = document.getElementById("formulario");
// miFormulario.addEventListener("submit", (e) => {
//   e.preventDefault();
//   console.log(e.target.children[0].value);

//   console.log("Formulario Enviado");
// });

const frutas = [
  { id: 1, nombre: "Soquetes", precio: 500 },
  { id: 2, nombre: "3 cuartos", precio: 400 },
  { id: 3, nombre: "Media Caña", precio: 300 },
  { id: 4, nombre: "Invisibles", precio: 600 },
  { id: 5, nombre: "Leggins", precio: 700 },
  { id: 6, nombre: "Pack", precio: 7000 }
];

let carrito = [];

const cargarDOM = () => {
  let contenedor = document.getElementById("contenedor");

  frutas.forEach((fruta) => {
    let div = document.createElement("div");
    div.className = "border";
    div.innerHTML = `
        <h3>Id: ${fruta.id}</h3>
        <h2>Nombre: ${fruta.nombre}</h2>
        <span>Precio: $${fruta.precio}</span>
        <button class='btnAgregar' data-id=${fruta.id}>Agregar al carrito</button>
    `;
    contenedor.appendChild(div);
  });

  let btnsAgregar = document.querySelectorAll(".btnAgregar");

  btnsAgregar.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      let frutaEncontrada = frutas.find((fruta) => fruta.id == e.target.dataset.id);

      carrito.push(frutaEncontrada);
      console.log(carrito);
    });
  });
};

cargarDOM();
