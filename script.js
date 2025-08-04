function downloadCertificate() {
  const name = document.getElementById("participantId").value.trim();

  if (!name) {
    alert("Please enter your name.");
    return;
  }

  // Hide form and show preview
  document.querySelector(".form-container").style.display = "none";
  document.getElementById("previewPage").style.display = "block";

  const canvas = document.getElementById("certificateCanvas");
  const ctx = canvas.getContext("2d");

  const customFont = new FontFace("AlexBrush", "url(fonts/AlexBrush-Regular.ttf)");

  customFont.load().then(function(loadedFont) {
    document.fonts.add(loadedFont);

    const certImg = new Image();
    certImg.src = "certificate.jpg";
    certImg.onload = () => {
      canvas.width = certImg.width;
      canvas.height = certImg.height;

      ctx.drawImage(certImg, 0, 0);

      ctx.font = "90px AlexBrush";
      ctx.fillStyle = "#000";
      ctx.textAlign = "center";
      ctx.fillText(name, canvas.width / 2 + 150, 800); // Adjust as per design

      // Setup PDF download
      document.getElementById("downloadBtn").onclick = () => {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
          orientation: 'landscape',
          unit: 'px',
          format: [canvas.width, canvas.height]
        });

        const imageData = canvas.toDataURL("image/jpeg", 1.0);
        pdf.addImage(imageData, 'JPEG', 0, 0, canvas.width, canvas.height);
        pdf.save(`vismayah_${name}.pdf`);
      };
    };
  }).catch(function(err) {
    console.error("Font load failed:", err);
    alert("Failed to load certificate font.");
  });
}
