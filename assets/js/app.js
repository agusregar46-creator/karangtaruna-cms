// =======================================
// app.js
// Application Controller
// =======================================

document.addEventListener("DOMContentLoaded", () => {

    initApp();

});

function initApp() {

    const page = getCurrentPage();

    console.log("Halaman :", page);

    switch (page) {

        case "dashboard":
            if (typeof loadDashboard === "function") {
                loadDashboard();
            }
            break;

        case "pengurus":
            if (typeof loadPengurus === "function") {
                loadPengurus();
            }
            break;

        case "berita":
            if (typeof loadBerita === "function") {
                loadBerita();
            }
            break;

        case "agenda":
            if (typeof loadAgenda === "function") {
                loadAgenda();
            }
            break;

        case "galeri":
            if (typeof loadGaleri === "function") {
                loadGaleri();
            }
            break;

        case "program":
            if (typeof loadProgram === "function") {
                loadProgram();
            }
            break;

        case "setting":
            if (typeof loadSetting === "function") {
                loadSetting();
            }
            break;

    }

}

function getCurrentPage() {

    const path = window.location.pathname;

    const file = path.substring(path.lastIndexOf("/") + 1);

    return file.replace(".html", "");

}