import { Producto } from './producto.js';
import { Inventario } from './inventario.js';

const miInventario = new Inventario();
const btnAgregar = document.getElementById('btnAgregar');
btnAgregar.addEventListener('click', () => {
    let codigo = document.getElementById('codigo').value;
    let nombre = document.getElementById('nombre').value;
    let cantidad = parseInt(document.getElementById('cantidad').value);
    let costo = parseFloat(document.getElementById('costo').value);
    let producto = new Producto(codigo, nombre, cantidad, costo);
    miInventario.agregar(producto);
    let msg = document.getElementById('detalles');
    msg.innerHTML += "<h5>Producto agregado:</h5>" + 
    producto.infoHtml();
});
const btnListar = document.getElementById('btnListar');
btnListar.addEventListener('click', () => {
    let msg = document.getElementById('detalles');
    msg.innerHTML += miInventario.listarHtml();
});
const btnBuscar = document.getElementById('btnBuscar');
btnBuscar.addEventListener('click', () => {
    let codigo = document.getElementById('codigo').value;
    let producto = miInventario.buscar(codigo);
    let msg = document.getElementById('detalles');
    if (producto) {
        msg.innerHTML += "<h5>Producto encontrado:</h5>" + producto.infoHtml();
    } else {
        msg.innerHTML += "<h5>Producto no encontrado</h5>";
    }
});
const btnEliminar = document.getElementById('btnEliminar');
btnEliminar.addEventListener('click', () => {
    let codigo = document.getElementById('codigo').value;
    let msg = document.getElementById('detalles');
    msg.innerHTML += `<h5>${miInventario.eliminar(codigo)}</h5>`;
});
const btnCancelar = document.getElementById('btnCancelar');
const inputCodigo = document.getElementById('inputCodigo');