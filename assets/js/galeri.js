let editRow = null;

// ============================
// LOAD DATA GALERI
// ============================

async function loadGaleri(){

    try{

        const res = await fetch(API_URL + "?action=getGaleri");
        const data = await res.json();

        const tbody = document.getElementById("galeriTable");

        tbody.innerHTML = "";

        document.getElementById("totalGaleri").innerHTML = data.length;

        if(data.length === 0){

            tbody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">
                    Belum ada data
                </td>
            </tr>`;

            return;

        }

        data.forEach((item,index)=>{

            tbody.innerHTML += `

            <tr>

                <td>${index+1}</td>

                <td>

                    ${
                        item.foto
                        ? `<img src="${item.foto}"
                            width="80"
                            class="rounded">`
                        : "-"
                    }

                </td>

                <td>${item.judul}</td>

                <td>${item.keterangan}</td>

                <td>

                    <button
                        class="btn btn-warning btn-sm"
                        onclick='bukaEdit(${item.row}, ${JSON.stringify(item)})'>

                        <i class="fas fa-edit"></i>

                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="hapusGaleri(${item.row})">

                        <i class="fas fa-trash"></i>

                    </button>

                </td>

            </tr>

            `;

        });

    }catch(err){

        console.error(err);
        alert("Gagal mengambil data galeri.");

    }

}

// ============================
// BUKA EDIT
// ============================

function bukaEdit(row,item){

    editRow = row;

    document.getElementById("judul").value = item.judul;
    document.getElementById("foto").value = item.foto;
    document.getElementById("keterangan").value = item.keterangan;

    if(typeof previewFoto==="function"){
        previewFoto();
    }

    const modal = new bootstrap.Modal(
        document.getElementById("modalGaleri")
    );

    modal.show();

}

// ============================
// SIMPAN GALERI
// ============================

async function simpanGaleri(){

    if(editRow!==null){

        return updateGaleri();

    }

    const url =
        API_URL +
        "?action=addGaleri" +
        "&judul=" + encodeURIComponent(document.getElementById("judul").value) +
        "&foto=" + encodeURIComponent(document.getElementById("foto").value) +
        "&keterangan=" + encodeURIComponent(document.getElementById("keterangan").value);

    try{

        const res = await fetch(url);

        const hasil = await res.json();

        if(hasil.status){

            alert("Galeri berhasil ditambahkan");

            bersihkanForm();

            bootstrap.Modal.getInstance(
                document.getElementById("modalGaleri")
            ).hide();

            loadGaleri();

        }else{

            alert(hasil.message);

        }

    }catch(err){

        console.error(err);
        alert("Gagal menyimpan data.");

    }

}

// ============================
// UPDATE GALERI
// ============================

async function updateGaleri(){

    const url =
        API_URL +
        "?action=editGaleri" +
        "&row=" + editRow +
        "&judul=" + encodeURIComponent(document.getElementById("judul").value) +
        "&foto=" + encodeURIComponent(document.getElementById("foto").value) +
        "&keterangan=" + encodeURIComponent(document.getElementById("keterangan").value);

    try{

        const res = await fetch(url);

        const hasil = await res.json();

        if(hasil.status){

            alert("Galeri berhasil diperbarui");

            editRow = null;

            bersihkanForm();

            bootstrap.Modal.getInstance(
                document.getElementById("modalGaleri")
            ).hide();

            loadGaleri();

        }else{

            alert(hasil.message);

        }

    }catch(err){

        console.error(err);
        alert("Gagal mengubah data.");

    }

}

// ============================
// HAPUS GALERI
// ============================

async function hapusGaleri(row){

    if(!confirm("Yakin ingin menghapus foto ini?")){

        return;

    }

    try{

        const res = await fetch(
            API_URL + "?action=hapusGaleri&row=" + row
        );

        const hasil = await res.json();

        if(hasil.status){

            alert("Galeri berhasil dihapus");

            loadGaleri();

        }else{

            alert(hasil.message);

        }

    }catch(err){

        console.error(err);
        alert("Gagal menghapus data.");

    }

}

// ============================
// BERSIHKAN FORM
// ============================

function bersihkanForm(){

    editRow = null;

    document.getElementById("judul").value = "";
    document.getElementById("foto").value = "";
    document.getElementById("keterangan").value = "";

    const img = document.getElementById("previewFoto");

    if(img){

        img.src = "";
        img.style.display = "none";

    }

}

// ============================
// LOAD PERTAMA
// ============================

if(document.getElementById("galeriTable")){

    loadGaleri();

}