const productos = [
    {
        nombre: 'Jean Paul Gaultlier "LE MALE" ELIXIR',
        descripcion: 'Excelente perfume., con una muy duradera duracion, de alrrededor si se cuida bien, de unas 36 horas, contiene 100ml',
        precio: 3200,
        imagen: 'perfume1.jpg' 
    },
    {
        nombre: 'Jean Paul Gaultlier "LE MALE" LE PARFUM',
        descripcion: 'Muy buen perfume, excelente para salidas nocturnas, con una duracion de alrrededor si se cuida bien de unas 36 horas, contiene 100ml',
        precio: 30000.50,
        imagen: 'perfume2.jpg'
    },
    {
        nombre: 'Jean Paul Gaultlier "LE BEAU" LE PARFUM',
        descripcion: 'Perfume versatil para verano e invierno, muy buena duracion, un olor intenso y fresco, contiene 125ml',
        precio: 2500.00,
        imagen: 'perfume3.jpg'
    },
    {
        nombre: 'Jean Paul Gaultlier "LE BEAU"',
        descripcion: 'El perfume basico de siempre, muy buen olor, fresco y duradero, alrededor de unas 12 horas, contiene 125ml',
        precio: 27000.99,
        imagen: 'perfume4.jpg'
    }
];

const catalogo = document.getElementById('Catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
    
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;
