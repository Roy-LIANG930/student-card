(async function () {
  "use strict";

  // A fresh URL keeps GitHub Pages/browser caches from serving old card data.
  // Future details can still be updated by editing only config.js.
  try {
    await import(`./config.js?updated=${Date.now()}`);
  } catch {
    return;
  }

  const data = window.STUDENT_CARD_CONFIG;
  if (!data) return;

  const fields = {
    "academic-label": data.academicLabel,
    year: data.academicYear,
    "last-name": data.lastName,
    "first-name": data.firstName,
    "birth-date": data.birthDate,
    ine: data.ine,
    siscol: data.siscol,
    signatory: data.signatory,
    institution: data.institution,
    address: data.address,
    website: data.website
  };

  for (const [id, value] of Object.entries(fields)) {
    const element = document.getElementById(id);
    if (element) element.textContent = value ?? "";
  }

  const website = document.getElementById("website");
  if (website) website.href = data.websiteUrl || "https://www.cnam.fr/";

  function appendRotatedCrop(target, source) {
    if (!target || !source?.src || !source.crop) return;
    const { x, y, width, height, rotation } = source.crop;
    if (rotation !== -90) return;
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
      svg.setAttribute("viewBox", `0 0 ${height} ${width}`);
      svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
      svg.setAttribute("aria-hidden", "true");
      image.setAttribute("href", source.src);
      image.setAttribute("width", "1080");
      image.setAttribute("height", "1920");
      image.setAttribute("transform", `translate(${-y} ${x + width}) rotate(${rotation})`);
      svg.appendChild(image);
      target.appendChild(svg);
  }

  const photoFrame = document.getElementById("photo-frame");
  const photo = data.photo;
  if (photoFrame && photo?.src) {
    if (photo.mode === "crop" && photo.crop) {
      // SVG 只显示原图中的证件照区域，不改动照片文件。
      appendRotatedCrop(photoFrame, photo);
    } else {
      const image = document.createElement("img");
      image.src = photo.src;
      image.alt = "";
      photoFrame.appendChild(image);
    }
  }

  const signature = document.getElementById("signature-ink");
  if (signature && data.signatureImage?.src) {
    if (data.signatureImage.crop) {
      appendRotatedCrop(signature, data.signatureImage);
    } else {
      const image = document.createElement("img");
      image.src = data.signatureImage.src;
      image.alt = "";
      signature.appendChild(image);
    }
  }

  document.getElementById("print-button")?.addEventListener("click", () => window.print());
})();
