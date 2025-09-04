// * Script para la gestión interactiva de una lista de planetas en una aplicación web.
//  *
//  * Objetivo:
//  * Permitir al usuario visualizar, agregar y eliminar planetas de una lista, mostrando información relevante de cada uno,
//  * así como alternar la visibilidad de la lista y mantener un contador actualizado de planetas.
//  *
//  * Paso a paso del proceso:
//  * 1. Inicializar la lista con algunos planetas predefinidos y mostrarlos en pantalla.
//  * 2. Permitir al usuario agregar nuevos planetas mediante un formulario, validando que ambos campos estén completos.
//  * 3. Cada planeta agregado se muestra con su nombre, información y un botón para eliminarlo.
//  * 4. Al eliminar un planeta, se actualiza la lista y el contador de planetas.
//  * 5. Proveer un botón para mostrar u ocultar la lista de planetas.
//  * 6. Mantener actualizado el contador de planetas en todo momento.


// seleciones iniciales 

const form = document.getElementById("form");
const nombre = document.getElementById("nombre");
const dato = document.getElementById("dato");
const lista = document.getElementById("planetas");
const contador = document.getElementById("contador");
const toggle = document.getElementById("toggle");

let total =0; //inicializamos en 0 contador de planetas
const planetasIniciales = [
  {
    nombre: "Mercurio",
    informacion: "El planeta Mercurio es el primer planeta del Sistema Solar.",
  },
  {
    nombre: "Venus",
    informacion: "Venus es el segundo planeta del Sistema Solar.",
  },
  {
    nombre: "Tierra",
    informacion: "La Tierra es el tercer planeta del Sistema Solar.",
  },
  {
    nombre: "Marte",
    informacion: "Marte es el cuarto planeta del Sistema Solar.",
  },
];

planetasIniciales.forEach( p => agregarPlaneta(p.nombre , p.informacion));
actualizarContador();

// manejo formulario

form.addEventListener("submit", (e) =>{
  e.preventDefault();// no se envie por defecto el formulario

  
  if(nombre.value.trim() === "" ||  dato.value.trim() ==="" ){
     Swal.fire({
       icon: 'error',
       title: 'Campos incompletos',
       text: 'Por favor, completa ambos campos antes de agregar un planeta.'
     });
     return;
  }
  

   
  
  agregarPlaneta(nombre.value, dato.value);
  nombre.value = "";
  dato.value = "";

    Swal.fire({
    icon: 'success',
    title: '¡Planeta agregado!',
    text: 'El planeta se ha agregado correctamente a la lista.'
  });

});

// funcion agregar planetas 

function agregarPlaneta(nom ,info) {

  // agregar item 
  const li =document.createElement("li");
  //agregar texto
  const span =document.createElement("span");
  span.textContent= `${nom} 🌍  - ${info}`;

  // boton eliminar planeta
  const btnDel= document.createElement ("button");
  btnDel.textContent = " 🗑 "
btnDel.addEventListener("click", () => {
  Swal.fire({
    title: '¿Estás seguro?',
    text: "¡El planeta se eliminara por completo!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Sí, borrar',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      lista.removeChild(li);
      total--;
      actualizarContador();
      Swal.fire(
        '¡Borrado!',
        'El planeta ha sido eliminado.',
        'success'
      )
    }
  })
})
  //
  li.appendChild(span);
  li.appendChild(btnDel);
   lista.appendChild(li);
  total++;
  actualizarContador();
}


//mostrat /ocultar lista
toggle.addEventListener("click", ()=>{
  lista.style.display =lista.style.display === "none"? "block" : "none";
})

// actualizar contador 

function actualizarContador() {
  contador.textContent = `${total} ${total ===1 ? "planeta" : "planetas"}`
}