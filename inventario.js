export class Inventario {
    constructor() {
        this.productos = [];
    }
    agregar(producto) {
        this.productos.push(producto)
    }
    buscar(codigo) {
        for (let i = 0; i < this.productos.length; i++) {
            if (this.productos[i].codigo === codigo) {
                return this.productos[i];
            }
        }
        return null;
    }
    eliminar(codigo) {
        let producto = null
        for (let i = 0; i < this.productos.length; i++) {
            if (this.productos[i].codigo === codigo) {
                producto = this.productos[i]
                for (let j = i; j < this.productos.length - 1; j++) {
                    this.productos[j] = this.productos[j + 1]
                }
                this.productos.pop()
                return `Producto eliminado: ${producto.info()}`
            }
        }
        return `No se encontró el producto con código ${codigo}`;
    }

    insertarProductoEnPosicion(posicion, producto) {
        if (posicion < 0 || posicion > this.productos.length) {
            return "Posición inválida";
        } else {
            this.productos.push(0) // Agrandar el arreglo en la ultima posicion
            for (let i = this.productos.length - 1; i > posicion; i--) { // Empezar a mover los datos a la derecha desde la posicion p y en la posicion p insertar el valor
                this.productos[i] = this.productos[i - 1]
            }
            this.productos[posicion] = producto
            return `Producto insertado en la posición ${posicion}: ${producto.info()}`
        }
    }

    listar() {
        let resultado = "";
        for (let i = 0; i < this.productos.length; i++) {
            resultado += ` ${this.productos[i].info()} `;
        }
        return resultado;
    }

    extraerPrimero() {
        let producto = this.productos[0];
        for (let i = 0; i < this.productos.length - 1; i++) {
            this.productos[i] = this.productos[i + 1];
        }
        this.productos.pop();
        return producto;
    }
    agregarInicio(producto) {
        this.productos.push(0)
        for (let i = this.productos.length - 1; i > 0; i--) {
            this.productos[i] = this.productos[i - 1]
        }
        this.productos[0] = producto;
        return `Producto agregado al inicio: ${producto.info()}`;
    }
    listarHtml() {
        let resultado = "<h3>Listado de productos:</h3>";
        for (let i = 0; i < this.productos.length; i++) {
            resultado += `<div>${this.productos[i].info()}</div>`;
        }
        return resultado;
    }
}