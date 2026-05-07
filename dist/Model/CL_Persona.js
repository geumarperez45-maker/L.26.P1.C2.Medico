export default class CL_Persona {
    constructor(nombre, apellido, cedula, sexo, fechan) {
        this._nombre = nombre;
        this._apellido = apellido;
        this._cedula = cedula;
        this._sexo = sexo;
        this._fechan = fechan;
    }
    set nombre(nombre) { this._nombre = nombre; }
    get nombre() { return this._nombre; }
    set apellido(apellido) { this._apellido = apellido; }
    get apellido() { return this._apellido; }
    set cedula(cedula) { this._cedula = cedula; }
    get cedula() { return this._cedula; }
    set sexo(sexo) { this._sexo = sexo; }
    get sexo() { return this._sexo; }
    set fechan(fechan) { this._fechan = fechan; }
    get fechan() { return this._fechan; }
}
