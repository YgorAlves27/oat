function gerar(){
    var num = Number(document.getElementById('num').value)
    var result = document.getElementById('result')
    result.value = "";

    let i = 1
    while (i <=10){
        result.value += `${num} x ${i} = ${num * i}\n`;
        i++
    }
}