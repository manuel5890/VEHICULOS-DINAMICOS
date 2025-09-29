const table = document.querySelector('#tablaCarros tbody');


document.addEventListener('DOMContentLoaded' , ()=>{
    const cursosGuardados = JSON.parse(localStorage.getItem('carros')) || [];

    cursosGuardados.forEach((carro) => {
        const fila = document.createElement('tr');

        const tdFoto = document.createElement('td');

        const foto = document.createElement('img')
            foto.setAttribute('src', carro.foto );
            foto.style.width = '80px';
            foto.style.borderRadius = '8px';            

        const tdNombre = document.createElement('td');
            tdNombre.textContent = carro.nombre;

        const tdMarca = document.createElement('td');
            tdMarca.textContent = carro.marca;

        const tdModelo = document.createElement('td');
            tdModelo.textContent = carro.modelo;
            
        const tdkilometraje = document.createElement('td');
            tdkilometraje.textContent = carro.kilometraje;            

        const tdPrecio = document.createElement('td');
            tdPrecio.textContent = carro.precio;


        // ensamblamos todos los elementos creado anteriormente

        fila.appendChild(tdFoto);
        tdFoto.appendChild(foto);
        fila.appendChild(tdNombre);
        fila.appendChild(tdMarca);
        fila.appendChild(tdModelo);
        fila.appendChild(tdkilometraje);
        fila.appendChild(tdPrecio);
        table.appendChild(fila);

        // utilizamos el return para retornar o dar respuesta del elemento creado ya que lo usaremos en otra funcion
    });

})