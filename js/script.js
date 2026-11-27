document.addEventListener("DOMContentLoaded", () => {
    const reveals = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        reveals.forEach((element) => observer.observe(element));
    } else {
        reveals.forEach((element) => element.classList.add("visible"));
    }

    const heartsContainer = document.getElementById("hearts");
    if (heartsContainer) {
        setInterval(() => {
            const heart = document.createElement("span");
            heart.className = "heart";
            heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.fontSize = `${12 + Math.random() * 18}px`;
            heart.style.animationDuration = `${4 + Math.random() * 4}s`;
            heartsContainer.appendChild(heart);
            heart.addEventListener("animationend", () => heart.remove());
        }, 450);
    }

    const music = document.getElementById("musica");
    const musicButton = document.getElementById("musicBtn");
    const musicStatus = document.getElementById("musicStatus");
    if (music && musicButton) {
        musicButton.addEventListener("click", async () => {
            if (music.paused) {
                await tocarMusica(true);
            } else {
                music.pause();
                atualizarControleMusica(false);
                if (musicStatus) musicStatus.textContent = "";
            }
        });

        music.addEventListener("error", () => {
            music.pause();
            atualizarControleMusica(false);
            if (musicStatus) musicStatus.textContent = "Não foi possível carregar a faixa. Confira css/assets/assetsmusiclisboa.mp3.";
        });
        music.addEventListener("ended", () => atualizarControleMusica(false));
        tocarMusica();
    }

    const envelope = document.getElementById("envelope");
    const openLetter = document.getElementById("openLetter");
    if (envelope && openLetter) {
        openLetter.addEventListener("click", () => {
            const isOpen = envelope.classList.toggle("open");
            openLetter.textContent = isOpen ? "Fechar minha carta ♡" : "Abrir minha carta ♡";
        });
    }

    const yesButton = document.getElementById("yesBtn");
    const thinkButton = document.getElementById("thinkBtn");
    const answer = document.getElementById("answer");
    if (yesButton && thinkButton && answer) {
        yesButton.addEventListener("click", () => {
            answer.textContent = "Eu sabia que você faria meu coração feliz! ♡";
            criarCelebracao(yesButton);
        });
        thinkButton.addEventListener("click", () => {
            answer.textContent = "Tudo bem, vamos conversar com calma ♡";
        });
    }
});

function atualizarControleMusica(tocando) {
    const musicButton = document.getElementById("musicBtn");
    if (!musicButton) return;

    musicButton.classList.toggle("is-playing", tocando);
    musicButton.textContent = tocando ? "❚❚" : "♫";
    musicButton.setAttribute("aria-label", tocando ? "Pausar Lisboa, de ANAVITÓRIA" : "Tocar Lisboa, de ANAVITÓRIA");
    musicButton.title = tocando ? "Pausar Lisboa — ANAVITÓRIA" : "Tocar Lisboa — ANAVITÓRIA";
}

async function tocarMusica(acaoDoUsuario = false) {
    const music = document.getElementById("musica");
    const musicStatus = document.getElementById("musicStatus");
    if (!music) return false;

    if (!music.currentSrc) {
        atualizarControleMusica(false);
        if (musicStatus) musicStatus.textContent = "Confira o arquivo css/assets/assetsmusiclisboa.mp3 para ouvir a música.";
        return false;
    }

    if (music.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) music.load();

    let timeoutId;
    try {
        await Promise.race([
            music.play(),
            new Promise((resolve, reject) => {
                timeoutId = window.setTimeout(() => reject(new Error("A reprodução demorou demais.")), 3000);
            })
        ]);
        if (music.networkState === 3 || !music.currentSrc) {
            throw new Error("A faixa não está disponível.");
        }
        atualizarControleMusica(true);
        if (musicStatus) musicStatus.textContent = "";
        return true;
    } catch (error) {
        atualizarControleMusica(false);
        if (musicStatus) {
            musicStatus.textContent = music.error || music.networkState === HTMLMediaElement.NETWORK_NO_SOURCE || !music.currentSrc
                ? "Não foi possível carregar a faixa. Confira css/assets/assetsmusiclisboa.mp3."
                : acaoDoUsuario
                    ? "Não foi possível iniciar. Confira css/assets/assetsmusiclisboa.mp3."
                    : "A reprodução automática foi bloqueada. Toque em ♫ para ouvir.";
        }
        return false;
    } finally {
        window.clearTimeout(timeoutId);
    }
}

function criarCelebracao(button) {
    const bounds = button.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;

    for (let index = 0; index < 24; index += 1) {
        const heart = document.createElement("span");
        heart.className = "celebration-heart";
        heart.textContent = index % 3 === 0 ? "♥" : "♡";
        heart.style.setProperty("--heart-x", `${centerX + (Math.random() - 0.5) * 90}px`);
        heart.style.setProperty("--heart-y", `${centerY}px`);
        heart.style.setProperty("--heart-drift", `${(Math.random() - 0.5) * 180}px`);
        heart.style.setProperty("--heart-size", `${14 + Math.random() * 18}px`);
        heart.style.setProperty("--heart-color", Math.random() > 0.5 ? "#c96f94" : "#9872bd");
        heart.addEventListener("animationend", () => heart.remove());
        document.body.appendChild(heart);
    }
}

function irPara(id) {
    tocarMusica(true);
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}