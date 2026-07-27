// =======================================
// helper.js
// Utility Functions
// =======================================

// Ambil element berdasarkan ID
function qs(id) {
    return document.getElementById(id);
}

// Ambil value dari input
function value(id) {
    return qs(id).value.trim();
}

// Set value input
function setValue(id, val) {
    qs(id).value = val;
}

// Bersihkan banyak input sekaligus
function clearInput(...ids) {

    ids.forEach(id => {

        if (qs(id)) {

            qs(id).value = "";

        }

    });

}

// Preview gambar dari URL
function previewImage(inputId, imageId) {

    const url = value(inputId);

    const img = qs(imageId);

    if (!img) return;

    if (url === "") {

        img.style.display = "none";
        img.src = "";

        return;

    }

    img.src = url;
    img.style.display = "block";

}

// Tutup modal Bootstrap
function closeModal(modalId) {

    const modal = bootstrap.Modal.getInstance(qs(modalId));

    if (modal) {

        modal.hide();

    }

}

// Buka modal Bootstrap
function openModal(modalId) {

    const modal = new bootstrap.Modal(qs(modalId));

    modal.show();

}

// Alert sederhana
function info(message) {

    alert(message);

}

// Konfirmasi
function confirmDelete(message = "Yakin ingin menghapus data?") {

    return confirm(message);

}