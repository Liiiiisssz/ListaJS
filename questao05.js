const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Insira um ano: ', function(ano){
    let resultado = ano % 4 == 0 ? 'Ano bissexto' : 'Ano não é bissexto';
    console.log(resultado);
    rl.close();
})