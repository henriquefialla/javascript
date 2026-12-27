function carregar () {
    let msg = window.document.getElementById('msg')
    let img = window.document.getElementById('imagem')
    let data = new Date()
    let hora = data.getHours()
    msg.innerHTML =  `agora sao ${hora} horas`
    if (hora >= 0 && hora <12) {
        img.src = 'imagens/manha.jpg'
    } else if (hora >= 12 && hora <=18){
        img.src = 'imagens/tarde.jpg'
    }
    else {
img.src = 'imagens/noite.jpg'

    }
}