const CONFIG = {
    empresa: "Primo Tec Empilhadeiras",
    whatsappNumero: "5544988438014", // <-- TROQUE AQUI (ex: 5544984533328)
    mensagemPadrao: "Olá! Quero atendimento da Primo Tec Empilhadeiras.\n\n" +
        "• Cidade:\n• Quantas empilhadeiras:\n• Marca/modelo:\n• Elétrica ou combustão:\n• Defeito/Sintoma:\n\n" +
        "Pode me atender?",
};

function buildWhatsLink(message) {
    const base = `https://wa.me/${CONFIG.whatsappNumero}`;
    return `${base}?text=${encodeURIComponent(message)}`;
}

function setWhatsLinks() {
    const ids = [
        "btnWhatsTop", "btnWhatsHero", "btnWhatsCard", "btnWhatsServices",
        "btnWhatsPlan1", "btnWhatsPlan2", "btnWhatsPlan3", "btnWhatsProcess",
        "btnWhatsContact", "fabWhats", "btnWhatsMenu"
    ];
    const href = buildWhatsLink(CONFIG.mensagemPadrao);
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.href = href;
    });
}

function setYear() {
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
}

function initTheme() {
    const saved = localStorage.getItem("theme");
    if (saved) document.documentElement.setAttribute("data-theme", saved);

    const btn = document.getElementById("btnTheme");
    if (!btn) return;

    const update = () => {
        const t = document.documentElement.getAttribute("data-theme") || "dark";
        btn.textContent = t === "light" ? "🌙" : "☀️";
    };

    btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        const next = current === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
        update();
    });

    update();
}

function initMenu() {
    const btnBurger = document.getElementById("btnBurger");
    const btnClose = document.getElementById("btnCloseMenu");
    const menu = document.getElementById("mobileMenu");
    const links = document.querySelectorAll(".mobileLink");

    if (!btnBurger || !btnClose || !menu) return;

    const open = () => {
        menu.style.display = "block";
        btnBurger.setAttribute("aria-expanded", "true");
    };
    const close = () => {
        menu.style.display = "none";
        btnBurger.setAttribute("aria-expanded", "false");
    };

    btnBurger.addEventListener("click", open);
    btnClose.addEventListener("click", close);
    menu.addEventListener("click", (e) => { if (e.target === menu) close(); });
    links.forEach(a => a.addEventListener("click", close));
}

function initLeadForm() {
    const form = document.getElementById("formLead");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const data = new FormData(form);
        const nome = (data.get("nome") || "").toString().trim();
        const empresa = (data.get("empresa") || "").toString().trim();
        const fone = (data.get("fone") || "").toString().trim();
        const cidade = (data.get("cidade") || "").toString().trim();
        const tipo = (data.get("tipo") || "").toString().trim();
        const msg = (data.get("msg") || "").toString().trim();

        const text =
            `*${CONFIG.empresa} — Solicitação de Atendimento*\n\n` +
            `👤 *Nome:* ${nome}\n` +
            (empresa ? `🏢 *Empresa:* ${empresa}\n` : "") +
            `📞 *WhatsApp:* ${fone}\n` +
            (cidade ? `📍 *Cidade:* ${cidade}\n` : "") +
            `🛠️ *Tipo:* ${tipo}\n\n` +
            `📝 *Descrição:*\n${msg}\n\n` +
            `✅ Pode me passar disponibilidade e previsão de atendimento?`;

        window.open(buildWhatsLink(text), "_blank", "noopener");
    });
}

setWhatsLinks();
setYear();
initTheme();
initMenu();
initLeadForm();