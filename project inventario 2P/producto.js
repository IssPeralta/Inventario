class Producto {
    constructor(codigo, nombre, cantidad, costo) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.cantidad = Number(cantidad);
        this.costo = Number(costo);
    }

    info() {
        return `Código: ${this.codigo}, Nombre: ${this.nombre}, Cantidad: ${this.cantidad}, Costo: $${this.costo}`;
    }
}