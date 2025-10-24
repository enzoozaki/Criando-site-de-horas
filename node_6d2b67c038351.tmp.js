function carregar () {
let mensagem = document.getElementById ('mensagem')
let img = document.getElementById('imagem')
let data = new Date ()
let hora = data.getHours()
mensagem.innerHTML = `Agora são ${hora} horas.`
if (hora >= 0 && hora < 12) { // Bom dia!
    img.src = 'manha.jpg'

} else if (hora >= 12 && hora < 18) { //Boa Tarde!
    img.src = 'tarde.jpg'

} else {
    //Boa noite!
    img.src = 'noite.jpg'
}
}