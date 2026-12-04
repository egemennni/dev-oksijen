
const translations = {
    tr: {
        home: "Ana Sayfa",
        about: "Hakkımda",
        projects: "Projeler",
        music: "Favori Şarkım",

        welcome: "DİJİTAL DÜNYAMA HOŞ GELDİN",
        role: "GELİŞTİRİCİ / ÜRETİCİ",
        description: "Fikirleri projelere, hayalleri gerçeğe dönüştürüyorum.",
        explore: "Projelerimi keşfet ↗",
        know: "Beni tanı",

        aboutLabel: "// 01 — HAKKIMDA",
        aboutTitle: "Ben <span>Oksijen.</span>",
        aboutText: "Merhabalar, ben Egemen. 14 yaşında kendi çapında projeler geliştirmeye çalışan biriyim. Bugüne kadar kayda değer veya tam bitirdiğim bir projem yok. Fakat bence her başarısızlık bir başarıdır, değil mi?!",

        projectsLabel: "// 02 — PROJELERİM",
        projectsTitle: "Ürettiklerim<span>.</span>",
        projectName: "KAÇIŞ",
        projectStatus: "● Geliştiriliyor",
        projectDescription: "Arkadaş grupları için tasarlanan, gerçek dünyada oynanan özel bir kovalamaca oyunu. Oyuncular, belirlenen oyun alanında avcılar ve kaçanlar olarak mücadele eder.",
        projectFooter: "Kişisel Proje — 2026",
        projectProgress: "GELİŞTİRİLİYOR ↗",

        musicLabel: "// 03 — FAVORİ ŞARKIM",
        musicTitle: "En Sevdiğim <span>Şarkı.</span>",
        songEyebrow: "AKLIMDA TEKRAR TEKRAR ÇALAN",
        musicReasonLabel: "BU ŞARKI BENİM İÇİN",
        musicQuote: "“Eğer dalgaları aşamıyorsan belki de kendini akışa bırakmalısın.”",

        footer: "© 2026 dev.oksijen — Merakla tasarlandı."
    },

    en: {
        home: "Home",
        about: "About",
        projects: "Projects",
        music: "Favorite Song",

        welcome: "WELCOME TO MY DIGITAL WORLD",
        role: "DEVELOPER / CREATOR",
        description: "Turning ideas into projects and dreams into reality.",
        explore: "Explore my projects ↗",
        know: "Get to know me",

        aboutLabel: "// 01 — ABOUT ME",
        aboutTitle: "I'm <span>Oxygen.</span>",
        aboutText: "Hello, I'm Egemen. I'm 14 years old and I enjoy trying to develop my own projects. So far, I haven't completed a particularly remarkable project. But I believe every failure is a step toward success, don't you think?",

        projectsLabel: "// 02 — MY PROJECTS",
        projectsTitle: "What I've <span>Created.</span>",
        projectName: "KAÇIŞ",
        projectStatus: "● In Development",
        projectDescription: "A real-world chase game designed for groups of friends. Players compete as hunters and runners within a designated play area.",
        projectFooter: "Personal Project — 2026",
        projectProgress: "IN DEVELOPMENT ↗",

        musicLabel: "// 03 — MY FAVORITE SONG",
        musicTitle: "My Favorite <span>Song.</span>",
        songEyebrow: "PLAYING OVER AND OVER IN MY MIND",
        musicReasonLabel: "WHAT THIS SONG MEANS TO ME",
        musicQuote: "“If you can't overcome the waves, maybe you should let yourself go with the flow.”",

        footer: "© 2026 dev.oksijen — Designed with curiosity."
    }
};

let currentLanguage = "tr";

const languageBtn = document.getElementById("languageBtn");

function changeLanguage() {
    currentLanguage = currentLanguage === "tr" ? "en" : "tr";

    const t = translations[currentLanguage];

    document.querySelector('nav a[href="#home"]').textContent = t.home;
    document.querySelector('nav a[href="#about"]').textContent = t.about;
    document.querySelector('nav a[href="#projects"]').textContent = t.projects;
    document.querySelector('nav a[href="#music"]').textContent = t.music;

    document.querySelector(".welcome").textContent = t.welcome;
    document.querySelector(".hero h2").textContent = t.role;
    document.querySelector(".description").textContent = t.description;

    document.querySelector(".primary-btn").textContent = t.explore;
    document.querySelector(".secondary-btn").textContent = t.know;

    document.querySelector("#about .section-label").textContent = t.aboutLabel;
    document.querySelector("#about h2").innerHTML = t.aboutTitle;
    document.querySelector("#about > p:last-child").textContent = t.aboutText;

    document.querySelector("#projects .section-label").textContent = t.projectsLabel;
    document.querySelector("#projects h2").innerHTML = t.projectsTitle;

    document.querySelector(".project-featured h3").textContent = t.projectName;
    document.querySelector(".project-status").textContent = t.projectStatus;
    document.querySelector(".project-featured > p").textContent = t.projectDescription;

    const projectFooter = document.querySelectorAll(".project-footer span");
    projectFooter[0].textContent = t.projectFooter;
    projectFooter[1].textContent = t.projectProgress;

    document.querySelector("#music .section-label").textContent = t.musicLabel;
    document.querySelector("#music h2").innerHTML = t.musicTitle;
    document.querySelector(".song-eyebrow").textContent = t.songEyebrow;
    document.querySelector(".song-reason-label").textContent = t.musicReasonLabel;
    document.querySelector(".favorite-song-info blockquote").textContent = t.musicQuote;

    document.querySelector("footer p").textContent = t.footer;

    languageBtn.textContent = currentLanguage === "tr" ? "EN" : "TR";
}

languageBtn.addEventListener("click", changeLanguage);
