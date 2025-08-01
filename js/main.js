//productos//

const productos = [

    //pulseras
    {
        id: "pulsera-01",
        titulo: "Pulsera 01",
        imagen: "imagenes/pulseras/pulsera1.jpg",
        categoria: {
            nombre: "Pulseras",
            id: "Pulseras"
        },
        precio: 18000
    },
   
    {
        id: "pulsera-02",
        titulo: "Pulsera 02",
        imagen: "imagenes/pulseras/pulsera2.jpg",
        categoria: {
            nombre: "Pulseras",
            id: "Pulseras"
        },
        precio: 20000
    },
    {
        id: "pulsera-03",
        titulo: "Pulsera 03",
        imagen: "imagenes/pulseras/pulsera3.jpg",
        categoria: {
            nombre: "Pulseras",
            id: "Pulseras"
        },
        precio: 35000
    },

    //collares

    {
        id: "collar-01",
        titulo: "Collar 01",
        imagen: "imagenes/collares/collar01.jpg",
        categoria: {
            nombre: "Collares",
            id: "Collares"
        },
        precio: 18000
    },

    {
        id: "collar-02",
        titulo: "Collar 02",
        imagen: "imagenes/collares/collar02.jpg",
        categoria: {
            nombre: "Collares",
            id: "Collares"
        },
        precio: 18000
    },
    {
        id: "collar-03",
        titulo: "Collar 03",
        imagen: "imagenes/collares/collar03.jpg",
        categoria: {
            nombre: "Collares",
            id: "Collares"
        },
        precio: 18000
    },

    {
        id: "anillo-01",
        titulo: "Anillo 01",
        imagen: "imagenes/anillos/anillo01.jpg",
        categoria: {
            nombre: "anillos",
            id: "Anillos",
        },
        precio: 18000
    },

    {
        id: "Anillo-02",
        titulo: "Anillo 02",
        imagen: "imagenes/anillos/anillo02.jpg",
        categoria: {
            nombre: "Anillos",
            id: "Anillos",
        },
        precio: 18000
    },

    {
        id: "Anillo-03",
        titulo: "Anillo 03",
        imagen: "imagenes/anillos/anillo03.jpg",
        categoria: {
            nombre: "Anillos",
            id: "Anillos",
        },
        precio: 18000
    },
]

const contenedorProductos =document.querySelector("#contenedor-productos");
const botonesCategorias= document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar= document.querySelectorAll(".producto-agregar")
const numerito = document.querySelector("#numerito");


function cargarProductos(productosElegidos){
    contenedorProductos.innerHTML = "";

    productosElegidos.forEach(producto=>{
        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML=`
        <img   class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
        <div class="producto-detalles">
            <h3 class="producto-titulo">${producto.titulo}</h3>
            <p class="producto-precio">$${producto.precio}</p>
            <button class="producto-agregar" id="${producto.id}">agregar</button>
        </div> `;
        contenedorProductos.append(div);
    })

    actualizarBotonesAgregar()
    console.log(botonesAgregar)

    
}
// Llamada a la función para cargar los productos
cargarProductos(productos);

botonesCategorias.forEach(boton=>{
    boton.addEventListener('click', (e)=>{
        botonesCategorias.forEach(boton=> boton.classList.remove("active"));
        e.currentTarget.classList.add("active");

        if (e.currentTarget.id !="todos"){
           

            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
        
            tituloPrincipal.innerText = productoCategoria.categoria.nombre;

            const productosBoton= productos.filter(producto=>producto.categoria.id===e.currentTarget.id);
            cargarProductos(productosBoton);

        }else{
            tituloPrincipal.innerText = "Todos los productos";
            cargarProductos(productos);
        }
       

    })
});


function actualizarBotonesAgregar(){
    botonesAgregar= document.querySelectorAll(".producto-agregar")
    
    botonesAgregar.forEach(boton=>{
        boton.addEventListener("click",AgregarAlCarrito);
       
    });  
};

let productosEnCarrito;

let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");

if (productosEnCarritoLS){
    productosEnCarrito  = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
}else{
    productosEnCarrito = [];
    console.log(localStorage);
}



function AgregarAlCarrito(e){
    const idBoton = e.currentTarget.id;
    const productoAgregado=productos.find(producto=>producto.id ===idBoton);

   if (productosEnCarrito.some(producto=>producto.id === idBoton)){
    const index= productosEnCarrito.findIndex(producto=>producto.id ===idBoton);
    productosEnCarrito[index].cantidad++; //aumenta la cantidad en carrito

   }else{
    productoAgregado.cantidad =1;
    productosEnCarrito.push(productoAgregado);
   }
   actualizarNumerito();
   localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
   console.log(localStorage);
  
}

function actualizarNumerito(){
    let NuevoNumerito = productosEnCarrito.reduce((acc,producto)=> acc +producto.cantidad,0);
    numerito.innerText=NuevoNumerito;
}