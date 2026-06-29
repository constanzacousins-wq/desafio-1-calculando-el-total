var precio = 400000;
var cantidad = 0;

var precioSpan = document.querySelector(".precio-inicial");
var cantidadSpan = document.querySelector(".cantidad");
var totalSpan = document.querySelector(".valor-total");

precioSpan.innerHTML = precio;
cantidadSpan.innerHTML = cantidad;
totalSpan.innerHTML = precio * cantidad;

function sumar() {
    cantidad = cantidad + 1;
    cantidadSpan.innerHTML = cantidad;
    totalSpan.innerHTML = precio * cantidad;
}

function restar() {
    if (cantidad > 0) {
        cantidad = cantidad - 1;
        cantidadSpan.innerHTML = cantidad;
        totalSpan.innerHTML = precio * cantidad;
    }
}