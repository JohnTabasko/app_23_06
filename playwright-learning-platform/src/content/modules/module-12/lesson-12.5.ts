import type { Lesson } from "../../../renderer/types";
export const lesson12_5: Lesson = {
  id: "12.5", moduleId: 12, title: "Antywzorce i typowe błędy", duration: "75 min",
  description: "Hardcoded waits, fragile selectors, test interdependence, God objects, test logic in POM",
  order: 5, difficulty: "intermediate",
  tags: ["anti-patterns","hardcoded-waits","fragile-selectors","god-object"],
  content: {
    objective: `Po ukonczeniu tej lekcji bedziesz umial: identyfikowac i naprawiac 5 najczestszych antywzorcow: hardcoded waits, fragile selectors, test interdependence, God objects, test logic in POM.`,
    theory: `# 12.5: Antywzorce i typowe błędy

## Anti-pattern #1: Hardcoded waits — NAJGORSZY

\`waitForTimeout(2000)\` to proszenie sie o flaky testy. Playwright ma wbudowany **auto-waiting** — automatycznie czeka na elementy przed kazda akcja.

\`\`\`typescript
// ❌ NIGDY! Test wolny i flaky
await page.waitForTimeout(2000);
// ✅ Playwright sam czeka az element bedzie gotowy
await page.getByTestId('submit-btn').click();
\`\`\`

## Anti-pattern #2: Fragile selectors

Selektory oparte na klasach CSS lub strukturze DOM psuja sie przy kazdej zmianie UI. Priorytet selektorow od najbardziej odpornych: data-testid > role > label > placeholder > text > CSS > XPath.

\`\`\`typescript
// ❌ Fragile — zmiana CSS/HTML psuje test
page.locator('.btn-primary-large-v2');
page.locator('div > div:nth-child(3) > span');
// ✅ Resilient — niezalezne od implementacji
page.getByTestId('submit-btn');
page.getByRole('button', { name: /submit/i });
\`\`\`

## Anti-pattern #3: Test interdependence

Testy zalezne od siebie nie moga byc uruchamiane rownolegle i failuja kaskadowo.

\`\`\`typescript
// ❌ Test B zalezy od danych Testu A
let userId: string;
test('A', async () => { userId = await createUser(); });
test('B', async () => { await deleteUser(userId); });
// ✅ Kazdy test tworzy wlasne dane
test('create', async () => { const id = await createUser(); await deleteUser(id); });
\`\`\`

## Anti-pattern #4: God Object

500+ linii, 50+ metod w jednej klasie. Rozwiazanie: podziel na mniejsze klasy wedlug odpowiedzialnosci.

## Anti-pattern #5: Test logic in POM

\`\`\`typescript
// ❌ Asercje w Page Object
class LoginPage { async loginAndVerify(e,p) { await this.login(e,p); expect(page).toHaveURL('/dash'); } }
// ✅ POM = akcje + gettery. Test = asercje.
class LoginPage { async login(e,p){} }
test('login',async()=>{await loginPage.login(...);await expect(page).toHaveURL('/dash');});
\`\`\``,
    codeExamples: [`// ❌ Anti-pattern
await page.waitForTimeout(2000);
// ✅ Fix — auto-waiting
await page.getByTestId('submit-btn').click();`],
    exercises: [
      { id: "ex-12-5-1", title: "Hardcoded waits", description: "Zamien waitForTimeout na auto-waiting." },
      { id: "ex-12-5-2", title: "Fragile selectors", description: "Zamien klasy CSS na data-testid." },
      { id: "ex-12-5-3", title: "Interdependence", description: "Izoluj testy." },
      { id: "ex-12-5-4", title: "God object", description: "Podziel na mniejsze klasy." },
      { id: "ex-12-5-5", title: "Test logic in POM", description: "Przenies asercje z POM do testow." }
    ],
    quiz: [
      { id: "q12-5-1", question: "Najgorszy antywzorzec?", options: ["Brak","waitForTimeout()","Fragile selector","God object"], correctAnswer: 1 },
      { id: "q12-5-2", question: "Fragile selector?", options: ["Nic","Latwo psujacy sie przy zmianach UI","Odporny","Plugin"], correctAnswer: 1 },
      { id: "q12-5-3", question: "Test interdependence?", options: ["Nic","Testy zalezne od siebie — nieparallelne i flaky","Niezalezne","Plugin"], correctAnswer: 1 },
      { id: "q12-5-4", question: "Gdzie powinny byc asercje?", options: ["W POM","W testach — POM tylko akcje i gettery","Wszedzie","Nigdzie"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Best Practices", url: "https://playwright.dev/docs/best-practices" }
    ],
    tipsAndTricks: [
      "Nigdy waitForTimeout() — to glowna przyczyna flaky i wolnych testow.",
      "Testy niezalezne = parallel safe = szybsze wykonanie.",
      "Asercje w testach, nie w POM — separacja odpowiedzialnosci.",
      "data-testid > role > label > placeholder > text > CSS > XPath."
    ],
    commonMistakes: [
      { mistake: "waitForTimeout dla pewnosci", solution: "To najgorszy mozliwy pattern. Jesli element nie jest gotowy — dowiedz sie DLACZEGO." },
      { mistake: "Asercje w POM", solution: "POM powinien dostarczac dane i akcje. Asercje to odpowiedzialnosc testu." }
    ]
  }
};
