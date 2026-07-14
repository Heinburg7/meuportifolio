/*
Este arquivo controla os efeitos da página.
*/

// Seleciona o botão
const botao = document.getElementById("btnMensagem");

// Quando clicar...
botao.addEventListener("click", function(){

    alert("Obrigado pelo contato, logo vou responder.");

});

// Faz os cards aparecerem suavemente ao rolar a página
const cards = document.querySelectorAll(".card");

const aparecer = () =>{

    cards.forEach(card=>{

        const topo = card.getBoundingClientRect().top;

        if(topo < window.innerHeight - 100){

            card.style.opacity="1";

            card.style.transform="translateY(0)";

        }

    });

}

cards.forEach(card=>{

    card.style.opacity="0";

    card.style.transform="translateY(60px)";

    card.style.transition=".7s";

});

window.addEventListener("scroll", aparecer);

aparecer();