import { toPng } from "html-to-image";
import { PDFDocument, PageSizes, rgb } from "pdf-lib";

export async function saveAgreement(paper) {
  // Use the same print layout on phones and desktops, even mid-animation.
  const holder = document.createElement("div");
  holder.style.cssText = "position:fixed;top:0;left:-3000px;pointer-events:none";
  holder.setAttribute("aria-hidden", "true");
  const copy = paper.cloneNode(true);
  copy.classList.add("still", "printCopy");
  holder.append(copy);
  document.body.append(holder);
  try {
    await document.fonts.ready;
    const png = await toPng(copy, { pixelRatio: 3 });
    const pdf = await PDFDocument.create();
    pdf.setTitle("Contrato de amizade • 2027");
    const page = pdf.addPage(PageSizes.A4);
    const image = await pdf.embedPng(png);
    const { width, height } = page.getSize();
    const size = image.scaleToFit(width, height);
    page.drawRectangle({ width, height, color: rgb(245/255,233/255,209/255) });
    page.drawImage(image, { ...size, x: (width-size.width)/2, y: (height-size.height)/2 });
    const url = URL.createObjectURL(new Blob([await pdf.save()], { type: "application/pdf" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "contrato-de-amizade-2027.pdf";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } finally {
    holder.remove();
  }
}
