var idade = 67//A linha define a variável idade  67.
console.log(`Você tem ${idade} anos.`)//A linha exibe no console a mensagem "Você tem 67 anos." usando o valor da variável idade.
if (idade < 16) {
    console.log("Não vota.")
} else if (idade < 18 || idade > 65) {
        console.log("Voto opcional.")
    } else {
        
    }//O código verifica a idade e exibe uma mensagem sobre a obrigatoriedade ou opcionalidade do voto.