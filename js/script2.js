
const button = document.querySelector('.button');
const body = document.querySelector('body');
const music = new Audio('../audio/tung.mp3');
const header = document.querySelector('header');




button.addEventListener('click', function explotar() {
    alert("te dije que no presionaras este botón");

    button.style.background = 'red';
    button.textContent = '¡No debiste presionarme!';
    body.style.backgroundImage = 'url("../img/tung.png")';
    music.play();
    header.style.background = 'none';

});