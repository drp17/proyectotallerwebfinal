const elementoCuentaRegresiva = document.getElementById("cuentaRegresiva");

function actualizarCuentaRegresiva() {
    if (!elementoCuentaRegresiva) return;

    const ahora = new Date();
    const finOferta = new Date(ahora.getFullYear(), 11, 24, 23, 59, 59);
    const restante = finOferta.getTime() - ahora.getTime();

    if (restante <= 0) {
        elementoCuentaRegresiva.textContent = "oferta finalizada";
        return;
    }

    const segundos = Math.floor(restante / 1000);
    const dias = Math.floor(segundos / 86400);
    const horas = Math.floor((segundos % 86400) / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segundosRestantes = segundos % 60;
    elementoCuentaRegresiva.textContent = `${dias} d ${String(horas).padStart(2, "0")} h ${String(minutos).padStart(2, "0")} min ${String(segundosRestantes).padStart(2, "0")} s`;
}

actualizarCuentaRegresiva();
window.setInterval(actualizarCuentaRegresiva, 1000);
