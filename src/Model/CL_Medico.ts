import CL_Paciente from "./CL_Paciente.js";

export default class CL_Medico{
    private cntPacientes:number=0;
    private cntProcedimiento:number=0;
    private cntConsulta:number=0;
    private cntControl:number=0;
    private cntMujeres:number=0;
    private cntMujeresDescuento:number=0;

    procesarPaciente(paciente:CL_Paciente):void{
        this.cntPacientes++;
        switch(paciente.tipo){
            case 1: this.cntProcedimiento++; break;
            case 2: this.cntConsulta++; break;
            case 3: this.cntControl++; break;
        }
        if(paciente.sexo.toUpperCase() === 'F'){
            this.cntMujeres++;
            const edad=paciente.calcularedad();
            if(edad >=25 && edad<=50){
                this.cntMujeresDescuento++;
            }
        }
    }
    reportepacienteT():number{
        return this.cntPacientes;
    }
    reporterporcA(tipo:number):number{
        if(this.cntPacientes===0) return 0;
        let parcial=0;
        if(tipo===1) parcial=this.cntProcedimiento;
        if(tipo===2) parcial=this.cntConsulta;
        if(tipo===3) parcial=this.cntControl;

        return (parcial/this.cntPacientes)*100;
    }
    reporteDM():number{
        if(this.cntMujeres===0) return 0;
        return (this.cntMujeresDescuento/this.cntMujeres)*100;
    }
}