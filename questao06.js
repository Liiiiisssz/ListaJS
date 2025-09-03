const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Insira uma temperatura em celcius: ', function(temperatura){
    let resultado = (1.8 * temperatura) + 32;
    console.log('Fahrenheit: ' + resultado);
    rl.close();
})