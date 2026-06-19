let contar = 1
document.getElementById('radio1').checked = true

setInterval(proximaImagem, 5000)

function proximaImagem() {
    contar ++
    if (contar > 4) {
        contar = 1
    }
    document.getElementById('radio' + contar).checked = true
}