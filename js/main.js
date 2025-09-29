const inputFoto = document.getElementById('foto');
const inputNombre = document.getElementById('nombre');
const inputMarca = document.getElementById('marca');
const inputModelo = document.getElementById('modelo');
const inputKilometraje = document.getElementById('kilometraje');
const inputPrecio = document.getElementById('precio');
const cards = document.getElementById('cont-cardss');
const addBtn = document.getElementById('agregar')
const panelLateral = document.querySelector('.panel')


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
        kilometrajeCarro.classList.add('card-text2')   
        kilometrajeCarro.textContent='km: ' + kilometraje

    const precioCarro = document.createElement('h2');
        precioCarro.classList.add('text-success');
        precioCarro.textContent='$: ' + precio

    const divBotones = document.createElement('div');
        divBotones.classList.add('d-flex' , 'justify-content-between' , 'mt-3');

    const botonAgregar = document.createElement('button');
        botonAgregar.classList.add('btn', 'btn-success');
        botonAgregar.textContent = 'Seleccionar';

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
        eventsToVehicles(newVehicle);
        cards.appendChild(newVehicle);  

    // aca va el arreglo
        const nuevoVehiculo = {
            foto : foto ,
            nombre: nombre,
            marca: marca,
            modelo: modelo,
            kilometraje: kilometraje,
            precio: precio,
        };
        // capturamos el arreglo existente en el local storage o lo creamos vacio si no existe preivamente
        const vehiculosGuardados = JSON.parse(localStorage.getItem('vehiculo')) || [];
        // agregamos al arreglo cursosGuardados [] el nuevoCurso
        vehiculosGuardados.push(nuevoVehiculo);
        // el json.stringify sirve para conver
        localStorage.setItem('vehiculo' , JSON.stringify(vehiculosGuardados));
        
        inputFoto.value="";
        inputNombre.value="";
        inputMarca.value="";
        inputModelo.value="";
        inputKilometraje.value="";
        inputPrecio.value="";
    }
});


function eventsToVehicles(divPadre){

    // utilizamos querySelector para capturar los buttons que estan dentro de divPadre
    const botonAgregar = divPadre.querySelector('.btn-success');
    const botonEliminar = divPadre.querySelector('.btn-danger');


    // cuando le de en agregar
    botonAgregar.addEventListener('click' , ()=>{

       const fotoPanel = divPadre.querySelector('img').getAttribute('src');
       const nombrePanel = divPadre.querySelector('.card-title').textContent;
       const marcaPanel = divPadre.querySelector('.card-subtitle' , 'text-muted').textContent;
       const modeloPanel = divPadre.querySelector('.card-text').textContent;
       const kilometrajePanel = divPadre.querySelector('.card-text2').textContent;             
       const precioPanel = divPadre.querySelector('.text-success').textContent;


    // aca va el arreglo
        const nuevoCarro = {
            foto : fotoPanel ,
            nombre: nombrePanel,
            marca: marcaPanel,
            modelo: modeloPanel,
            kilometraje: kilometrajePanel,
            precio: precioPanel,
        };
        // capturamos el arreglo existente en el local storage o lo creamos vacio si no existe preivamente
        const carrosGuardados = JSON.parse(localStorage.getItem('carros')) || [];
        // agregamos al arreglo cursosGuardados [] el nuevoCurso
        carrosGuardados.push(nuevoCarro);
        // el json.stringify sirve para conver
        localStorage.setItem('carros' , JSON.stringify(carrosGuardados));


       const newPanel = itemPanel(fotoPanel,nombrePanel,marcaPanel, modeloPanel, kilometrajePanel, precioPanel)

        eventsToPanel(newPanel);

       document.querySelector('.panel').appendChild(newPanel);  
       
       actualizarTotal();
    });

    // evento de eliminar de la de vehiculos
    botonEliminar.addEventListener('click', ()=>{
        divPadre.remove();
    });
}


const panel = document.querySelector('.panel');
const carrtio = document.getElementById('carrito');

carrtio.addEventListener('click' , ()=>{
    panel.classList.toggle('activo')
})


function itemPanel(foto, nombre, marca, modelo, kilometraje, precio){

    const divPadrePanel = document.createElement('div');
        divPadrePanel.classList.add('row' , 'tarjeta');

    const contImgPanel = document.createElement('div');
        contImgPanel.classList.add('col-md-4' , 'cont-img');

    const imgPanel = document.createElement('img');
        imgPanel.setAttribute('src' , foto);

    const contInfoPanel = document.createElement('div');
        contInfoPanel.classList.add('col-md-8' , 'cont-info');

    const h3Nombre = document.createElement('h3');
        h3Nombre.textContent = nombre

    const h3Marca = document.createElement('h3');
        h3Marca.textContent = marca;



    const h3Precio = document.createElement('h3');
        h3Precio.textContent = precio

    const btnEliminar = document.createElement('h3');
        btnEliminar.classList.add('btn-original')
        btnEliminar.textContent = 'X'

    // ENSAMBLAMOS TODO EL HTML DEL ITEM DE LA CARD DEL PANEL

    contImgPanel.appendChild(imgPanel);
    contInfoPanel.appendChild(h3Nombre);
    contInfoPanel.appendChild(h3Marca);
    contInfoPanel.appendChild(h3Precio);
    contInfoPanel.appendChild(btnEliminar);

    divPadrePanel.appendChild(contImgPanel);
    divPadrePanel.appendChild(contInfoPanel);

    return divPadrePanel;
}


function eventsToPanel(divPadrePanel){
 const btnEliminar = divPadrePanel.querySelector('.btn-original');

     // evento de eliminar de la de vehiculos
    btnEliminar.addEventListener('click', ()=>{
        divPadrePanel.remove();
        actualizarTotal();
    });
}

function actualizarTotal() {
    let total = 0;
    // Recorremos todas las tarjetas del panel
    const precios = document.querySelectorAll('.panel .tarjeta .cont-info h3:nth-child(3)');
    precios.forEach(precio => {
        // quitamos caracteres no numéricos para poder sumar
        let valor = precio.textContent.replace(/[^0-9]/g, '');
        total += Number(valor);
    });

    document.getElementById('total-panel').textContent = "Total: $" + total.toLocaleString();
}


document.addEventListener('DOMContentLoaded', () => {


    // ESTO SIRVE PARA CUANDO RECARGUE LA PAG, RECONSTRUYA DE UNA VEZ EL PANEL CON LOS VALORES QUE YA TIENE
    const carrosGuardados = JSON.parse(localStorage.getItem('carros')) || [];
    carrosGuardados.forEach(carro => {
        const panelItem = itemPanel(carro.foto, carro.nombre, carro.marca, carro.modelo, carro.kilometraje, carro.precio);
        eventsToPanel(panelItem);
        document.querySelector('.panel').appendChild(panelItem);
    });
    

    // ESTO SIRVE PARA CUANDO RECARGUE LA PAG, RECONSTRUYA DE UNA VEZ LA CARD DEL VEHICULO CON LOS VALORES QUE YA TIENE    
    const vehiculosGuardados = JSON.parse(localStorage.getItem('vehiculo')) || [];
    vehiculosGuardados.forEach(vehiculo => {
        const cardVehiculo = createVehicle(vehiculo.foto, vehiculo.nombre, vehiculo.marca, vehiculo.modelo, vehiculo.kilometraje, vehiculo.precio);
        eventsToVehicles(cardVehiculo);
        document.querySelector('#cont-cardss').appendChild(cardVehiculo);
    });    

    actualizarTotal();
});