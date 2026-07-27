// =======================================
// upload.js
// Upload Helper
// =======================================

let uploadedImage = "";

/**
 * Preview gambar dari file lokal
 */
function previewUpload(inputId, imageId) {

    const input = document.getElementById(inputId);
    const image = document.getElementById(imageId);

    if (!input || !image) return;

    if (!input.files.length) {

        image.style.display = "none";
        image.src = "";

        return;

    }

    const reader = new FileReader();

    reader.onload = function (e) {

        image.src = e.target.result;
        image.style.display = "block";

    };

    reader.readAsDataURL(input.files[0]);

}

/**
 * Mengambil URL gambar yang sudah diupload
 */
function getUploadedImage() {

    return uploadedImage;

}

/**
 * Menyimpan URL gambar
 */
function setUploadedImage(url) {

    uploadedImage = url;

}

/**
 * Reset upload
 */
function resetUpload(imageId, inputId) {

    uploadedImage = "";

    const img = document.getElementById(imageId);
    const input = document.getElementById(inputId);

    if (img) {

        img.src = "";
        img.style.display = "none";

    }

    if (input) {

        input.value = "";

    }

}