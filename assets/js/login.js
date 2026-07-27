// ======================================
// login.js
// ======================================

async function login() {

    const username = document.getElementById("username").value.trim();

    const password = document.getElementById("password").value.trim();

    if (!username || !password) {

        alert("Username dan Password wajib diisi.");

        return;

    }

    const hasil = await apiRequest("login", {

        username,
        password

    });

    if (hasil.status) {

        saveLogin({

            nama: hasil.nama,

            role: hasil.role

        });

        window.location.href = "dashboard.html";

    } else {

        alert(hasil.message);

    }

}