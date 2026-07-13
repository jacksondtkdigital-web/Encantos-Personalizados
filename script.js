// ================================
// ENCANTO PERSONALIZADOS
// ================================

// BOTÃO VOLTAR AO TOPO

const topo = document.getElementById("topo");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        topo.style.display = "block";
    } else {
        topo.style.display = "none";
    }

});

topo.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// ANIMAÇÃO DOS CARDS

const elementos = document.querySelectorAll(
".card, .vantagem, .depoimento, .pergunta, .passos div"
);

const aparecer = () => {

    elementos.forEach(el => {

        const topoElemento = el.getBoundingClientRect().top;

        if (topoElemento < window.innerHeight - 80) {

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

};

window.addEventListener("scroll", aparecer);

aparecer();

// GALERIA COM ZOOM

const imagens = document.querySelectorAll(".galeria-grid img");

imagens.forEach(img => {

    img.addEventListener("click", () => {

        const fundo = document.createElement("div");

        fundo.style.position = "fixed";
        fundo.style.top = "0";
        fundo.style.left = "0";
        fundo.style.width = "100%";
        fundo.style.height = "100%";
        fundo.style.background = "rgba(0,0,0,.8)";
        fundo.style.display = "flex";
        fundo.style.alignItems = "center";
        fundo.style.justifyContent = "center";
        fundo.style.zIndex = "99999";

        const foto = document.createElement("img");

        foto.src = img.src;

        foto.style.maxWidth = "90%";
        foto.style.maxHeight = "90%";
        foto.style.borderRadius = "20px";
        foto.style.boxShadow = "0 0 40px rgba(255,255,255,.3)";

        fundo.appendChild(foto);

        document.body.appendChild(fundo);

        fundo.addEventListener("click", () => {

            fundo.remove();

        });

    });

});

// EFEITO NOS BOTÕES

const botoes = document.querySelectorAll("a");

botoes.forEach(botao => {

    botao.addEventListener("mouseenter", () => {

        botao.style.transition = ".3s";

    });

});

// MENSAGEM NO CONSOLE

console.log("Encanto Personalizados - Site carregado com sucesso!");