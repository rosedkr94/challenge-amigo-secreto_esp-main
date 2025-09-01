let amigos = [];

function agregarAmigo() {
    const nombreAmigo = document.getElementById('amigo').value.trim();
    const listaAmigos = document.getElementById('listaAmigos');
    
    if (nombreAmigo === '') {
        alert("Por favor, escribe un nombre para añadir.");
        return;
    }

    if (amigos.includes(nombreAmigo)) {
        alert("Este nombre ya ha sido añadido.");
        return;
    }

    amigos.push(nombreAmigo);
    
    const nuevoAmigoLi = document.createElement('li');
    nuevoAmigoLi.textContent = nombreAmigo;
    listaAmigos.appendChild(nuevoAmigoLi);
    
    document.getElementById('amigo').value = '';
    

    if (amigos.length >= 2) {
        document.querySelector('.button-draw').disabled = false;
    }
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Se necesitan al menos dos amigos para realizar el sorteo.");
        return;
    }
    
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = ''; 


    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];

   
    const resultadoLi = document.createElement('li');
    resultadoLi.textContent = `Tu amigo secreto es: ${amigoSecreto}`;
    resultadoDiv.appendChild(resultadoLi);
}

function reiniciarSorteo() {
    amigos = []; 
    
   
    document.getElementById('listaAmigos').innerHTML = '';
    
    
    document.getElementById('resultado').innerHTML = '';
    
    
    document.querySelector('.button-draw').disabled = true;
}


document.querySelector('.button-draw').disabled = true;

