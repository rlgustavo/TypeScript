//ENTENDO A ESTRUTURA DO IF E ELSE

let compra: number = 50;

if (compra >= 100) {

    compra = compra - compra * 0.10;

    console.log("Você recebeu 10% de desconto!");
}

console.log(`Valor final: R$ ${compra}`);