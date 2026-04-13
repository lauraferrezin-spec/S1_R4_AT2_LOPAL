let valorCompra
valorCompra = Number(prompt("Digite o valor da compra:"));

if (valorCompra >= 150) {
  
    let desconto = valorCompra * 0.02;
    let novoTotal = valorCompra - desconto;

    alert("Desconto aplicado: R$ " + desconto.toFixed(2));
    alert("Novo valor total com desconto: R$ " + novoTotal.toFixed(2));
} else {
    
    let cashback = valorCompra * 0.02;

alert("Valor total: R$ " + valorCompra.toFixed(2));
    alert("Você ganhou um cashback de: R$ " + cashback.toFixed(2));

}


