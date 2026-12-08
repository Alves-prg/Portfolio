// ===== Menu hambúrguer (celular) =====
const menuBtn = document.querySelector('#menu-btn');
const nav = document.querySelector('.nav');

menuBtn.addEventListener('click', () => {
    const aberto = nav.classList.toggle('aberto');
    menuBtn.setAttribute('aria-expanded', aberto);
    menuBtn.querySelector('i').className = aberto ? 'bx bx-x' : 'bx bx-menu';
});

// Fecha o menu ao clicar em um link
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('aberto');
        menuBtn.setAttribute('aria-expanded', false);
        menuBtn.querySelector('i').className = 'bx bx-menu';
    });
});

// ===== Destaca no menu a seção visível =====
const secoes = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav a');

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            links.forEach(l => l.classList.toggle('ativo', l.getAttribute('href') === '#' + entrada.target.id));
        }
    });
}, { threshold: 0.5 });

secoes.forEach(secao => observador.observe(secao));

// ===== Botões "Read More": abrem e fecham o conteúdo extra =====
document.querySelectorAll('.btn-mais').forEach(botao => {
    const conteudo = document.getElementById(botao.getAttribute('aria-controls'));

    botao.addEventListener('click', () => {
        const aberto = conteudo.hidden;
        conteudo.hidden = !aberto;
        botao.setAttribute('aria-expanded', aberto);
        botao.textContent = aberto ? 'Read Less' : 'Read More';
    });
});

// ===== Botão de voltar ao topo =====
const topoBtn = document.querySelector('.topo-btn');

window.addEventListener('scroll', () => {
    topoBtn.classList.toggle('visivel', window.scrollY > 400);
}, { passive: true });

// ===== Animação dos elementos ao rolar a página =====
// Só anima se o usuário não pediu "menos movimento" no sistema
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const alvos = document.querySelectorAll(
        '.about-img, .about-content, .titulo-secao, .service-box, .portfolio-box, .contato form'
    );

    const revelador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                revelador.unobserve(entrada.target); // anima só uma vez
            }
        });
    }, { threshold: 0.15 });

    alvos.forEach(alvo => {
        // cards da mesma grade aparecem um depois do outro
        const irmaos = [...alvo.parentElement.children];
        if (alvo.matches('.service-box, .portfolio-box')) {
            alvo.style.animationDelay = `${irmaos.indexOf(alvo) * 0.15}s`;
        }
        alvo.classList.add('revelar');
        revelador.observe(alvo);
    });
}

// ===== Formulário de contato =====
const form = document.querySelector('.contato form');
const aviso = document.createElement('p');
aviso.className = 'form-aviso';
form.appendChild(aviso);

form.addEventListener('submit', (e) => {
    e.preventDefault(); // ainda sem back-end: apenas simula o envio
    aviso.textContent = 'Thanks! Your message was received.';
    form.reset();
});
