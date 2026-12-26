const frmulario = document.getElementById('formulario-tuspalabras');
const dialogo = document.getElementById("energia-motivacion");
const btnAceptar = document.getElementById("cerrar-dialogo");
const pausa = document.getElementById("ind-pausa");
const empezar = document.getElementById("ind-empezar");
const parar = document.getElementById("ind-parar");
const btnPausa = document.getElementById("btn-pausa");
const btnEmpezar = document.getElementById("btn-empezar");
const btnParar = document.getElementById("btn-parar");
const lntiempo = document.getElementById("linea-tiempo");
const estadoFase = document.getElementById("estado-fase");

let fecha;
let ltiempo = Array.of(0);
let lt = Array(2);
let itiempo = 0;
let tparar = false;

//Inicialización de los botones.
btnPausa.disabled = true;
btnEmpezar.disabled = false;
btnParar.disabled = true;
//Desactiva el formulario hasta que se pulse empezar.

function desactivarFormulario(activo){
    Array.from(frmulario.elements).forEach(elemento =>{
        elemento.disabled = activo;
    });
};

function tiempo(){

};

desactivarFormulario(true);

frmulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const ficha = {

        id: Date.now(),
        energia: Number(document.querySelector('input[name="energia"]:checked').value),
        motivacion: Number(document.querySelector('input[name="motivacion"]:checked').value),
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

    tparar = false;
    frmulario.reset();    
});

//Panel de control. Pausa, Empezar, Parar.

btnAceptar.addEventListener('click', () => {

    dialogo.close();    
    console.log(ltiempo);

    //Valores de estado.
    ltiempo[itiempo] = lt[0];
    ltiempo[itiempo+1] = lt[1];
    ltiempo[itiempo+2] = estadoFase.value;

    itiempo = itiempo+3;

    btnPausa.disabled = false;
    btnEmpezar.disabled = true;
    btnParar.disabled = false;

    if(tparar){
        btnPausa.disabled = true;
        btnEmpezar.disabled = true;
        btnParar.disabled = true;
    };

    //Reinicio del modal.
    document.getElementById("energiab").checked = true;
    document.getElementById("motivacionb").checked = true;
    estadoFase.value = "";

});

btnPausa.addEventListener('click', () => {    

    pausa.style.opacity = 1;
    empezar.style.opacity = 0.3;
    parar.style.opacity = 0.3;
    dialogo.showModal();
    
//desactivarFormulario(true);

    lt[0] = lntiempo.value;
    lt[1] = "Pausa";

    console.log("lt = "+lt);
});

btnEmpezar.addEventListener('click', () => {
    pausa.style.opacity = 0.3;
    empezar.style.opacity = 1;
    parar.style.opacity = 0.3;
    dialogo.showModal();
    
    desactivarFormulario(false);

    lt[0] = lntiempo.value;
    lt[1] = "Empezar";
    
    console.log("lt = "+lt);
});

btnParar.addEventListener('click', () => {
    pausa.style.opacity = 0.3;
    empezar.style.opacity = 0.3;
    parar.style.opacity = 1;
    dialogo.showModal();    

    lt[0] = lntiempo.value;
    lt[1] = "Parar";
    
    btnPausa.disabled = true;
    btnEmpezar.disabled = false;
    btnParar.disabled = true;

    tparar = true;

    console.log("lt = "+lt);
}); 

console.log(ltiempo);
console.log(estadoFase.value);