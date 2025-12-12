
const botones = document.querySelectorAll('.boton');

botones.forEach(boton => {
    boton.addEventListener('click', function() {
        alert('compraste un animal espacial');
    });
});

const btnVolver = document.querySelector('.btn-volver');

btnVolver.addEventListener('click', function(event) {
    alert('vas a volver al portafolio');
});