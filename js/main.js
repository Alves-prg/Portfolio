// ===== Configuração geral =====
const raiz = document.documentElement;
// Respeita quem pediu "reduzir movimento" nas configurações do sistema
const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== Menu hambúrguer (celular) =====
const header = document.querySelector('header');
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

// Fecha o menu ao clicar em um link, com a tecla Esc ou ao clicar fora dele
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', fecharMenu));

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fecharMenu();
});

document.addEventListener('click', (e) => {
    if (nav.classList.contains('aberto') && !e.target.closest('header')) fecharMenu();
});

// ===== Destaca no menu a seção visível =====
// Considera ativa a seção que está cruzando a linha do meio da tela
const links = document.querySelectorAll('.nav a');

const observadorMenu = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            links.forEach(l => l.classList.toggle('ativo', l.getAttribute('href') === '#' + entrada.target.id));
        }
    });
}, { rootMargin: '-50% 0px -50% 0px' });

document.querySelectorAll('section[id]').forEach(secao => observadorMenu.observe(secao));

// ===== Rolagem: header, barra de progresso, botão de topo e parallax do fundo =====
const topoBtn = document.querySelector('.topo-btn');
let rolagemAgendada = false;

function atualizarRolagem() {
    const y = window.scrollY;
    const maximo = raiz.scrollHeight - window.innerHeight;

    raiz.style.setProperty('--progresso', maximo > 0 ? y / maximo : 0);
    if (!reduzMovimento) raiz.style.setProperty('--scroll', y);

    header.classList.toggle('rolado', y > 30);
    topoBtn.classList.toggle('visivel', y > 400);
    rolagemAgendada = false;
}

// requestAnimationFrame: atualiza no máximo uma vez por quadro (mais leve)
window.addEventListener('scroll', () => {
    if (!rolagemAgendada) {
        rolagemAgendada = true;
        requestAnimationFrame(atualizarRolagem);
    }
}, { passive: true });

atualizarRolagem();

// ===== Luz que segue o mouse (grade do fundo e brilho dentro dos cards) =====
if (!reduzMovimento && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
        raiz.style.setProperty('--mx', `${e.clientX}px`);
        raiz.style.setProperty('--my', `${e.clientY}px`);
    }, { passive: true });

    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('pointermove', (e) => {
            const area = card.getBoundingClientRect();
            card.style.setProperty('--x', `${e.clientX - area.left}px`);
            card.style.setProperty('--y', `${e.clientY - area.top}px`);
        });
    });
}

// ===== Efeito de digitação na Home =====
const digitando = document.querySelector('.digitando');

if (digitando && !reduzMovimento) {
    const palavras = JSON.parse(digitando.dataset.palavras);
    let indice = 0;
    let letras = palavras[0].length; // começa com a primeira palavra completa
    let apagando = true;

    function passo() {
        const palavra = palavras[indice];
        letras += apagando ? -1 : 1;
        digitando.textContent = palavra.slice(0, letras);

        let espera = apagando ? 45 : 90;

        if (!apagando && letras === palavra.length) {
            apagando = true;   // terminou de escrever: espera e começa a apagar
            espera = 1800;
        } else if (apagando && letras === 0) {
            apagando = false;  // apagou tudo: passa para a próxima palavra
            indice = (indice + 1) % palavras.length;
            espera = 400;
        }

        setTimeout(passo, espera);
    }

    setTimeout(passo, 2200);
}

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

// ===== Animações ao rolar (elementos com data-revelar) =====
const revelaveis = document.querySelectorAll('[data-revelar]');

if (reduzMovimento || !('IntersectionObserver' in window)) {
    revelaveis.forEach(el => el.classList.add('visivel'));
} else {
    const revelador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                revelador.unobserve(entrada.target); // anima só uma vez
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revelaveis.forEach(el => {
        // cards da mesma grade aparecem um depois do outro
        if (el.matches('.service-box, .portfolio-box')) {
            const posicao = [...el.parentElement.children].indexOf(el);
            el.style.setProperty('--atraso', `${posicao * 0.15}s`);
        }
        revelador.observe(el);
    });
}

// ===== Formulário de contato =====
const form = document.querySelector('.contato form');
const botaoEnviar = form.querySelector('button[type="submit"]');
const textoBotao = botaoEnviar.querySelector('span');

const aviso = document.createElement('p');
aviso.className = 'form-aviso';
aviso.setAttribute('role', 'status'); // leitores de tela anunciam a mensagem
form.appendChild(aviso);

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
    textoBotao.textContent = 'Sending...';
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
        textoBotao.textContent = 'Send Message';
    }
});
