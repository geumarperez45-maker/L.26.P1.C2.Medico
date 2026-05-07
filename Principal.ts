import  Cl_Medico  from "./Model/CL_Medico.js";
import  V_Paciente  from "./View/CL_vPaciente.js";
import  V_Medico  from "./View/CL_vMedico.js";
import  CL_Controlador  from "./Controller/CL_Controlador.js";

const modelo = new Cl_Medico();
const vPaciente = new V_Paciente();
const vMedico = new V_Medico();
const control = new CL_Controlador(modelo, vPaciente, vMedico);
const btn = document.getElementById("btnProcesar");

if (btn) {
    btn.onclick = () => {
        control.procesar();
    };
} else {
    console.error("No se encontró el botón con ID 'btnProcesar' en el HTML.");
}