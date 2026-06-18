import type { Lesson } from "../../../renderer/types";
export const lesson9_2: Lesson = {
  id: "9.2", moduleId: 9, title: "Typowe problemy i rozwiązania", duration: "120 min",
  description: "Timeouty, element not found, flaky tests, strict mode, auth, CI vs local", order: 2, difficulty: "intermediate",
  tags: ["troubleshooting","flaky","timeout","strict-mode","auth","CI"],
  content: {
    objective: `Po lekcji: diagnozujesz timeouty, element not found, flaky tests, strict mode, auth issues, CI differences.`,
    theory: `# 9.2: Typowe problemy i rozwiązania

## Timeout errors — dlaczego występują?

Timeout oznacza że Playwright czekał na element/akcję dłużej niż dozwolony czas. **Nie zawsze rozwiązaniem jest zwiększenie timeoutu** — często przyczyną jest to że element nie istnieje, jest w iframe, albo strona się nie załadowała.

\`\`\`typescript
// Diagnostyka: sprawdź czy element w ogóle istnieje
console.log("Element count:", await page.locator(".item").count()); // 0? → nie istnieje!
await page.screenshot({ path: "debug.png" }); // zobacz co jest na stronie
// Rozwiązanie: lepszy selektor (data-testid, getByRole)
\`\`\`

## Flaky tests — test raz przechodzi, raz nie

Flaky testy to największy wróg automatyzacji. Główne przyczyny:
1. **Race conditions** — click wywołuje nawigację, ale sprawdzenie URL jest za wcześnie
2. **Współdzielony stan** — test B polega na danych z testu A
3. **Losowe dane** — Faker.js bez seed()
4. **Zewnętrzne zależności** — API innych serwisów

\`\`\`typescript
// Fix race condition:
await Promise.all([page.waitForURL("**/next"), page.click("button")]);
// Fix losowych danych:
faker.seed(123);
\`\`\`

## Strict mode violations

Gdy selektor pasuje do WIELU elementów, Playwright rzuca błąd. To ochrona przed niejednoznacznością.

\`\`\`typescript
// ❌ Error: strict mode violation — wiele buttonów
await page.locator("button").click();
// ✅ Doprecyzuj:
await page.getByRole("button", { name: "Submit" }).click();
await page.locator("button").first().click();
\`\`\`

## Authentication issues

Token wygasł? Sesja stracona? Rozwiązanie: **storageState**.

\`\`\`typescript
// global-setup.ts — zaloguj raz, zapisz stan
await context.storageState({ path: "auth/state.json" });
// config: use: { storageState: "auth/state.json" } — wszystkie testy zalogowane!
\`\`\`

## CI vs local — dlaczego testy failują tylko w CI?

CI ma mniej RAM/CPU, inny OS, headless mode. Rozwiązanie: **osobna konfiguracja dla CI**.

\`\`\`typescript
const isCI = !!process.env.CI;
export default defineConfig({
  timeout: isCI ? 90000 : 30000,  // CI: 3x dłuższy timeout
  retries: isCI ? 3 : 0,
  workers: isCI ? 4 : 2,
});
\`\`\``,
    codeExamples: [`console.log("Count:", await page.locator(".item").count());
await page.screenshot({ path: "debug.png" });
page.on("console", msg => console.log("BROWSER:", msg.text()));`], exercises: [{id:"ex-9-2-1",title:"Timeout fix",description:"Zdiagnozuj przyczynę."},{id:"ex-9-2-2",title:"Flaky test",description:"Znajdź race condition."},{id:"ex-9-2-3",title:"Strict mode",description:"Doprecyzuj selektor."},{id:"ex-9-2-4",title:"Auth issue",description:"storageState."},{id:"ex-9-2-5",title:"CI vs local",description:"Config per CI."}], quiz: [{id:"q9-2-1",question:"Flaky test?",options:["Stabilny","Losowo failujący","Szybki","Wolny"],correctAnswer:1},{id:"q9-2-2",question:"Strict mode?",options:["Nic","Błąd gdy wiele elementów","Tryb","Plugin"],correctAnswer:1},{id:"q9-2-3",question:"CI vs local?",options:["To samo","Inne środowisko: headless, mniej RAM","Local lepszy","CI lepszy"],correctAnswer:1}],
    references: [{title:"Debugging Guide",url:"https://playwright.dev/docs/debug"}], tipsAndTricks: ["Promise.all z waitForURL + click to bezpieczny pattern.","storageState eliminuje problemy z auth.","Nie zwiększaj timeoutu bez diagnozy — znajdź root cause."], commonMistakes: [{mistake:"waitForTimeout()",solution:"Antypattern — użyj właściwych waitów."},{mistake:"Zwiększanie timeoutu bez diagnozy",solution:"Znajdź przyczynę."}],
  },
};
