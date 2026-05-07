import CL_Medico from "../Model/CL_Medico.js";
import CL_vPaciente from "../View/CL_vPaciente.js"
import CL_vMedico from "../View/CL_vMedico.js"
import CL_Paciente from "../Model/CL_Paciente.js";
export default class Controlador {
    private modelo:CL_Medico;
    private vPaciente:CL_vPaciente;
    private vMedico:CL_vMedico;

    constructor(modelo: CL_Medico, vPaciente: CL_vPaciente, vMedico: CL_vMedico) {
        this.modelo = modelo;
        this.vPaciente = vPaciente;
        this.vMedico = vMedico;
    }
    procesar() {
        const p = new CL_Paciente(
            this.vPaciente.nombre,
            "Gomez", 
            "111",   
            this.vPaciente.sexo,
            this.vPaciente.fechaNac,
            this.vPaciente.tipo
        );
        this.modelo.procesarPaciente(p);
        this.vMedico.mostrarReporte(
            this.modelo.reportepacienteT(),
            this.modelo.reporterporcA(1), 
            this.modelo.reporteDM()
        );
    }
}