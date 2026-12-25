
const form = document.getElementById("form-inp");
const input = document.getElementById("inp-link");

const qrSection = document.getElementById("qr-section");
const qrDiv = document.getElementById("qrcode");

const qrColor = document.getElementById("qr-color");
const bgColor = document.getElementById("bg-color");
const transparentBg = document.getElementById("transparent-bg");

const btnDownload = document.getElementById("btn-download");

let qrGenerated = false;


// QR Code Configuration

const qrCode = new QRCodeStyling({

    width: 1080,
    height: 1080,

    type: "canvas",
    margin: 20,

    data: "",

    dotsOptions: {
        color: "#000000",
        type: "rounded"
    },

    backgroundOptions: {
        color: "#ffffff"
    }

});


// Append QR code once

qrCode.append(qrDiv);


// Generate / Update QR Code

function generateQR() {

    const url = input.value.trim();

    if (!url) {
        return;
    }

    const backgroundColor = transparentBg.checked
        ? "rgba(0,0,0,0)"
        : bgColor.value;

    qrCode.update({

        data: url,

        dotsOptions: {
            color: qrColor.value,
            type: "rounded"
        },

        backgroundOptions: {
            color: backgroundColor
        }

    });

    qrSection.classList.remove("hidden");

    qrGenerated = true;

}


// Form Submit

form.addEventListener("submit", function(event) {

    event.preventDefault();

    generateQR();

});


// QR Color Change

qrColor.addEventListener("input", function() {

    if (qrGenerated) {
        generateQR();
    }

});


// Background Color Change

bgColor.addEventListener("input", function() {

    if (qrGenerated && !transparentBg.checked) {
        generateQR();
    }

});


// Transparent Background Toggle

transparentBg.addEventListener("change", function() {

    bgColor.disabled = transparentBg.checked;

    if (qrGenerated) {
        generateQR();
    }

});


// Download PNG

btnDownload.addEventListener("click", function() {

    if (!qrGenerated) {
        return;
    }

    qrCode.download({

        name: "qrGEN",
        extension: "png"

    });

});
