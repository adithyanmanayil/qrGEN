```javascript
// QR Code instance

const qrCode = new QRCodeStyling({

    width: 1080,
    height: 1080,

    margin: 20,

    type: "png",

    data: "https://example.com",

    dotsOptions: {
        color: "#000000",
        type: "rounded"
    },

    backgroundOptions: {
        color: "#ffffff"
    }

});


// HTML elements

const form = document.getElementById("form-inp");

const input = document.getElementById("inp-link");

const qrSection = document.getElementById("qr-section");

const qrDiv = document.getElementById("qrcode");

const btnDownload = document.getElementById("btn-download");

const qrColor = document.getElementById("qr-color");

const bgColor = document.getElementById("bg-color");

const transparentBg = document.getElementById("transparent-bg");


// Track generated QR code

let qrGenerated = false;


// Append QR code once

qrCode.append(qrDiv);


// Generate QR code

function generateQR() {

    const url = input.value.trim();

    if (!url) return;

    const background = transparentBg.checked
        ? "rgba(0, 0, 0, 0)"
        : bgColor.value;

    qrCode.update({

        data: url,

        dotsOptions: {
            color: qrColor.value,
            type: "rounded"
        },

        backgroundOptions: {
            color: background
        }

    });

    qrSection.classList.remove("hidden");

    qrGenerated = true;

}


// Form submit

form.addEventListener("submit", function(e) {

    e.preventDefault();

    generateQR();

});


// QR foreground color

qrColor.addEventListener("input", function() {

    if (qrGenerated) {
        generateQR();
    }

});


// Background color

bgColor.addEventListener("input", function() {

    if (qrGenerated && !transparentBg.checked) {
        generateQR();
    }

});


// Transparent background

transparentBg.addEventListener("change", function() {

    bgColor.disabled = transparentBg.checked;

    if (qrGenerated) {
        generateQR();
    }

});


// Download PNG

btnDownload.addEventListener("click", function() {

    if (!qrGenerated) return;

    qrCode.download({

        name: "qrGEN",
        extension: "png"

    });

});
```
