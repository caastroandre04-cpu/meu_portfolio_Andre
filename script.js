const formulario = document.querySelector('#meu-formulario');

function validarFormulario(event) {
    event.preventDefault();

    const nome = document.querySelector('#nome').value.trim();
    const email = document.querySelector('#email').value.trim();
    const mensagem = document.querySelector('#mensagem').value.trim();

    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos do formulário.');
    } else {
        alert('Mensagem enviada com sucesso!');
        formulario.reset();
    }
}

if (formulario) {
    formulario.addEventListener('submit', validarFormulario);
}

const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

if (toggleBtn) {
    toggleBtn.textContent = "☀️";

    toggleBtn.addEventListener("click", () => {
        body.classList.toggle("light-theme");

        if (body.classList.contains("light-theme")) {
            toggleBtn.textContent = "🌙";
        } else {
            toggleBtn.textContent = "☀️";
        }
    });
}

const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

if (menuToggle && menu) {
    // abrir/fechar menu
    menuToggle.addEventListener("click", () => {
        menu.classList.toggle("active");
    });

    // fechar ao clicar nos links
    const linksMenu = document.querySelectorAll("#menu a");

    linksMenu.forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
        });
    });
}

const projetos = [
    {
        titulo: "Projeto 1: Site de Portfólio",
        descricao: "Desenvolvimento de um site institucional para uma oficina de motos, utilizando HTML, CSS e JavaScript, com foco em design responsivo e experiência do usuário.",
        link: ""
    },
    {
        titulo: "Projeto 2: Aplicativo de Tarefas",
        descricao: "Aplicativo mobile desenvolvido com React Native para organização de tarefas diárias, incluindo funcionalidades como criação de tarefas e lembretes com alarmes programados.",
        link: ""
    },
    {
        titulo: "Projeto 3: Site para Provedor de Internet",
        descricao: "Criação de um site para uma empresa local provedora de internet, utilizando HTML, CSS e JavaScript, com apresentação de serviços, planos e informações de contato.",
        link: ""
    }
]

function renderizarProjetos() {
    const container = document.querySelector('.projetos-container');

    if (!container) return;

    container.innerHTML = "";

    projetos.forEach(projeto => {
        const cardHTML = `
            <article class="card-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <a href="${projeto.link}" target="_blank">Ver Projeto no GitHub</a>
            </article>
        `;
        container.innerHTML += cardHTML;
    });
}

renderizarProjetos();
