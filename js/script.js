const btn = document.getElementById("btn");
btn.addEventListener("click",gerarTexto);

function gerarTexto(){
    const valor = document.getElementById("nvezes").value;
    for (let i = 1; i <= valor; i++){
        texto = document.createElement("h1");
        texto.textContent = "Olá Mundo!";
        document.body.appendChild(texto);
    }
}