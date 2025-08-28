let columnasEnFilas = false;
let tituloOriginal = "HTML & CSS: Curso práctico avanzado";
let colorOriginalDescripcion = "#333333";
let imagenAgregada = false;

function cambiarDisposicionContenido() {
    const columnasContenido = document.querySelector('.columnas_contenido');
    
    if (!columnasEnFilas) {
        
        columnasContenido.style.flexDirection = 'column';
        columnasContenido.style.gap = '20px';
        document.getElementById('disposicion_contenido').textContent = 'Cambiar a columnas';
        columnasEnFilas = true;
    } else {
        
        columnasContenido.style.flexDirection = 'row';
        columnasContenido.style.gap = '20px';
        document.getElementById('disposicion_contenido').textContent = 'Disposición contenido del libro';
        columnasEnFilas = false;
    }
}


function cambiarTitulo() {
    const titulo = document.getElementById('Encabezado');
    const nuevoTitulo = prompt('Ingrese el nuevo título:', titulo.textContent);
    
    if (nuevoTitulo !== null && nuevoTitulo.trim() !== '') {
        titulo.textContent = nuevoTitulo.trim();
        
        document.title = nuevoTitulo.trim();
    }
}


function cambiarColorDescripcion() {
    const tituloDescripcion = document.querySelector('#Descripcion_libro_contenedor h2');
    const parrafoDescripcion = document.querySelector('#Descripcion_libro_contenedor p');
    
    
    const colores = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9266a3ff', '#0207ffff', '#743600ff'];
    const fuentes = ['Arial', 'Georgia', 'Times New Roman', 'Courier New', 'Verdana', 'Helvetica'];
    
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    const fuenteAleatoria = fuentes[Math.floor(Math.random() * fuentes.length)];
    
    tituloDescripcion.style.color = colorAleatorio;
    parrafoDescripcion.style.color = colorAleatorio;
    parrafoDescripcion.style.fontFamily = fuenteAleatoria;
    
    document.getElementById('color_descripcion').textContent = 'Cambiar color nuevamente';
}

function agregarImagen() {
    if (!imagenAgregada) {
        const datosLibroContenedor = document.getElementById('Datos_libro_contenedor');
        
        
        const contenedorImagen = document.createElement('div');
        contenedorImagen.id = 'contenedor_imagen';
        contenedorImagen.style.marginTop = '15px';
        contenedorImagen.style.textAlign = 'center';
        contenedorImagen.style.padding = '10px';
        contenedorImagen.style.border = '1px solid #000000ff';
        contenedorImagen.style.borderRadius = '5px';
        contenedorImagen.style.backgroundColor = '#8b8b8bff';
        

        const imagen = document.createElement('img');
        
        
        imagen.src = 'https://uca.edu.sv/wp-content/uploads/2016/06/LogoUCA-negro-bajo-peso.jpg';
        imagen.alt = 'Logo UCA';
        imagen.style.maxWidth = '100%';
        imagen.style.height = 'auto';
        imagen.style.borderRadius = '3px';
        imagen.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        

        const tituloImagen = document.createElement('p');
        tituloImagen.textContent = 'Logo UCA';
        tituloImagen.style.marginTop = '8px';
        tituloImagen.style.marginBottom = '0';
        tituloImagen.style.fontSize = '14px';
        tituloImagen.style.fontStyle = 'italic';
        tituloImagen.style.color = '#ffffffff';
        
 
        contenedorImagen.appendChild(imagen);
        contenedorImagen.appendChild(tituloImagen);
        
        
        datosLibroContenedor.appendChild(contenedorImagen);
        
        document.getElementById('agregar_imagen').textContent = 'Imagen agregada';
        document.getElementById('agregar_imagen').disabled = true;
        document.getElementById('agregar_imagen').style.opacity = '0.6';
        
        imagenAgregada = true;
    }
}


document.addEventListener('DOMContentLoaded', function() {

    document.getElementById('disposicion_contenido').addEventListener('click', cambiarDisposicionContenido);
    document.getElementById('cambiar_titulo').addEventListener('click', cambiarTitulo);
    document.getElementById('color_descripcion').addEventListener('click', cambiarColorDescripcion);
    document.getElementById('agregar_imagen').addEventListener('click', agregarImagen);
    
    console.log('Todas las funcionalidades han sido cargadas correctamente.');
});
