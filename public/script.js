function abrirModal(id,nombre){

document.getElementById("modal").style.display="block";

document.getElementById("editNombre").value=nombre;

document.getElementById("formEditar").action="/editar/"+id;

}

function cerrarModal(){

document.getElementById("modal").style.display="none";
 


}
