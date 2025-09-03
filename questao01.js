const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Insira um número: ', function(numero){
    let resultado = numero % 2 == 0 ? 'Número par' : 'Número impar';
    console.log(resultado);
    rl.close();
})