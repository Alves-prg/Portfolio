// ===== Menu hambúrguer (celular) =====
const menuBtn = document.querySelector('#menu-btn');
const nav = document.querySelector('.nav');

menuBtn.addEventListener('click', () => {
    const aberto = nav.classList.toggle('aberto');
    menuBtn.setAttribute('aria-expanded', aberto);
    menuBtn.querySelector('i').className = aberto ? 'bx bx-x' : 'bx bx-menu';
});

function fecharMenu() {
    nav.classList.remove('aberto');
    menuBtn.setAttribute('aria-expanded', false);
    menuBtn.querySelector('i').className = 'bx bx-menu';
}

// Fecha o menu ao clicar em um link
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', fecharMenu));

// Fecha o menu com a tecla Esc ou ao clicar fora dele
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fecharMenu();
});

document.addEventListener('click', (e) => {
    if (nav.classList.contains('aberto') && !e.target.closest('header')) fecharMenu();
});

// ===== Destaca no menu a seção visível =====
const secoes = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav a');

// Em vez de exigir 50% da seção na tela (seções altas no celular nunca chegam a isso),
// considera ativa a seção que está cruzando a linha do meio da tela.
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            links.forEach(l => l.classList.toggle('ativo', l.getAttribute('href') === '#' + entrada.target.id));
        }
    });
}, { rootMargin: '-50% 0px -50% 0px' });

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
aviso.setAttribute('role', 'status'); // leitores de tela anunciam a mensagem
form.appendChild(aviso);

const botaoEnviar = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Sem serviço configurado no "action" do form, a mensagem não chegaria a lugar nenhum:
    // avisa a pessoa com honestidade e indica outro canal (sem apagar o que ela escreveu)
    // (getAttribute lê o valor escrito no HTML, ex: "#", e não a URL completa)
    if (!form.getAttribute('action').startsWith('https://')) {
        aviso.textContent = 'The contact form is not available yet. Please reach me on LinkedIn.';
        return;
    }

    botaoEnviar.disabled = true;
    botaoEnviar.textContent = 'Sending...';
    aviso.textContent = '';

    try {
        const resposta = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' }
        });

        if (!resposta.ok) throw new Error('Falha no envio');

        aviso.textContent = 'Thanks! Your message was sent. I will reply soon.';
        form.reset();
    } catch {
        aviso.textContent = 'Something went wrong. Please try again or reach me on LinkedIn.';
    } finally {
        botaoEnviar.disabled = false;
        botaoEnviar.textContent = 'Send Message';
    }
});
