import { test, expect } from "@playwright/test";

// Increase navigation timeout for all tests in this file
test.use({ navigationTimeout: 60000 });

const testCases = [
  {
    id: "Pos_Fun_0001",
    name: "Future tense",
    input:"mama iridhata kiyannam",
    expected:"මම ඉරිදාට කියන්නම්",
  },
  {
    id: "Pos_Fun_0002",
    name: "Simple chat",
    input: "kumakdha kiyannee?",
    expected: "",
  },
  {
    id: "Pos_Fun_0003",
    name: "Thanks phrase",
    input: "obata thuthi",
    expected: "ඔබට තුති",
  },
  {
    id: "Pos_Fun_0004",
    name: "Polite phrase",
    input: "karuNaakaralaa yatata yanna",
    expected: "කරුණාකරලා යටට යන්න",
  },
  {
    id: "Pos_Fun_0005",
    name: "Simple negative",
    input: "napuruyi",
    expected: "නපුරුයි",
  },
  {
    id: "Pos_Fun_0006",
    name: "Simple sentence",
    input: "mama nivasata yanavaa",
    expected: "මම නිවසට යනවා",
  },
  {
    id: "Pos_Fun_0007",
    name: "Imperative",
    input: "venasa dhakinna",
    expected: "වෙනස දකින්න",
  },
  {
    id: "Pos_Fun_0008",
    name: "Instruction sentence",
    input: "histhaen puravanna",
    expected: "හිස්තැන් පුරවන්න",
  },
  {
    id: "Pos_Fun_0009",
    name: "Request sentence",
    input: "mata thee tikak dhenna puLuvandha?",
    expected: "මට තේ ටිකක් දෙන්න පුළුවන්ද?",
  },
  {
    id: "Pos_Fun_0010",
    name: "Greeting phrase",
    input: "oyaa saniipendha?",
    expected: "ඔයා සනීපෙන්ද?",
  },
  {
    id: "Pos_Fun_0011",
    name: "Short request",
    input: "maava kadeeta ekkan yanna puluvandha?",
    expected: "මාව කඩේට එක්කන් යන්න පුලුවන්ද?",
  },
  {
    id: "Pos_Fun_0012",
    name: "Mixed-language input",
    input: "machan mata adha lunch ekak thiyenavaa",
    expected: "මචන් මට අද lunch එකක් තියෙනවා",
  },
  {
    id: "Pos_Fun_0013",
    name: "Negative sentence",
    input: "api vavannee nae",
    expected: "අපි වවන්නේ නැ",
  },
  {
    id: "Pos_Fun_0014",
    name: "Long sentence",
    input: "kamal adha lassana vidhihata naetuvaa",
    expected: "කමල් අද ලස්සන විදිහට නැටුවා",
  },
  {
    id: "Pos_Fun_0015",
    name: "Past tense",
    input: "mata unandhuvak thibbaa",
    expected: "මට උනන්දුවක් තිබ්බා",
  },
  {
    id: "Pos_Fun_0016",
    name: "Emotional phrase",
    input: "mata harima gaDHAyi",
    expected: "මට හරිම ගඳයි",
  },
  {
    id: "Pos_Fun_0017",
    name: "Advice sentence",
    input: "dhinapathaa udheeta aevidhinnaa",
    expected: "දිනපතා උදේට ඇවිදින්නා",
  },
  {
    id: "Pos_Fun_0018",
    name: "Motivation",
    input: "obata eya pahalata dhaemiya haekiyi",
    expected: "ඔබට එය පහලට දැමිය හැකියි",
  },
  {
    id: "Pos_Fun_0019",
    name: "Polite request",
    input: "karuNakaralaa arinna",
    expected: "කරුණකරලා අරින්න",
  },
  {
    id: "Pos_Fun_0020",
    name: "Simple answer",
    input: "narakayi",
    expected: "නරකයි",
  },
  {
    id: "Pos_Fun_0021",
    name: "Apology phrase",
    input: "mata kamaakaranna",
    expected: "මට කමාකරන්න",
  },
  {
    id: "Pos_Fun_0022",
    name: "Instruction sentence 2",
    input: "asaa liyanna",
    expected: "අසා ලියන්න",
  },
  {
    id: "Pos_Fun_0023",
    name: "Future tense 2",
    input: "mama labana sikuraadhaata kiyannam",
    expected: "මම ලබන සිකුරාදාට කියන්නම්",
  },
  {
    id: "Pos_Fun_0024",
    name: "Simple thanks",
    input: "thuthi",
    expected: "තුති",
  },
];


test.describe("Positive Functional Tests", () => {
  for (const tc of testCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/", {
        waitUntil: "networkidle",
      });
      const inputArea = page.getByPlaceholder("Input Your Singlish Text Here.");
      const inputSelector =
        'textarea[placeholder="Input Your Singlish Text Here."]';
      await page.fill(inputSelector, "");
      await inputArea.click();
      await inputArea.pressSequentially(tc.input, { delay: 35 });
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.dispatchEvent(
          new CompositionEvent("compositionend", {
            bubbles: true,
            cancelable: true,
            data: (el as HTMLTextAreaElement).value,
          }),
        );
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }, inputSelector);
      const outputBox = page.locator('.card:has-text("Sinhala") .bg-slate-50');
      await expect(outputBox).toContainText(tc.expected, { timeout: 10000 });
      const output = await outputBox.textContent();
      expect(output).toContain(tc.expected);
      await page.close();
    });
  }
});
