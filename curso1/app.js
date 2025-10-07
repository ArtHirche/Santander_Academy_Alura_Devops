alert("Boas vindas ao jogo do número secreto!");
let numeroMaximo = 100;
let numeroSecreto = parseInt(Math.random() * numeroMaximo) + 1;
let chute;
let tentativas = 1;

// Enquanto o chute for diferente do número secreto
while (chute != numeroSecreto) {
    chute = prompt(`Digite um número entre 0 e ${numeroMaximo}:`);
    // Verifica se o chute é igual ao número secreto
    if (chute == numeroSecreto) {
        break;
    } else {
        if (chute > numeroSecreto) {
            alert(`O número secreto é menor que ${chute}`);
        } else {
            alert(`O número secreto é maior que ${chute}`);
        }
        tentativas++;
    }
}

let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
alert(`Você acertou com ${tentativas} ${palavraTentativa}! O número secreto é ${numeroSecreto}`);
