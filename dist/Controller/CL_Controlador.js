import CL_Paciente from "../Model/CL_Paciente.js";
export default class Controlador {
    constructor(modelo, vPaciente, vMedico) {
        this.modelo = modelo;
        this.vPaciente = vPaciente;
        this.vMedico = vMedico;
    }
    procesar() {
        const p = new CL_Paciente(this.vPaciente.nombre, "Gomez", "111", this.vPaciente.sexo, this.vPaciente.fechaNac, this.vPaciente.tipo);
        this.modelo.procesarPaciente(p);
        this.vMedico.mostrarReporte(this.modelo.reportepacienteT(), this.modelo.reporterporcA(1), this.modelo.reporteDM());
    }
}
