export default class V_Paciente {
    get nombre() {
        return document.getElementById('txtNombre').value;
    }
    get sexo() {
        return document.getElementById('txtSexo').value;
    }
    get fechaNac() {
        return document.getElementById('txtFecha').value;
    }
    get tipo() {
        return parseInt(document.getElementById('selTipo').value);
    }
    limpiarFormulario() {
        document.getElementById('txtNombre').value = "";
        document.getElementById('txtSexo').value = "";
        document.getElementById('txtFecha').value = "";
    }
}
