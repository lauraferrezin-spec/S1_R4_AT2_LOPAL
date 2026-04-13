let altura
altura = Number(prompt("Informe sua altura em metros:"))

if (altura >= 1.40) {
    
    alert("pode entrar no brinquedo");
    console.log("Acesso permitido.");
} else {
    
    alert("não poderá, altura insuficiente.");
    console.log("Acesso negado.");
}