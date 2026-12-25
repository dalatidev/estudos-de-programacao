// Módulo 1 — Aula 1: Variáveis
//
// Variável é uma caixa com etiqueta: a etiqueta é o nome,
// dentro vai o valor.
//
// Regras:
// - Texto vai entre aspas: "Lacerda Store"
// - Número vai sem aspas, e decimal usa ponto: 49.90
// - Nome da caixa não tem espaço nem acento: quantidadeProdutos
// - let só aparece quando a caixa é criada
// - console.log mostra o conteúdo da caixa (nome sem aspas)
// - O nome precisa ser idêntico à etiqueta, letra por letra

let nomeLoja = "Lacerda Store";
let quantidadeProdutos = 100;

console.log(nomeLoja); // Lacerda Store
console.log(quantidadeProdutos); // 100

// A loja vendeu 3 produtos: pega o valor atual, tira 3
// e guarda de volta na mesma caixa (sem let de novo).
quantidadeProdutos = quantidadeProdutos - 3;

console.log(quantidadeProdutos); // 97
