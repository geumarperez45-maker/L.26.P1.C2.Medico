export default class V_Paciente {
    get nombre(): string {
        return (document.getElementById('txtNombre') as HTMLInputElement).value;
    }
    get sexo(): string {
        return (document.getElementById('txtSexo') as HTMLInputElement).value;
    }
    get fechaNac(): string {
        return (document.getElementById('txtFecha') as HTMLInputElement).value;
    }
    get tipo(): number {
        return parseInt((document.getElementById('selTipo') as HTMLSelectElement).value);
    }
    limpiarFormulario() {
        (document.getElementById('txtNombre') as HTMLInputElement).value = "";
        (document.getElementById('txtSexo') as HTMLInputElement).value = "";
        (document.getElementById('txtFecha') as HTMLInputElement).value = "";
    }
}