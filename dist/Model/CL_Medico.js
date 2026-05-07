export default class CL_Medico {
    constructor() {
        this.cntPacientes = 0;
        this.cntProcedimiento = 0;
        this.cntConsulta = 0;
        this.cntControl = 0;
        this.cntMujeres = 0;
        this.cntMujeresDescuento = 0;
    }
    procesarPaciente(paciente) {
        this.cntPacientes++;
        switch (paciente.tipo) {
            case 1:
                this.cntProcedimiento++;
                break;
            case 2:
                this.cntConsulta++;
                break;
            case 3:
                this.cntControl++;
                break;
        }
        if (paciente.sexo.toUpperCase() === 'F') {
            this.cntMujeres++;
            const edad = paciente.calcularedad();
            if (edad >= 25 && edad <= 50) {
                this.cntMujeresDescuento++;
            }
        }
    }
    reportepacienteT() {
        return this.cntPacientes;
    }
    reporterporcA(tipo) {
        if (this.cntPacientes === 0)
            return 0;
        let parcial = 0;
        if (tipo === 1)
            parcial = this.cntProcedimiento;
        if (tipo === 2)
            parcial = this.cntConsulta;
        if (tipo === 3)
            parcial = this.cntControl;
        return (parcial / this.cntPacientes) * 100;
    }
    reporteDM() {
        if (this.cntMujeres === 0)
            return 0;
        return (this.cntMujeresDescuento / this.cntMujeres) * 100;
    }
}
