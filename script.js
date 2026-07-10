
function calcular() {
    const opcao = Number(document.querySelector("#moedas").value)
    const quantia = Number(document.querySelector("#txt").value)
    const display = document.querySelector("#result")

    let novovalor

    switch(opcao){
        case 1:
            novovalor = quantia
            break;
        case 2:
            novovalor = quantia * 5.13
            break;
        case 3: 
            novovalor = quantia * 5.85
            break;
    }
    if(isNaN(quantia)){
        alert("Digite um número válido")
        return
    }

    display.value = novovalor
}