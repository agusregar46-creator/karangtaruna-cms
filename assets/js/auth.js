// ======================================
// auth.js
// ======================================

function isLogin() {

    return localStorage.getItem("login") === "true";

}

function getUser() {

    return JSON.parse(localStorage.getItem("user"));

}

function saveLogin(user) {

    localStorage.setItem("login", "true");

    localStorage.setItem("user", JSON.stringify(user));

}

function logout() {

    localStorage.removeItem("login");

    localStorage.removeItem("user");

    window.location.href = "../login.html";

}

function checkLogin() {

    if (!isLogin()) {

        window.location.href = "../login.html";

    }

}