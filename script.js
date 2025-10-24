function carregar () {
let mensagem = document.getElementById ('mensagem')
let img = document.getElementById('imagem')
let data = new Date ()
//let hora = data.getHours()
let hora = 22

mensagem.innerHTML = `Agora são ${hora} horas.`
if (hora >= 0 && hora < 12) { // Bom dia!
    img.src = 'manha.jpg'
    document.body.style.background = '#f1e044ff'
    mensagem.innerHTML = `Agora são ${hora} horas. Bom dia!`
    


} else if (hora >= 12 && hora < 18) { //Boa Tarde!
    img.src = 'tarde.jpg'
    document.body.style.background = '#d49139ff'
    mensagem.innerHTML = `Agora são ${hora} horas. Boa tarde!`

} else {
    //Boa noite!
    img.src = 'noite.jpg'
    document.body.style.background = '#22108dff'
    mensagem.innerHTML = `Agora são ${hora} horas. Boa Noite!`
}
}