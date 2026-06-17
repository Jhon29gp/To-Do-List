let input = document.querySelector("#escribirTarea");
let boton = document.querySelector("#agregarTarea");
let lista = document.querySelector("#listaTareas");
let verLista = document.querySelector("#verTareas");
let tareas = [];

boton.addEventListener("click", agregarTarea);

function agregarTarea() {

  let texto = input.value;

  if (texto === "") {
    alert("Escribe una tarea !!");
    return;
  }

  tareas.push(texto);

  let li = document.createElement("li");
  li.textContent = texto;

  let btn = document.createElement("button");
  btn.textContent = "Eliminar";

  li.appendChild(btn);
  lista.appendChild(li);
  
  input.value = "";

  li.addEventListener("click", tacharTarea);
  btn.addEventListener("click", eliminarTarea);
};

function tacharTarea() {

  if (this.style.textDecoration == "") {
      this.style.textDecoration = "line-through";
    } else {
      this.style.textDecoration = "";
    }
};

function eliminarTarea() {

  //let texto = this.parentElement.firstChild.textContent;

  //let indice = tareas.indexOf(texto);

  let li = this.parentElement;
  let indice = Array.from(lista.children).indexOf(li);

  if (indice !== -1) {
    tareas.splice(indice,1);
  }

  this.parentElement.remove();
  
};

verLista.addEventListener("click", function(){

  tareas.forEach(function(tarea){

    console.log(tarea);
  });
});



