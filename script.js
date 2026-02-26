let inputexto = document.querySelector(".input-texto")
let traduçãotexto = document.querySelector(".tradução")
let idioma = document.querySelector(".idioma")


async function traduzir() {
    let url = "https://api.mymemory.translated.net/get?q="
        + inputexto.value
        + "&langpair=pt-BR|"
        + idioma.value

    let resposta = await fetch(url)

    let dados = await resposta.json()

    traduçãotexto.textContent = dados.responseData.translatedText

    console.log(dados)
}

function ouvirvoz() {
    console.log("oi")
    let voz = window.webkitSpeechRecognition
    let reconhecimentovoz = new voz()
    reconhecimentovoz.lang = "pt-BR"
    reconhecimentovoz.oresult = (evento) => {
        console.log = (evento)
    let textotranscrição= evento.results[0][0].transcript
    console.log = (textotranscrição)
   traduzir()

}




    reconhecimentovoz.start()

}









