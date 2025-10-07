class Inventario {
    constructor() {
        this.productos = [];
    }
    
    agregar(producto) {
        this.productos.push(producto);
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
        let posicion = -1;
        for (let i = 0; i < this.productos.length; i++) {
            if (this.productos[i].codigo === codigo) {
                posicion = i;
                break;
            }
        }

        if (posicion === -1) {
            return null;
        }

        const productoEliminado = this.productos[posicion];

        for (let i = posicion; i < this.productos.length - 1; i++) {
            this.productos[i] = this.productos[i + 1];
        }

        this.productos.pop();
        return productoEliminado;
    }

    listar() {
        let resultado = "";
        if (this.productos.length === 0) {
            return "El inventario vacío.";
        }
        for (let i = 0; i < this.productos.length; i++) {
            resultado += this.productos[i].info() + "<br>";
        }
        return resultado;
    }
}