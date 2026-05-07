export default class V_Medico {
    mostrarReporte(total, porcAtencion, porcDesc) {
        document.getElementById('resTotal').innerText = total.toString();
        document.getElementById('resPorcAtencion').innerText =
            porcAtencion.toFixed(2) + "%";
        document.getElementById('resPorcDesc').innerText =
            porcDesc.toFixed(2) + "%";
    }
    notificarExito(nombre) {
        alert(`Paciente ${nombre} procesado con éxito.`);
    }
}
