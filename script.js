const contents = {

    about: {
        title: "👤 About Me",
        html: `
            <p>
                سلام دوست عزیز 👋
            </p>

            <p>
                من محمد مهدی دقیقیان هستم؛ دانش‌آموخته کارشناسی علوم آزمایشگاهی
                از دانشگاه علوم پزشکی جندی‌شاپور اهواز و هم‌اکنون دانشجوی
                کارشناسی ارشد ویروس‌شناسی پزشکی دانشگاه علوم پزشکی جندی‌شاپور اهواز هستم.
            </p>

            <p>
                در این صفحه می‌تونی مطالب و منابع مرتبط با بیماری‌های ویروسی
                و سلامت جنسی رو مشاهده کنی.
            </p>

            <p>
                اگر سوالی درباره بیماری‌های ویروسی داری، می‌تونی از طریق
                بخش «ارتباط با من» با من در تماس باشی.
            </p>
        `
    },

    question: {
        title: "✉️ Personal Message",
        html: `
            <p>
                برای ارسال پیام شخصی یا پرسیدن سوال، از طریق Telegram
                با من در ارتباط باش.
            </p>

            <a class="site-link"
               href="https://t.me/poor_prognosis_mehdi"
               target="_blank"
               rel="noopener noreferrer">
                📱 ورود به Telegram
            </a>
        `
    },

    tests: {
        title: "🧪 STD Tests",
        html: `
            <h3>🔹 HPV</h3>
            <p>HPV DNA / PAP Smear</p>

            <h3>🔹 HIV</h3>
            <p>HIV Ag/Ab, P24 / HIV PCR / Western Blot</p>

            <h3>🔹 HBV</h3>
            <p>HBsAg / HBV DNA Test</p>
        `
    },

    sites: {
        title: "🌐 Trusted Medical Websites",
        html: `
            <a class="site-link"
               href="https://www.cdc.gov/std/"
               target="_blank"
               rel="noopener noreferrer">
                <span class="sticker">🦠</span> 🇺🇸 CDC — Centers for Disease Control and Prevention
            </a>

            <a class="site-link"
               href="https://www.who.int/health-topics/sexually-transmitted-infections"
               target="_blank"
               rel="noopener noreferrer">
                🌍 WHO — World Health Organization
            </a>

            <a class="site-link"
               href="https://www.mayoclinic.org/diseases-conditions/sexually-transmitted-diseases-stds/symptoms-causes/syc-20351240"
               target="_blank"
               rel="noopener noreferrer">
                🏥 Mayo Clinic
            </a>
        `
    }

};


function openModal(type) {

    const item = contents[type];

    if (!item) return;

    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalContent").innerHTML = item.html;

    document.getElementById("modal").classList.add("show");

    document.body.style.overflow = "hidden";
}


function closeModal() {

    document.getElementById("modal").classList.remove("show");

    document.body.style.overflow = "";
}


function closeOutside(event) {

    if (event.target.id === "modal") {
        closeModal();
    }
}


function openExternal(url) {

    window.open(url, "_blank", "noopener,noreferrer");

}


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeModal();
    }

});
