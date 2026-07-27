let editRow = null;

// ============================
// LOAD DATA AGENDA
// ============================

async function loadAgenda() {

    try {

        const res = await fetch(API_URL + "?action=getAgenda");
        const data = await res.json();

        const tbody = document.getElementById("agendaTable");
        tbody.innerHTML = "";

        if (data.length === 0) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center">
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
                            item.poster
                            ? `<img src="${item.poster}" width="80" class="rounded">`
                            : "-"
                        }
                    </td>

                    <td>${item.nama}</td>

                    <td>${item.tanggal}</td>

                    <td>${item.jam}</td>

                    <td>${item.lokasi}</td>

                    <td>

                        <button
                            class="btn btn-warning btn-sm"
                            onclick='bukaEdit(${item.row}, ${JSON.stringify(item)})'>

                            <i class="fas fa-edit"></i>

                        </button>

                        <button
                            class="btn btn-danger btn-sm"
                            onclick="hapusAgenda(${item.row})">

                            <i class="fas fa-trash"></i>

                        </button>

                    </td>

                </tr>
            `;

        });

    } catch (err) {

        console.error(err);
        alert("Gagal mengambil data agenda.");

    }

}

// ============================
// BUKA EDIT
// ============================

function bukaEdit(row, item){

    editRow = row;

    document.getElementById("nama").value = item.nama;
    document.getElementById("tanggal").value = item.tanggal;
    document.getElementById("jam").value = item.jam;
    document.getElementById("lokasi").value = item.lokasi;
    document.getElementById("deskripsi").value = item.deskripsi;
    document.getElementById("poster").value = item.poster;

    const modal = new bootstrap.Modal(
        document.getElementById("modalAgenda")
    );

    modal.show();

}

// ============================
// SIMPAN AGENDA
// ============================

async function simpanAgenda(){

    if(editRow !== null){
        return updateAgenda();
    }

    const url =
        API_URL +
        "?action=addAgenda" +
        "&nama=" + encodeURIComponent(document.getElementById("nama").value) +
        "&tanggal=" + encodeURIComponent(document.getElementById("tanggal").value) +
        "&jam=" + encodeURIComponent(document.getElementById("jam").value) +
        "&lokasi=" + encodeURIComponent(document.getElementById("lokasi").value) +
        "&deskripsi=" + encodeURIComponent(document.getElementById("deskripsi").value) +
        "&poster=" + encodeURIComponent(document.getElementById("poster").value);

    try{

        const res = await fetch(url);
        const hasil = await res.json();

        if(hasil.status){

            alert("Agenda berhasil ditambahkan");

            bersihkanForm();

            bootstrap.Modal.getInstance(
                document.getElementById("modalAgenda")
            ).hide();

            loadAgenda();

        }else{

            alert(hasil.message);

        }

    }catch(err){

        console.error(err);
        alert("Gagal menyimpan agenda.");

    }

}

// ============================
// UPDATE AGENDA
// ============================

async function updateAgenda(){

    const url =
        API_URL +
        "?action=editAgenda" +
        "&row=" + editRow +
        "&nama=" + encodeURIComponent(document.getElementById("nama").value) +
        "&tanggal=" + encodeURIComponent(document.getElementById("tanggal").value) +
        "&jam=" + encodeURIComponent(document.getElementById("jam").value) +
        "&lokasi=" + encodeURIComponent(document.getElementById("lokasi").value) +
        "&deskripsi=" + encodeURIComponent(document.getElementById("deskripsi").value) +
        "&poster=" + encodeURIComponent(document.getElementById("poster").value);

    try{

        const res = await fetch(url);
        const hasil = await res.json();

        if(hasil.status){

            alert("Agenda berhasil diperbarui");

            editRow = null;

            bersihkanForm();

            bootstrap.Modal.getInstance(
                document.getElementById("modalAgenda")
            ).hide();

            loadAgenda();

        }else{

            alert(hasil.message);

        }

    }catch(err){

        console.error(err);
        alert("Gagal mengubah agenda.");

    }

}

// ============================
// HAPUS AGENDA
// ============================

async function hapusAgenda(row){

    if(!confirm("Yakin ingin menghapus agenda ini?")){
        return;
    }

    try{

        const res = await fetch(
            API_URL + "?action=hapusAgenda&row=" + row
        );

        const hasil = await res.json();

        if(hasil.status){

            alert("Agenda berhasil dihapus");

            loadAgenda();

        }else{

            alert(hasil.message);

        }

    }catch(err){

        console.error(err);
        alert("Gagal menghapus agenda.");

    }

}

// ============================
// BERSIHKAN FORM
// ============================

function bersihkanForm(){

    editRow = null;

    document.getElementById("nama").value = "";
    document.getElementById("tanggal").value = "";
    document.getElementById("jam").value = "";
    document.getElementById("lokasi").value = "";
    document.getElementById("deskripsi").value = "";
    document.getElementById("poster").value = "";

}

// ============================
// LOAD PERTAMA
// ============================

loadAgenda();