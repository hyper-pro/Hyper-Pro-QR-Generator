document.addEventListener('DOMContentLoaded', () => {

    // DOM Elements
    const dataInput = document.getElementById('qr-data');
    const dotsStyle = document.getElementById('dots-style');
    const cornersStyle = document.getElementById('corners-style');
    const colorDots = document.getElementById('color-dots');
    const colorBg = document.getElementById('color-bg');
    const logoUpload = document.getElementById('logo-upload');
    const removeLogoBtn = document.getElementById('remove-logo');
    const downloadBtn = document.getElementById('download-btn');
    const formatRadios = document.getElementsByName('format');

    // UI elements for color hex display
    const colorDotsVal = document.getElementById('color-dots-val');
    const colorBgVal = document.getElementById('color-bg-val');

    let uploadedLogo = null;

    // Initialize QR Code generator
    const qrCode = new QRCodeStyling({
        width: 300,
        height: 300,
        type: "svg",
        data: dataInput.value || "https://example.com",
        image: "",
        dotsOptions: {
            color: colorDots.value,
            type: dotsStyle.value
        },
        backgroundOptions: {
            color: colorBg.value,
        },
        imageOptions: {
            crossOrigin: "anonymous",
            margin: 10,
            imageSize: 0.4
        },
        cornersSquareOptions: {
            type: cornersStyle.value,
            color: colorDots.value
        },
        cornersDotOptions: {
            type: "dot",
            color: colorDots.value
        }
    });

    // Initial render
    qrCode.append(document.getElementById("qr-code"));

    // Function to update QR code based on settings
    function updateQR() {
        qrCode.update({
            data: dataInput.value,
            dotsOptions: {
                color: colorDots.value,
                type: dotsStyle.value
            },
            backgroundOptions: {
                color: colorBg.value,
            },
            cornersSquareOptions: {
                type: cornersStyle.value,
                color: colorDots.value
            },
            cornersDotOptions: {
                color: colorDots.value
            },
            image: uploadedLogo
        });
    }

    // Event Listeners for Updates
    dataInput.addEventListener('input', updateQR);
    dotsStyle.addEventListener('change', updateQR);
    cornersStyle.addEventListener('change', updateQR);
    
    colorDots.addEventListener('input', (e) => {
        colorDotsVal.textContent = e.target.value;
        updateQR();
    });

    colorBg.addEventListener('input', (e) => {
        colorBgVal.textContent = e.target.value;
        updateQR();
    });

    // Logo Upload Logic
    logoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            uploadedLogo = event.target.result;
            removeLogoBtn.style.display = 'block';
            updateQR();
        };
        reader.readAsDataURL(file);
    });

    // Remove Logo Logic
    removeLogoBtn.addEventListener('click', () => {
        uploadedLogo = null;
        logoUpload.value = ""; // clear file input
        removeLogoBtn.style.display = 'none';
        updateQR();
    });

    // Download Logic
    downloadBtn.addEventListener('click', () => {
        let selectedFormat = "png";
        
        // Find selected format
        for (const radio of formatRadios) {
            if (radio.checked) {
                selectedFormat = radio.value;
                break;
            }
        }

        qrCode.download({
            name: "hyper-pro-qr",
            extension: selectedFormat
        });
    });

});
