function carregar () {
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()

    msg.innerHTML = `Agora são ${hora} horas`
    if (hora >= 0 && hora < 12) {
        // BOM DIA
        img.src = '/aula12ex/imagens/fotomanha.jpg'
        document.body.style.background = '#AE80A5'
    } else if (hora >= 12 && hora <= 18) {
        // BOA TARDE
        img.src = '/aula12ex/imagens/fototarde.jpg'
        document.body.style.background = '#D5BB90'
    } else {
        // BOA NOITE
        img.src = '/aula12ex/imagens/fotonoite.jpg'
        document.body.style.background = '#17212A'
    }
}