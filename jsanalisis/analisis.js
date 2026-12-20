const frmulario = document.getElementById('formulario-tuspalabras');
let fecha;

frmulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const ficha = {

        id: Date.now(),
        asignatura: document.getElementById('asignatura').value.trim(),
        tema: document.getElementById('tema').value.trim(),
        titulo: document.getElementById('titulo').value.trim(),
        tuspalabras: document.getElementById('tuspalabras').value.trim(),
        tupregunta: document.getElementById('tupregunta').value.trim(),
        opciones: [
            document.getElementById('tuopciona').value.trim(),
            document.getElementById('tuopcionb').value.trim(),
            document.getElementById('tuopcionc').value.trim()            
        ]
    };

    const fichasGuardadas = JSON.parse(localStorage.getItem('mis_fichas'))||[];
    fichasGuardadas.push(ficha);
    localStorage.setItem('mis_fichas', JSON.stringify(fichasGuardadas));
    alert('Ficha guardada correctamente');    
});