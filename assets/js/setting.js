// ======================================
// setting.js
// ======================================

let settingData = {};

// ======================================
// LOAD SETTING
// ======================================

async function loadSetting() {

    try {

        const res = await fetch(API_URL + "?action=getSetting");

        const data = await res.json();

        settingData = data;

        document.getElementById("nama_website").value = data.nama_website || "";
        document.getElementById("logo").value = data.logo || "";
        document.getElementById("alamat").value = data.alamat || "";
        document.getElementById("telepon").value = data.telepon || "";
        document.getElementById("email").value = data.email || "";
        document.getElementById("instagram").value = data.instagram || "";
        document.getElementById("facebook").value = data.facebook || "";
        document.getElementById("youtube").value = data.youtube || "";
        document.getElementById("maps").value = data.maps || "";
        document.getElementById("footer").value = data.footer || "";

    } catch (err) {

        console.error(err);

        alert("Gagal mengambil setting website.");

    }

}

// ======================================
// SAVE SETTING
// ======================================

async function saveSetting() {

    const data = {

        nama_website: document.getElementById("nama_website").value,
        logo: document.getElementById("logo").value,
        alamat: document.getElementById("alamat").value,
        telepon: document.getElementById("telepon").value,
        email: document.getElementById("email").value,
        instagram: document.getElementById("instagram").value,
        facebook: document.getElementById("facebook").value,
        youtube: document.getElementById("youtube").value,
        maps: document.getElementById("maps").value,
        footer: document.getElementById("footer").value

    };

    try {

        for (const key in data) {

            const url =
                API_URL +
                "?action=saveSetting" +
                "&key=" + encodeURIComponent(key) +
                "&value=" + encodeURIComponent(data[key]);

            await fetch(url);

        }

        alert("Setting berhasil disimpan.");

    } catch (err) {

        console.error(err);

        alert("Gagal menyimpan setting.");

    }

}