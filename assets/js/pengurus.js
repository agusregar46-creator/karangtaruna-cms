// ======================================
// pengurus.js
// ======================================

let editRow = null;

// ======================================
// LOAD DATA
// ======================================

async function loadPengurus() {

    const tbody = document.getElementById("pengurusTable");

    if (!tbody) return;

    try {

        const res = await fetch(API_URL + "?action=getPengurus");
        const data = await res.json();

        tbody.innerHTML = "";

        if (!Array.isArray(data) || data.length === 0) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center">
                        Belum ada data
                    </td>
                </tr>
            `;

            return;

        }

        data.forEach((item, index) => {

            tbody.innerHTML += `

                <tr>

                    <td>${index + 1}</td>

                    <td>

                        ${
                            item.foto
                            ? `<img src="${item.foto}" width="60" class="rounded">`
                            : "-"
                        }

                    </td>

                    <td>${item.nama}</td>

                    <td>${item.jabatan}</td>

                    <td>

                        <button
                            class="btn btn-warning btn-sm"
                            onclick='bukaEdit(${item.row}, ${JSON.stringify(item)})'>

                            <i class="fas fa-edit"></i>

                        </button>

                        <button
                            class="btn btn-danger btn-sm"
                            onclick="hapusPengurus(${item.row})">

                            <i class="fas fa-trash"></i>

                        </button>

                    </td>

                </tr>

            `;

        });

    } catch (err) {

        console.error(err);

        alert("Gagal mengambil data.");

    }

}

// ======================================
// BUKA EDIT
// ======================================

function bukaEdit(row, item) {

    editRow = row;

    document.getElementById("nama").value = item.nama || "";
    document.getElementById("jabatan").value = item.jabatan || "";
    document.getElementById("foto").value = item.foto || "";
    document.getElementById("instagram").value = item.instagram || "";
    document.getElementById("facebook").value = item.facebook || "";
    document.getElementById("whatsapp").value = item.whatsapp || "";

    document.querySelector("#modalPengurus .modal-title").innerHTML =
        "Edit Pengurus";

    new bootstrap.Modal(
        document.getElementById("modalPengurus")
    ).show();

}

// ======================================
// SIMPAN
// ======================================

async function simpanPengurus() {

    if (editRow !== null) {

        return updatePengurus();

    }

    const url =
        API_URL +
        "?action=addPengurus" +
        "&nama=" + encodeURIComponent(document.getElementById("nama").value) +
        "&jabatan=" + encodeURIComponent(document.getElementById("jabatan").value) +
        "&foto=" + encodeURIComponent(document.getElementById("foto").value) +
        "&instagram=" + encodeURIComponent(document.getElementById("instagram").value) +
        "&facebook=" + encodeURIComponent(document.getElementById("facebook").value) +
        "&whatsapp=" + encodeURIComponent(document.getElementById("whatsapp").value);

    try {

        const res = await fetch(url);

        const hasil = await res.json();

        if (hasil.status) {

            alert("Pengurus berhasil ditambahkan.");

            tutupModal();

            bersihkanForm();

            loadPengurus();

        } else {

            alert(hasil.message);

        }

    } catch (err) {

        console.error(err);

        alert("Gagal menyimpan data.");

    }

}

// ======================================
// UPDATE
// ======================================

async function updatePengurus() {

    const url =
        API_URL +
        "?action=editPengurus" +
        "&row=" + editRow +
        "&nama=" + encodeURIComponent(document.getElementById("nama").value) +
        "&jabatan=" + encodeURIComponent(document.getElementById("jabatan").value) +
        "&foto=" + encodeURIComponent(document.getElementById("foto").value) +
        "&instagram=" + encodeURIComponent(document.getElementById("instagram").value) +
        "&facebook=" + encodeURIComponent(document.getElementById("facebook").value) +
        "&whatsapp=" + encodeURIComponent(document.getElementById("whatsapp").value);

    try {

        const res = await fetch(url);

        const hasil = await res.json();

        if (hasil.status) {

            alert("Data berhasil diubah.");

            editRow = null;

            tutupModal();

            bersihkanForm();

            loadPengurus();

        } else {

            alert(hasil.message);

        }

    } catch (err) {

        console.error(err);

        alert("Gagal mengubah data.");

    }

}

// ======================================
// HAPUS
// ======================================

async function hapusPengurus(row) {

    if (!confirm("Yakin ingin menghapus pengurus ini?")) return;

    try {

        const res = await fetch(

            API_URL +
            "?action=hapusPengurus&row=" + row

        );

        const hasil = await res.json();

        if (hasil.status) {

            alert("Data berhasil dihapus.");

            loadPengurus();

        } else {

            alert(hasil.message);

        }

    } catch (err) {

        console.error(err);

        alert("Gagal menghapus data.");

    }

}

// ======================================
// RESET FORM
// ======================================

function bersihkanForm() {

    editRow = null;

    document.getElementById("nama").value = "";
    document.getElementById("jabatan").value = "";
    document.getElementById("foto").value = "";
    document.getElementById("instagram").value = "";
    document.getElementById("facebook").value = "";
    document.getElementById("whatsapp").value = "";

    document.querySelector("#modalPengurus .modal-title").innerHTML =
        "Tambah Pengurus";

}

// ======================================
// TUTUP MODAL
// ======================================

function tutupModal() {

    const modal = bootstrap.Modal.getInstance(
        document.getElementById("modalPengurus")
    );

    if (modal) {

        modal.hide();

    }

}