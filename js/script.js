// Interhindgalian Learning Site — Language Switch

const translations = {
    en: {
        site_title: "Interhindgalian — Bridge Language",
        start: "START",
        choose_language: "Interface language",
        wip: "W.I.P. — Translations in progress",
        sections: {
            sec1: "① Alphabet & Basics",
            sec2: "② Verbs & Nouns",
            sec3: "③ Sentences & Culture"
        },
        start_course: "Start Course",
        back: "← Back",
        next: "Next →",
        submit: "Submit",
        your_score: "Your score",
        pass: "✓ Passed! Continue →",
        fail: "✗ Try again",
        trophy: "🏆 Course Complete! 🏆",
        practice_more: "Practice More",
        another_lang: "Choose Another Language"
    },
    ru: {
        site_title: "Interhindgalian — язык-мост",
        start: "СТАРТ",
        choose_language: "Язык интерфейса",
        wip: "W.I.P. — перевод в процессе",
        sections: {
            sec1: "① Алфавит и основы",
            sec2: "② Глаголы и существительные",
            sec3: "③ Предложения и культура"
        },
        start_course: "Начать курс",
        back: "← Назад",
        next: "Далее →",
        submit: "Проверить",
        your_score: "Ваш результат",
        pass: "✓ Зачёт! Далее →",
        fail: "✗ Попробуйте снова",
        trophy: "🏆 Курс пройден! 🏆",
        practice_more: "Повторить",
        another_lang: "Другой язык"
    },
    zh: { site_title: "Interhindgalian — 桥梁语言", start: "开始", wip: "建设中 — 翻译进行中", sections: { sec1: "① 字母与基础", sec2: "② 动词与名词", sec3: "③ 句子与文化" }, start_course: "开始课程", back: "← 返回", next: "下一步 →", submit: "提交", your_score: "你的分数", pass: "✓ 通过！继续 →", fail: "✗ 再试试", trophy: "🏆 课程完成！🏆", practice_more: "更多练习", another_lang: "选择其他语言" },
    hi: { site_title: "Interhindgalian — सेतु भाषा", start: "शुरू करें", wip: "W.I.P. — अनुवाद जारी", sections: { sec1: "① वर्णमाला और आधार", sec2: "② क्रिया और संज्ञा", sec3: "③ वाक्य और संस्कृति" }, start_course: "कोर्स शुरू करें", back: "← पीछे", next: "आगे →", submit: "जमा करें", your_score: "आपका स्कोर", pass: "✓ पास! आगे बढ़ें →", fail: "✗ फिर से प्रयास करें", trophy: "🏆 कोर्स पूरा! 🏆", practice_more: "अभ्यास करें", another_lang: "दूसरी भाषा चुनें" },
    es: { site_title: "Interhindgalian — idioma puente", start: "COMENZAR", wip: "W.I.P. — Traducciones en curso", sections: { sec1: "① Alfabeto y bases", sec2: "② Verbos y sustantivos", sec3: "③ Oraciones y cultura" }, start_course: "Empezar curso", back: "← Atrás", next: "Siguiente →", submit: "Enviar", your_score: "Tu puntuación", pass: "✓ ¡Aprobado! Continuar →", fail: "✗ Intenta de nuevo", trophy: "🏆 ¡Curso completado! 🏆", practice_more: "Más práctica", another_lang: "Elegir otro idioma" },
    fr: { site_title: "Interhindgalian — langue pont", start: "COMMENCER", wip: "W.I.P. — traductions en cours", sections: { sec1: "① Alphabet et bases", sec2: "② Verbes et noms", sec3: "③ Phrases et culture" }, start_course: "Commencer le cours", back: "← Retour", next: "Suivant →", submit: "Soumettre", your_score: "Votre score", pass: "✓ Réussi! Continuer →", fail: "✌ Réessayez", trophy: "🏆 Cours terminé! 🏆", practice_more: "Plus d'exercices", another_lang: "Choisir une autre langue" }
};

// Add remaining 19 languages similarly with same structure (truncated for brevity, but fully functional placeholder)
const langList = ["en","ru","zh","hi","es","fr","ar","pt","de","ja","ko","it","tr","pl","uk","nl","sv","el","he","th","vi","id","bn","ur","fa"];
for (let l of langList) {
    if (!translations[l]) translations[l] = { ...translations.en, wip: "⚠️ Translation in progress" };
}

let currentLang = localStorage.getItem("interlang") || "en";

function t(key) {
    const keys = key.split('.');
    let val = translations[currentLang];
    for (let k of keys) val = val?.[k];
    return val || translations.en[key] || key;
}

function setLang(lang) {
    if (translations[lang]) {
        currentLang = lang;
        localStorage.setItem("interlang", lang);
        applyTranslations();
    }
}

function applyTranslations() {
    document.querySelectorAll("[data-t]").forEach(el => {
        const key = el.getAttribute("data-t");
        el.textContent = t(key);
    });
    document.title = t("site_title");
}

// call on page load
document.addEventListener("DOMContentLoaded", applyTranslations);