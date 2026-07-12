document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");

    if (!loader) return;

    loader.innerHTML = `
        <div class="loader-wrapper">
            <h2 class="loader-title">
                Building Modern Experience...
            </h2>

            <p class="loader-subtitle">
                Initializing Portfolio
            </p>

            <div class="loader-line"></div>
        </div>
    `;

    const KEY = "portfolio-loader-shown";

    function hideLoader() {
        loader.classList.add("hide");

        setTimeout(() => {
            loader.remove();
        }, 900);
    }

    if (!sessionStorage.getItem(KEY)) {
        sessionStorage.setItem(KEY, "true");
        setTimeout(hideLoader, 1800);
    } else {
        setTimeout(hideLoader, 300);
    }
});

window.addEventListener("load", () => {
    document.body.classList.add("page-loaded");
});