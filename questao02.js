const readline = require('readline');
const rl  = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Insira a primeira nota: ', function(nota1){
    rl.question('Insira a segunda nota: ', function(nota2){
        rl.question('Insira a terceira nota: ', function(nota3){
            let pNota = parseFloat(nota1);
            let sNota = parseFloat(nota2);
            let tNota = parseFloat(nota3);
            let media = (pNota + sNota + tNota)/3;
            rl.close();
            if(media >= 7){
                console.log('Aprovado! Média: ' + media);
            } else if(media < 7 && media > 4){
                console.log('Em exame. Média: ' + media);
            } else {
                console.log('Reprovado. Média: ' + media);
            }
        })
    })
})