export default class V_Medico {
    mostrarReporte(total: number, porcAtencion: number, porcDesc: number) {
        (document.getElementById('resTotal') as HTMLElement).innerText = total.toString();
        
        (document.getElementById('resPorcAtencion') as HTMLElement).innerText = 
            porcAtencion.toFixed(2) + "%";
            
        (document.getElementById('resPorcDesc') as HTMLElement).innerText = 
            porcDesc.toFixed(2) + "%";
    }
    notificarExito(nombre: string) {
        alert(`Paciente ${nombre} procesado con éxito.`);
    }
}