const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  let totalSum = 0;

  for (let seed = 76; seed <= 85; seed++) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
    console.log(`Visiting ${url}`);
    
    await page.goto(url, { waitUntil: "networkidle" });

    // Wait for tables to load
    await page.waitForSelector("table");

    // Get all numbers from all table cells
    const numbers = await page.$$eval("table td", cells =>
      cells
        .map(td => parseFloat(td.innerText))
        .filter(num => !isNaN(num))
    );

    const pageSum = numbers.reduce((a, b) => a + b, 0);
    console.log(`Seed ${seed} sum: ${pageSum}`);

    totalSum += pageSum;
  }

  console.log("=================================");
  console.log("FINAL TOTAL:", totalSum);
  console.log("=================================");

  await browser.close();
})();