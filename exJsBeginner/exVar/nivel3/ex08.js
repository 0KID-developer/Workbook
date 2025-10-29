const numeroSecreto = Math.floor(Math.random() * 10) + 1;
let palpiteJogador = 3

if (numeroSecreto===palpiteJogador) {
    console.log('parabens ACERTOU')
}

if (numeroSecreto < palpiteJogador){
    console.log ('você subiu demais o valor')
}

if (numeroSecreto > palpiteJogador){
    console.log ('você desceu demais o valor')
}