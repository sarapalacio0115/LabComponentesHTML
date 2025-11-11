let totalItems = 0;
let totalPrecio = 0;
let productosEnCarrito = [];

function agregarAlCarrito(nombre, precio) {
    totalItems++;
    totalPrecio += precio;
    productosEnCarrito.push(nombre);

    document.getElementById("totalItems").textContent = totalItems;
    document.getElementById("totalPrecio").textContent = totalPrecio.toFixed(2);

    console.log("Productos en el carrito:", productosEnCarrito);

    if (totalPrecio > 50) {
        alert("¡Envío gratis aplicado!");
    }
}

function vaciarCarrito() {
    totalItems = 0;
    totalPrecio = 0;
    productosEnCarrito = [];

    document.getElementById("totalItems").textContent = 0;
    document.getElementById("totalPrecio").textContent = 0;

    alert("Carrito vaciado");
    console.clear();
}
