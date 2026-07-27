// ======================================
// program.js
// ======================================

let editRow = null;

// ======================================
// LOAD PROGRAM
// ======================================

async function loadProgram() {

    const tbody = document.getElementById("programTable");

    if (!tbody) return;

    try {

        const res = await fetch(API_URL + "?action=getProgram");
        const data = await res.json();

        tbody.innerHTML = "";

        document.getElementById("totalProgram").innerHTML = data.length;

        if (data.length === 0) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center">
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

                    <td>${item.nama}</td>

                    <td>${item.divisi}</td>

                    <td>${item.deskripsi}</td>

                    <td>

                        <span class="badge ${
                            item.status === "Aktif"
                            ? "bg-success"
                            : item.status === "Selesai"
                            ? "bg-primary"
                            : "bg-warning text-dark"
                        }">

                            ${item.status}

                        </span>

                    </td>

                    <td>

                        <button
                            class="btn btn-warning btn-sm"
                            onclick='bukaEdit(${item.row}, ${JSON.stringify(item)})'>

                            <i class="fas fa-edit"></i>

                        </button>

                        <button
                            class="btn btn-danger btn-sm"
                            onclick="hapusProgram(${item.row})">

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

    document.getElementById("nama").value = item.nama;
    document.getElementById("divisi").value = item.divisi;
    document.getElementById("deskripsi").value = item.deskripsi;
    document.getElementById("status").value = item.status;

    document.querySelector("#modalProgram .modal-title").innerHTML =
        "Edit Program";

    new bootstrap.Modal(
        document.getElementById("modalProgram")
    ).show();

}

// ======================================
// SIMPAN
// ======================================

async function simpanProgram() {

    if (editRow !== null) {

        return updateProgram();

    }

    const url =
        API_URL +
        "?action=addProgram" +
        "&nama=" + encodeURIComponent(document.getElementById("nama").value) +
        "&divisi=" + encodeURIComponent(document.getElementById("divisi").value) +
        "&deskripsi=" + encodeURIComponent(document.getElementById("deskripsi").value) +
        "&status=" + encodeURIComponent(document.getElementById("status").value);

    try {

        const res = await fetch(url);

        const hasil = await res.json();

        if (hasil.status) {

            alert("Program berhasil ditambahkan.");

            bersihkanForm();

            tutupModal();

            loadProgram();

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

async function updateProgram() {

    const url =
        API_URL +
        "?action=editProgram" +
        "&row=" + editRow +
        "&nama=" + encodeURIComponent(document.getElementById("nama").value) +
        "&divisi=" + encodeURIComponent(document.getElementById("divisi").value) +
        "&deskripsi=" + encodeURIComponent(document.getElementById("deskripsi").value) +
        "&status=" + encodeURIComponent(document.getElementById("status").value);

    try {

        const res = await fetch(url);

        const hasil = await res.json();

        if (hasil.status) {

            alert("Program berhasil diubah.");

            editRow = null;

            bersihkanForm();

            tutupModal();

            loadProgram();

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

async function hapusProgram(row) {

    if (!confirm("Yakin ingin menghapus program ini?")) return;

    try {

        const res = await fetch(
            API_URL + "?action=hapusProgram&row=" + row
        );

        const hasil = await res.json();

        if (hasil.status) {

            alert("Program berhasil dihapus.");

            loadProgram();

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
    document.getElementById("divisi").value = "";
    document.getElementById("deskripsi").value = "";
    document.getElementById("status").value = "Aktif";

    document.querySelector("#modalProgram .modal-title").innerHTML =
        "Tambah Program";

}

// ======================================
// TUTUP MODAL
// ======================================

function tutupModal() {

    const modal = bootstrap.Modal.getInstance(
        document.getElementById("modalProgram")
    );

    if (modal) {

        modal.hide();

    }

}