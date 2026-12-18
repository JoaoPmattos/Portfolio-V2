// =========================================================
// JavaScriptMain.js
// Lógica compartilhada por todas as páginas: tema (dark/light),
// idioma (PT/EN), estado ativo do menu e animação de entrada
// dos elementos com [data-reveal]. Cada página carrega este
// arquivo antes do seu próprio script, que cuida só do que é
// específico daquela página (typewriter, carrossel, modal...).
// =========================================================

const body = document.body;
const themeIcon = document.getElementById("theme-icon");
const darkModeBtn = document.querySelector(".darkmode");

// --- BOTÕES FLUTUANTES (todas as páginas) ---
// Criados aqui, antes da leitura dos textos .lang-en/.lang-pt,
// para que os rótulos também troquem de idioma.
const floatBox = document.createElement("div");
floatBox.className = "floating-buttons";
floatBox.innerHTML = `
    <button type="button" class="float-btn float-top" aria-label="Voltar ao topo">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span class="float-tip"><span class="lang-en">Back to top</span><span class="lang-pt" style="display: none;">Voltar ao topo</span></span>
    </button>
    <a class="float-btn float-linkedin" href="https://www.linkedin.com/in/joaopmattosdev/" target="_blank" rel="noopener" aria-label="LinkedIn">
        <img src="./icons/linkedin.svg" alt="" width="26" height="26">
        <span class="float-tip">LinkedIn</span>
    </a>
    <a class="float-btn float-whatsapp" href="https://wa.me/5516997639135" target="_blank" rel="noopener" aria-label="WhatsApp">
        <img src="./icons/whatsapp-branco.svg" alt="" width="30" height="30">
        <span class="float-tip">WhatsApp</span>
    </a>`;
body.appendChild(floatBox);

const floatTop = floatBox.querySelector(".float-top");
floatTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
function toggleFloatTop() {
    floatTop.classList.toggle("is-visible", window.scrollY > 400);
}
window.addEventListener("scroll", toggleFloatTop, { passive: true });
toggleFloatTop();

const langBtn = document.getElementById("lang-text");
const langToggleDiv = document.querySelector(".language-toggle");
const enTexts = document.querySelectorAll(".lang-en");
const ptTexts = document.querySelectorAll(".lang-pt");

const navLinks = document.querySelectorAll(".about .nav-item, .nome");

// --- TEMA ---
function initializeTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        body.classList.remove("dark-theme");
        body.classList.add("light-theme");
        themeIcon.src = "./icons/sun.svg";
    } else {
        body.classList.remove("light-theme");
        body.classList.add("dark-theme");
        themeIcon.src = "./icons/moon.svg";
        if (!savedTheme) localStorage.setItem("theme", "dark");
    }
}
initializeTheme();

darkModeBtn.addEventListener("click", () => {
    themeIcon.classList.remove("spin");
    void themeIcon.offsetWidth; // reinicia a animação
    themeIcon.classList.add("spin");

    if (body.classList.contains("dark-theme")) {
        body.classList.remove("dark-theme");
        body.classList.add("light-theme");
        themeIcon.src = "./icons/sun.svg";
        localStorage.setItem("theme", "light");
    } else {
        body.classList.remove("light-theme");
        body.classList.add("dark-theme");
        themeIcon.src = "./icons/moon.svg";
        localStorage.setItem("theme", "dark");
    }
});

// --- IDIOMA ---
function applyLanguage(lang) {
    const isPt = lang === "pt";
    document.documentElement.lang = isPt ? "pt-BR" : "en";
    langBtn.textContent = isPt ? "EN" : "BR";
    enTexts.forEach(el => el.style.display = isPt ? "none" : "");
    ptTexts.forEach(el => el.style.display = isPt ? "" : "none");
    floatTop.setAttribute("aria-label", isPt ? "Voltar ao topo" : "Back to top");
}

function initializeLanguage() {
    applyLanguage(localStorage.getItem("lang") === "pt" ? "pt" : "en");
}
initializeLanguage();

langToggleDiv.addEventListener("click", () => {
    const goingToPt = langBtn.textContent === "BR"; // mostrando BR = site em inglês, clique vai para PT
    applyLanguage(goingToPt ? "pt" : "en");
    localStorage.setItem("lang", goingToPt ? "pt" : "en");
    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: goingToPt ? "pt" : "en" } }));
});

// --- ESTADO ATIVO DO MENU (clique) ---
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(el => el.classList.remove("active"));
        link.classList.add("active");
    });
});

// --- ANIMAÇÃO DE ENTRADA (scroll reveal) ---
const revealTargets = document.querySelectorAll("[data-reveal]");
if (revealTargets.length) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealTargets.forEach(el => revealObserver.observe(el));
}
