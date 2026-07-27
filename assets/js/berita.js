let editRow = null;

// ============================
// LOAD DATA BERITA
// ============================

async function loadBerita() {

    try {

        const res = await fetch(API_URL + "?action=getBerita");
        const data = await res.json();

        const tbody = document.getElementById("beritaTable");
        tbody.innerHTML = "";

        if (data.length === 0) {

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
                            item.gambar
                            ? `<img src="${item.gambar}" width="80" class="rounded">`
                            : "-"
                        }
                    </td>

                    <td>${item.judul}</td>

                    <td>${item.tanggal}</td>

                    <td>

                        <button
                            class="btn btn-warning btn-sm"
                            onclick='bukaEdit(${item.row}, ${JSON.stringify(item)})'>

                            <i class="fas fa-edit"></i>

                        </button>

                        <button
                            class="btn btn-danger btn-sm"
                            onclick="hapusBerita(${item.row})">

                            <i class="fas fa-trash"></i>

                        </button>

                    </td>

                </tr>
            `;

        });

    } catch (err) {

        console.error(err);

    }

}

// ============================
// BUKA EDIT
// ============================

function bukaEdit(row, item){

    editRow = row;

    document.getElementById("judul").value = item.judul;
    document.getElementById("isi").value = item.isi;
    document.getElementById("gambar").value = item.gambar;
    document.getElementById("tanggal").value = item.tanggal;

    new bootstrap.Modal(
        document.getElementById("modalBerita")
    ).show();

}

// ============================
// SIMPAN
// ============================

async function simpanBerita(){

    if(editRow !== null){
        return updateBerita();
    }

    const url =
        API_URL +
        "?action=addBerita" +
        "&judul=" + encodeURIComponent(document.getElementById("judul").value) +
        "&isi=" + encodeURIComponent(document.getElementById("isi").value) +
        "&gambar=" + encodeURIComponent(document.getElementById("gambar").value) +
        "&tanggal=" + encodeURIComponent(document.getElementById("tanggal").value);

    const res = await fetch(url);

    const hasil = await res.json();

    if(hasil.status){

        alert("Berita berhasil ditambahkan");

        bersihkanForm();

        bootstrap.Modal.getInstance(
            document.getElementById("modalBerita")
        ).hide();

        loadBerita();

    }else{

        alert(hasil.message);

    }

}

// ============================
// UPDATE
// ============================

async function updateBerita(){

    const url =
        API_URL +
        "?action=editBerita" +
        "&row=" + editRow +
        "&judul=" + encodeURIComponent(document.getElementById("judul").value) +
        "&isi=" + encodeURIComponent(document.getElementById("isi").value) +
        "&gambar=" + encodeURIComponent(document.getElementById("gambar").value) +
        "&tanggal=" + encodeURIComponent(document.getElementById("tanggal").value);

    const res = await fetch(url);

    const hasil = await res.json();

    if(hasil.status){

        alert("Berita berhasil diubah");

        editRow = null;

        bersihkanForm();

        bootstrap.Modal.getInstance(
            document.getElementById("modalBerita")
        ).hide();

        loadBerita();

    }

}

// ============================
// HAPUS
// ============================

async function hapusBerita(row){

    if(!confirm("Yakin ingin menghapus berita ini?")){
        return;
    }

    const res = await fetch(
        API_URL + "?action=hapusBerita&row=" + row
    );

    const hasil = await res.json();

    if(hasil.status){

        alert("Berita berhasil dihapus");

        loadBerita();

    }

}

// ============================
// RESET FORM
// ============================

function bersihkanForm(){

    editRow = null;

    document.getElementById("judul").value = "";
    document.getElementById("isi").value = "";
    document.getElementById("gambar").value = "";
    document.getElementById("tanggal").value = "";

}

// ============================

loadBerita();