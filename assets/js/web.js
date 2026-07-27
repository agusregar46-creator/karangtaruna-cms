// ===========================================
// WEB.JS
// ===========================================

document.addEventListener("DOMContentLoaded",()=>{

    loadSetting();

    loadDashboard();

    loadProgram();
    loadProgramPublic();

    loadBerita();
    loadBeritaPublic();

    loadAgenda();
    loadAgendaPublic();

    loadGaleri();
    loadGaleriPublic();

    loadPengurusPublic();

    loadKontak();

});
// ==========================================
// LOAD SETTING
// ==========================================

async function loadSetting(){

    try{

        const res=await fetch(API_URL+"?action=getSetting");

        const data=await res.json();

        if(document.getElementById("namaWebsite"))
            document.getElementById("namaWebsite").innerHTML=data.nama_website;

        if(document.getElementById("heroTitle"))
            document.getElementById("heroTitle").innerHTML=data.nama_website;

        if(document.getElementById("logo"))
            document.getElementById("logo").src=data.logo;

        if(document.getElementById("footer"))
            document.getElementById("footer").innerHTML=data.footer;

        if(document.getElementById("heroSub"))
            document.getElementById("heroSub").innerHTML=data.alamat;

        if(document.getElementById("waButton")){

            let nomor=(data.telepon || "").replace(/\D/g,'');

            if(nomor.startsWith("0")){

                nomor="62"+nomor.substring(1);

            }

            document.getElementById("waButton").href=
            "https://wa.me/"+nomor;

        }

    }catch(err){

        console.log(err);

    }

}
// ===========================================
// DASHBOARD
// ===========================================

async function loadDashboard(){

    try{

        const res = await fetch(API_URL + "?action=dashboard");

        const data = await res.json();

        if(document.getElementById("jumlahPengurus"))
            document.getElementById("jumlahPengurus").innerHTML=data.pengurus;

        if(document.getElementById("jumlahProgram"))
            document.getElementById("jumlahProgram").innerHTML=data.program;

        if(document.getElementById("jumlahBerita"))
            document.getElementById("jumlahBerita").innerHTML=data.berita;

        if(document.getElementById("jumlahAgenda"))
            document.getElementById("jumlahAgenda").innerHTML=data.agenda;

    }catch(err){

        console.log(err);

    }

}

// ==========================================
// LOAD PROGRAM
// ==========================================

async function loadProgram(){

    const container = document.getElementById("programHome");

    if(!container) return;

    try{

        const res = await fetch(API_URL + "?action=getProgram");
        const data = await res.json();

        container.innerHTML = "";

        data.slice(0,3).forEach(item=>{

            container.innerHTML += `

            <div class="col-md-4 mb-4">

                <div class="card shadow h-100">

                    <div class="card-body">

                        <h5>${item.nama}</h5>

                        <span class="badge bg-success">

                            ${item.divisi}

                        </span>

                        <p class="mt-3">

                            ${item.deskripsi}

                        </p>

                    </div>

                </div>

            </div>

            `;

        });

    }catch(err){

        console.error(err);

    }

}

// ==========================================
// LOAD BERITA
// ==========================================

async function loadBerita(){

    const container = document.getElementById("beritaHome");

    if(!container) return;

    try{

        const res = await fetch(API_URL + "?action=getBerita");
        const data = await res.json();

        container.innerHTML="";

        data.slice(0,3).forEach(item=>{

            container.innerHTML += `

            <div class="col-md-4 mb-4">

                <div class="card shadow h-100">

                    <img
                    src="${item.gambar}"
                    class="card-img-top"
                    style="height:220px;object-fit:cover;">

                    <div class="card-body">

                        <h5>

                            ${item.judul}

                        </h5>

                        <small class="text-muted">

                            ${item.tanggal}

                        </small>

                    </div>

                </div>

            </div>

            `;

        });

    }catch(err){

        console.error(err);

    }

}

// ==========================================
// LOAD AGENDA
// ==========================================

async function loadAgenda(){

    const container = document.getElementById("agendaHome");

    if(!container) return;

    try{

        const res = await fetch(API_URL + "?action=getAgenda");
        const data = await res.json();

        container.innerHTML="";

        data.slice(0,3).forEach(item=>{

            container.innerHTML += `

            <div class="col-md-4 mb-4">

                <div class="card shadow h-100">

                    <div class="card-body">

                        <h5>${item.nama}</h5>

                        <p>

                        <i class="fas fa-calendar"></i>

                        ${item.tanggal}

                        </p>

                        <p>

                        <i class="fas fa-clock"></i>

                        ${item.jam}

                        </p>

                        <p>

                        <i class="fas fa-map-marker-alt"></i>

                        ${item.lokasi}

                        </p>

                    </div>

                </div>

            </div>

            `;

        });

    }catch(err){

        console.error(err);

    }

}

// ==========================================
// LOAD GALERI
// ==========================================

async function loadGaleri(){

    const container=document.getElementById("galeriHome");

    if(!container) return;

    try{

        const res=await fetch(API_URL+"?action=getGaleri");

        const data=await res.json();

        container.innerHTML="";

        data.slice(0,6).forEach(item=>{

            container.innerHTML += `

            <div class="col-md-4 mb-4">

                <img
                src="${item.foto}"
                class="img-fluid rounded shadow"
                style="height:250px;width:100%;object-fit:cover;">

            </div>

            `;

        });

    }catch(err){

        console.error(err);

    }

}

// ===========================================
// LOAD PENGURUS
// ===========================================

async function loadPengurusPublic() {

    const container = document.getElementById("pengurusList");

    if (!container) return;

    try {

        const res = await fetch(API_URL + "?action=getPengurus");
        const data = await res.json();

        console.log(data);

        container.innerHTML = "";

        if (data.length === 0) {

            container.innerHTML = `
                <div class="col-12 text-center">
                    Belum ada data pengurus
                </div>
            `;
            return;
        }

        data.forEach((item, index) => {

            const foto = item.foto && item.foto !== ""
                ? item.foto
                : "assets/img/user.png";

            const ig = item.instagram || "";
            const fb = item.facebook || "";
            const wa = item.whatsapp || "";

            container.innerHTML += `

            <div class="col-lg-3 col-md-4 col-sm-6 mb-4" data-aos="fade-up" data-aos-delay="${index * 100}">

                <div class="card shadow text-center h-100">

                    <div class="card-body">

                        <img
                            src="${foto}"
                            class="foto-pengurus mb-3">

                        <h5>${item.nama}</h5>

                        <p class="text-success fw-bold">
                            ${item.jabatan}
                        </p>

                        <div class="mt-3">

                            ${ig ? `
                            <a href="${ig}" target="_blank" class="btn btn-outline-danger btn-sm">
                                <i class="fab fa-instagram"></i>
                            </a>` : ""}

                            ${fb ? `
                            <a href="${fb}" target="_blank" class="btn btn-outline-primary btn-sm">
                                <i class="fab fa-facebook"></i>
                            </a>` : ""}

                            ${wa ? `
                            <a href="https://wa.me/${wa.replace(/\D/g,'')}" target="_blank" class="btn btn-outline-success btn-sm">
                                <i class="fab fa-whatsapp"></i>
                            </a>` : ""}

                        </div>

                    </div>

                </div>

            </div>
            `;
        });

    } catch (err) {

        console.error(err);

    }

}

// =========================================
// PROGRAM PUBLIK
// =========================================

async function loadProgramPublic(){

    const container=document.getElementById("programList");

    if(!container) return;

    try{

        const res=await fetch(API_URL+"?action=getProgram");

        const data=await res.json();

        container.innerHTML="";

        if(data.length===0){

            container.innerHTML=`
            <div class="col-12 text-center">
                Belum ada program.
            </div>`;

            return;

        }

        data.forEach((item,index)=>{

            container.innerHTML+=`

            <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="${index*100}">

                <div class="card shadow h-100">

                    <div class="card-body">

                        <h4>

                            ${item.nama}

                        </h4>

                        <div class="mb-3">

                            <span class="badge bg-success">

                                ${item.divisi}

                            </span>

                            <span class="badge bg-primary">

                                ${item.status}

                            </span>

                        </div>

                        <p>

                            ${item.deskripsi}

                        </p>

                    </div>

                </div>

            </div>

            `;

        });

    }catch(err){

        console.log(err);

    }

}

document.addEventListener("keyup",(e)=>{

    if(e.target.id==="searchProgram"){

        const key=e.target.value.toLowerCase();

        document.querySelectorAll("#programList .card").forEach(card=>{

            card.parentElement.style.display=

            card.innerText.toLowerCase().includes(key)

            ? ""

            : "none";

        });

    }

});

// ===========================================
// BERITA PUBLIK
// ===========================================

async function loadBeritaPublic(){

    const container=document.getElementById("beritaList");

    if(!container) return;

    try{

        const res=await fetch(API_URL+"?action=getBerita");

        const data=await res.json();

        container.innerHTML="";

        if(data.length===0){

            container.innerHTML=`
            <div class="col-12 text-center">
                Belum ada berita.
            </div>`;

            return;

        }

        data.forEach((item,index)=>{

            container.innerHTML+=`

            <div class="col-lg-4 col-md-6 mb-4"
                 data-aos="fade-up"
                 data-aos-delay="${index*100}">

                <div class="card shadow h-100">

                    <img
                    src="${item.gambar || 'assets/img/noimage.jpg'}"
                    class="card-img-top"
                    style="height:220px;object-fit:cover;">

                    <div class="card-body">

                        <small class="text-muted">

                            <i class="fas fa-calendar"></i>

                            ${item.tanggal}

                        </small>

                        <h5 class="mt-2">

                            ${item.judul}

                        </h5>

                        <p>

                            ${item.isi.substring(0,120)}...

                        </p>

                        <a
                        href="berita-detail.html?id=${item.id}"
                        class="btn btn-success">

                        Baca Selengkapnya

                        </a>

                    </div>

                </div>

            </div>

            `;

        });

    }catch(err){

        console.log(err);

    }

}

document.addEventListener("keyup",(e)=>{

    if(e.target.id==="searchBerita"){

        const key=e.target.value.toLowerCase();

        document.querySelectorAll("#beritaList .card").forEach(card=>{

            card.parentElement.style.display=

            card.innerText.toLowerCase().includes(key)

            ? ""

            : "none";

        });

    }

});

// ===========================================
// AGENDA PUBLIK
// ===========================================

async function loadAgendaPublic(){

    const container=document.getElementById("agendaList");

    if(!container) return;

    try{

        const res=await fetch(API_URL+"?action=getAgenda");

        const data=await res.json();

        container.innerHTML="";

        if(!Array.isArray(data) || data.length===0){

            container.innerHTML=`
            <div class="col-12 text-center">

                Belum ada agenda.

            </div>`;

            return;

        }

        data.forEach((item,index)=>{

            container.innerHTML+=`

            <div class="col-lg-4 col-md-6 mb-4"
                 data-aos="fade-up"
                 data-aos-delay="${index*100}">

                <div class="card shadow h-100">

                    <img
                    src="${item.poster || 'assets/img/noimage.jpg'}"
                    class="card-img-top"
                    style="height:220px;object-fit:cover;">

                    <div class="card-body">

                        <h5>${item.nama}</h5>

                        <p>

                        <i class="fas fa-calendar text-success"></i>

                        ${item.tanggal}

                        </p>

                        <p>

                        <i class="fas fa-clock text-primary"></i>

                        ${item.jam}

                        </p>

                        <p>

                        <i class="fas fa-map-marker-alt text-danger"></i>

                        ${item.lokasi}

                        </p>

                        <p>

                        ${(item.deskripsi || "").substring(0,100)}...

                        </p>

                        <a
                        href="agenda-detail.html?id=${item.id}"
                        class="btn btn-success">

                        Detail

                        </a>

                    </div>

                </div>

            </div>

            `;

        });

    }catch(err){

        console.error(err);

    }

}

document.addEventListener("keyup",(e)=>{

    if(e.target.id==="searchAgenda"){

        const key=e.target.value.toLowerCase();

        document.querySelectorAll("#agendaList .card").forEach(card=>{

            card.parentElement.style.display=

            card.innerText.toLowerCase().includes(key)

            ? ""

            : "none";

        });

    }

});

// ===========================================
// GALERI PUBLIK
// ===========================================

async function loadGaleriPublic(){

    const container=document.getElementById("galeriList");

    if(!container) return;

    try{

        const res=await fetch(API_URL+"?action=getGaleri");

        const data=await res.json();

        container.innerHTML="";

        if(!Array.isArray(data) || data.length===0){

            container.innerHTML=`
            <div class="col-12 text-center">

                Belum ada foto.

            </div>`;

            return;

        }

        data.forEach((item,index)=>{

            container.innerHTML+=`

            <div class="col-lg-4 col-md-6 mb-4"
                 data-aos="zoom-in"
                 data-aos-delay="${index*100}">

                <div class="card shadow h-100">

                    <img

                    src="${item.foto}"

                    class="card-img-top"

                    style="height:250px;object-fit:cover;cursor:pointer"

                    onclick="previewGaleri(
                        '${item.foto}',
                        '${item.judul}',
                        '${item.keterangan}'
                    )">

                    <div class="card-body">

                        <h5>

                            ${item.judul}

                        </h5>

                        <p>

                            ${item.keterangan}

                        </p>

                    </div>

                </div>

            </div>

            `;

        });

    }catch(err){

        console.log(err);

    }

}

function previewGaleri(foto,judul,keterangan){

    document.getElementById("previewImage").src=foto;

    document.getElementById("previewTitle").innerHTML=judul;

    document.getElementById("previewDesc").innerHTML=keterangan;

    new bootstrap.Modal(

        document.getElementById("previewModal")

    ).show();

}

document.addEventListener("keyup",(e)=>{

    if(e.target.id==="searchGaleri"){

        const key=e.target.value.toLowerCase();

        document.querySelectorAll("#galeriList .card").forEach(card=>{

            card.parentElement.style.display=

            card.innerText.toLowerCase().includes(key)

            ? ""

            : "none";

        });

    }

});

// ===================================
// KONTAK
// ===================================

async function loadKontak(){

    if(!document.getElementById("alamat")) return;

    try{

        const res=await fetch(API_URL+"?action=getSetting");

        const data=await res.json();

        document.getElementById("alamat").innerHTML=data.alamat || "-";

        document.getElementById("telepon").innerHTML=data.telepon || "-";

        document.getElementById("email").innerHTML=data.email || "-";

        document.getElementById("footer").innerHTML=data.footer || "";

        document.getElementById("ig").href=data.instagram || "#";

        document.getElementById("fb").href=data.facebook || "#";

        document.getElementById("mapsContainer").innerHTML=`

        <iframe

        src="${data.maps}"

        width="100%"

        height="400"

        style="border:0"

        loading="lazy"

        allowfullscreen>

        </iframe>

        `;

    }catch(err){

        console.log(err);

    }

}