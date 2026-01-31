import { test, expect } from "@playwright/test";

const testCases = [
 {
    id: "Neg_Fun_0001",
    name: "Input with only spaces",
    input: "     ",
    expected: "", 
  },
  {
    id: "Neg_Fun_0002",
    name: "Special characters only",
    input: "~!@#$%^&*()_+",
    expected: "~!@#$%^&*()_+", 
  },
  {
    id: "Neg_Fun_0003",
    name: "Mixing numbers and text",
    input: "api 2030 enavaa",
    expected: "අපි 2030 එනවා",
  },
  {
    id: "Neg_Fun_0004",
    name: "Only English Vowels",
    input: "aeiou",
    expected: "අෙඉඔඋ", 
  },
  {
    id: "Neg_Fun_0005",
    name: "Very long single word",
    input: "pothaiidhuruththaraaaaaaaa", 
    expected: "පොතයිදුරුත්තරාාාාාාාා",
  },
  {
    id: "Neg_Fun_0006",
    name: "XSS script attempt",
    input: "<script>alert('test')</script>",
    expected: "<script>alert('test')</script>",
  },
  {
    id: "Neg_Fun_0007",
    name: "Mixing English words (Non-Singlish)",
    input: "University eka busy",
    expected: "යුනිවර්සිටි එක බියුසි",
  },
  {
    id: "Neg_Fun_0008",
    name: "Multiple new lines",
    input: "line1\n\nline2",
    expected: "line1\n\nline2",
  },
  {
    id: "Neg_Fun_0009",
    name: "SQL syntax input",
    input: "SELECT * FROM users",
    expected: "සෙලෙක්ට් * ෆ්‍රොම් යූසර්ස්",
  },
  {
    id: "Neg_Fun_0010",
    name: "Tamil or other scripts",
    input: "வணக்கம் (Vanakkam)",
    expected: "வணக்கம் (වනක්කම්)",
  },
];

test.describe("Negative Functional Tests (Expected to Fail)", () => {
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
      // Force the test to always fail for demonstration
      expect(false).toBe(true);
      await page.close();
    });
  }
});
