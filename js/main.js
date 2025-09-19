

const inputFoto = document.getElementById('foto');
const inputNombre = document.getElementById('nombre');
const inputMarca = document.getElementById('marca');
const inputModelo = document.getElementById('modelo');
const inputKilometraje = document.getElementById('kilometraje');
const inputPrecio = document.getElementById('precio');
const cards = document.getElementById('cont-cardss');
const addBtn = document.getElementById('agregar')


// creamos la funcion que nos permite crear una nueva tarea a partir del formulario
// toda etiqueta que vamos a crear es partir de la maqueta html preexistente

// esta funcion solo crea la estructura del html y la deja en un limbo, aun no la inserta en la pagina


function createVehicle(foto,nombre,marca,modelo,kilometraje,precio){

    // cramos el nodo o elemento padre

    // contenedor padre de los item
    const divPadre = document.createElement('div');
        divPadre.classList.add('col-md-6' , 'item-vehiculo');

    const altura = document.createElement('div');
        altura.classList.add('card' , 'h-100');

    const imagen = document.createElement('img');
        imagen.classList.add('card-img-top' , 'w-100');
        imagen.setAttribute('src' , foto)

    const cardBody = document.createElement('div');
        cardBody.classList.add('card-body');

    const nombreCarro = document.createElement('h3');
        nombreCarro.classList.add('card-title');
        nombreCarro.textContent=nombre

    const marcaCarro = document.createElement('h4');
        marcaCarro.classList.add('card-subtitle' , 'text-muted');
        marcaCarro.textContent=marca

    const modeloCarro = document.createElement('h4');
        modeloCarro.classList.add('card-text');
        modeloCarro.textContent='modelo: ' + modelo

    const kilometrajeCarro = document.createElement('h4');
        kilometrajeCarro.classList.add('card-text')   
        kilometrajeCarro.textContent='km: ' + kilometraje

    const precioCarro = document.createElement('h2');
        precioCarro.classList.add('text-success');
        precioCarro.textContent='$: ' + precio

    const divBotones = document.createElement('div');
        divBotones.classList.add('d-flex' , 'justify-content-between' , 'mt-3');


    const botonAgregar = document.createElement('button');
        botonAgregar.classList.add('btn', 'btn-success');
        botonAgregar.textContent = 'Comprar';

    const botonEliminar = document.createElement('button');
        botonEliminar.classList.add('btn' , 'btn-danger');
        botonEliminar.textContent='eliminar';


// ensamblamos dentro del nodo padre sus nodos hijos, es decir la estructura de la card

divPadre.appendChild(altura)
altura.appendChild(imagen)
altura.appendChild(cardBody)
cardBody.appendChild(nombreCarro)
cardBody.appendChild(marcaCarro)
cardBody.appendChild(modeloCarro)
cardBody.appendChild(kilometrajeCarro)
cardBody.appendChild(precioCarro)
cardBody.appendChild(divBotones)
divBotones.appendChild(botonAgregar)
divBotones.appendChild(botonEliminar)


// utilizamos el return para retornar o dar respuesta del elemento creado ya que lo usaremos en otra funcion

return divPadre;
}


// detectamos el click o evento click sobre el boton agregar con un evento de escucha o listener para que a partir de este evento se agregue la tarea dentro del contenedor cont-cards

const form = document.getElementById('vehiculo-form')
form.addEventListener('submit' , (e)=>{

    e.preventDefault();

    let foto = inputFoto.value.trim();
    const nombre = inputNombre.value.trim();
    const marca = inputMarca.value.trim();
    const modelo = inputModelo.value.trim();
    const kilometraje = inputKilometraje.value.trim();
    const precio = inputPrecio.value.trim();

    if (foto=="") {
        foto = 'https://cdn-icons-png.freepik.com/512/6356/6356630.png'
    }

    if (foto=="" || nombre=="" || marca=="" || modelo=="" || kilometraje=="" || precio=="") {
        alert("no se puede crear un item vacio");
    }else{
        const newVehicle = createVehicle(foto,nombre,marca,modelo,kilometraje,precio);
        cards.appendChild(newVehicle);
        inputFoto.value="";
        inputNombre.value="";
        inputMarca.value="";
        inputModelo.value="";
        inputKilometraje.value="";
        inputPrecio.value="";
    }
});

    