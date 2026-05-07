import CL_Persona from "./CL_Persona.js";
export default class CL_Paciente extends CL_Persona {
    constructor(nombre, apellido, cedula, sexo, fechan, tipo) {
        super(nombre, apellido, cedula, sexo, fechan);
        this._tipo = tipo;
    }
    set tipo(tipo) { this._tipo = tipo; }
    get tipo() { return this._tipo; }
    calcularedad() {
        const anon = parseInt(this._fechan.split('/')[0]);
        const anoA = 2026;
        return anoA - anon;
    }
    get costo() {
        var _a;
        const precios = { 1: 30, 2: 10, 3: 0 };
        return (_a = precios[this._tipo]) !== null && _a !== void 0 ? _a : 0;
    }
    ;
    montopagar() {
        let monto = this.costo;
        const edad = this.calcularedad();
        if (this._sexo.toUpperCase() === 'F' && edad >= 25 && edad <= 50) {
            monto *= 0.60;
        }
        return monto;
    }
}
