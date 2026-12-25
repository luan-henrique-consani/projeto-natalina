const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const p = await browser.newPage();
    p.on("pageerror", console.error);
    for (const [width, height] of [
      [1300, 810],
      [390, 844],
      [320, 568],
    ]) {
      await p.setViewportSize({ width, height });
      await p.goto(process.env.TEST_URL || "http://127.0.0.1:" + (process.env.PORT || 3018));
      await p.waitForTimeout(800);
      await p.screenshot({
        path: process.env.TEMP + "/natal" + width + ".png",
      });
      assert.equal(
        await p.locator("meta[name=segredo]").getAttribute("content"),
        "Se você leu isso aqui é porque eu realmente gosto de você.",
      );
      assert(!(await p.innerText("body")).includes("realmente gosto"));
      await p.click('a[href="#recado"]');
      await p.click('a[href="#nome"]');
      for (const name of [
        "BRUNO Silva",
        "Dayane",
        "GuStAvO",
        "Lucas",
        "Hortência",
        "ORTENCIA",
        "hOrtEnCiA Silva",
        "Maria",
      ]) {
        await p.fill("input", name);
        await p.click(".open");
        await p.waitForSelector("#nome article", { timeout: 12000 });
        const text = await p.innerText("#nome");
        if (/^(bruno|dayane)/i.test(name)) {
          assert.match(text, /bruno/i.test(name) ? /Feliz Natal, pai!.*aqui com a gente/ : /vida longa e próspera/);
          assert.match(text, /te amo/i);
          assert.doesNotMatch(text, /contrato|aniversário/i);
          await p.click(".reset");
          continue;
        }
        assert.equal(text.includes("23 de maio"), /gustavo/i.test(name));
        assert.equal(text.includes("paga a prenda"), /gustavo/i.test(name));
        assert.equal(
          (await p.innerText("#nome")).includes("companhia. ❤️"),
          /ort/i.test(name),
        );
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        console.log(width, name, "ok");
        
        if (/ort/i.test(name)) {
          await p.click(".reset");
        } else {
          assert.equal(await p.innerText(".autograph"), name);
          const [file] = await Promise.all([
            p.waitForEvent("download", { timeout: 10000 }),
            p.click(".download"),
          ]);
          const pdf = require("node:fs").readFileSync(await file.path());
          if (process.env.PDF_PREVIEW && /gustavo/i.test(name))
            require("node:fs").writeFileSync(process.env.PDF_PREVIEW, pdf);
          assert.equal(pdf.subarray(0,4).toString(), "%PDF");
          assert.equal((await require("pdf-lib").PDFDocument.load(pdf)).getPageCount(),1);
          await p.click(".agreement .reset");
          assert.match(await p.innerText(".agreement"), /Pedido negado/);
          await p.reload();
          await p.waitForSelector("input:focus", {timeout:5000});
          assert.equal(await p.inputValue("input"), "");
          assert.equal(await p.locator(".agreement").count(),0);
          assert(await p.locator("input").evaluate(el => {
            const rect = el.getBoundingClientRect();
            return rect.top >= 0 && rect.bottom <= innerHeight;
          }));
        }
      }
    }
  } finally {
    await browser.close();
  }
})();

