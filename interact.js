/* function enviarmensag(nome_produto) {
    
    const numero = ; // Adicionar número
    const mensagem = `Olá, gostaria de encomendar o {nome_produto}`;

    // Codificar mensagem para colocar na URL
    const textocodif = encodeencodeURIComponent(mensagem);

    const url = `https://wa.me{numero}?text=${textocodif}`;

    // Redirecionar 
    window.open(url, "_blank", "noopener,noreferrer");

}

const botoes = document.querySelectorAll('.btn-encomenda'); 

// Para cada botão em botões
botoes.forEach((botao) => {

    // Adicionar o evento de click
    botao.addEventListener('click', (event) => {

        event.preventDefault();

        div = botao.closest('.prodalta');

        const paragrafos = div.querySelectorAll(.subtextprodalt p)

        const nome_produto = paragrafos.innerText.trim()

        enviarmensag(nome_produto)

    })

});*/

const btn_catalogo = document.querySelector(".btn-amostra");

btn_catalogo.addEventListener('click', (event) => {

    event.preventDefault();

    // Adicionar URL catalogo
    window.location.href = "catalogo.html"


});

