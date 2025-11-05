

let produto = prompt("Bem-Vindo(a) a Faz Preço Ponto Com, informe o produto.");
let preço = Number(prompt(`O produto ${produto} foi escolhido, qual o preço dele? (não inserir R$)`));
if(preço <= 100){
    let porcento1 = preço * 0.1 ;
    let dezporcento = preço - porcento1 ;
    alert(`O valor final do produto ${produto} com o desconto de 10% ficou em R$ ${dezporcento}`);
}
else if(preço > 301){
    alert(`Produto exedeu limite para aplicar desconto, o preço do produto ${produto} ficou igual.`);
}
else if(preço > 201){
    let porcento3 = preço * 0.3 ;
    let trintaporcento = preço - porcento3 ; 
    alert(`O valor final do produto ${produto} com o desconto de 10% ficou em R$ ${trintaporcento}`);
}
else if(preço > 101){
    let porcento2 = preço * 0.2 ;
    let vinteporcento = preço - porcento2 ; 
    alert(`O valor final do produto ${produto} com o desconto de 10% ficou em R$ ${vinteporcento}`);
}