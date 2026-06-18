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
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Typowe problemy i rozwiązania** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Timeouty, element not found, flaky tests, strict mode, auth, CI vs local. Przed napisaniem kodu odpowiedz na trzy pytania:

1. Co ma udowodnić ten test lub konfiguracja?
2. Jaki sygnał diagnostyczny otrzymam, gdy coś się zepsuje?
3. Który fragment powinien być współdzielony jako helper, fixture albo konwencja zespołowa?

### Proponowany workflow

1. **Arrange** – przygotuj dane, konfigurację i stan aplikacji. Nie ukrywaj istotnych założeń w losowych helperach.
2. **Act** – wykonaj jedną główną akcję lub jeden spójny przepływ użytkownika/API.
3. **Assert** – sprawdź efekt na poziomie widocznym dla użytkownika albo kontraktu systemu.
4. **Diagnose** – dodaj trace, screenshot, attachment, log lub nazwany \`test.step\`, aby awaria była zrozumiała bez lokalnego odtwarzania.
5. **Refactor** – po drugim podobnym scenariuszu wydziel helper; po trzecim rozważ fixture lub obiekt domenowy.

### Kryteria dobrej implementacji

- test ma nazwę opisującą zachowanie biznesowe, nie tylko kliknięcia,
- selektory są stabilne i preferują role/test id zamiast CSS zależnego od layoutu,
- asercje weryfikują rezultat, a nie szczegóły implementacyjne,
- dane testowe są izolowane i możliwe do posprzątania,
- błąd w CI daje wystarczająco informacji, żeby rozpocząć diagnozę bez zgadywania,
- konfiguracja jest jawna i możliwa do uruchomienia lokalnie oraz w pipeline.

### Checklist przed code review

- [ ] Czy test można uruchomić samodzielnie?
- [ ] Czy awaria wskazuje przyczynę, a nie tylko timeout?
- [ ] Czy usunięto \`test.only\`, sztuczne timeouty i debugowe logi?
- [ ] Czy przykład obejmuje scenariusz pozytywny oraz przynajmniej jeden negatywny?
- [ ] Czy nazwy helperów mówią językiem domeny, a nie językiem implementacji UI?
`,
    codeExamples: [`console.log("Count:", await page.locator(".item").count());
await page.screenshot({ path: "debug.png" });
page.on("console", msg => console.log("BROWSER:", msg.text()));`,
      "// Praktyczny szablon: Typowe problemy i rozwiązania\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Typowe problemy i rozwiązania', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Typowe problemy i rozwiązania', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Typowe problemy i rozwiązania\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{id:"ex-9-2-1",title:"Timeout fix",description:"Zdiagnozuj przyczynę."},{id:"ex-9-2-2",title:"Flaky test",description:"Znajdź race condition."},{id:"ex-9-2-3",title:"Strict mode",description:"Doprecyzuj selektor."},{id:"ex-9-2-4",title:"Auth issue",description:"storageState."},{id:"ex-9-2-5",title:"CI vs local",description:"Config per CI."},
      { id: "ex-9-2-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ], quiz: [{id:"q9-2-1",question:"Flaky test?",options:["Stabilny","Losowo failujący","Szybki","Wolny"],correctAnswer:1},{id:"q9-2-2",question:"Strict mode?",options:["Nic","Błąd gdy wiele elementów","Tryb","Plugin"],correctAnswer:1},{id:"q9-2-3",question:"CI vs local?",options:["To samo","Inne środowisko: headless, mniej RAM","Local lepszy","CI lepszy"],correctAnswer:1},
      { id: "q9-2-extra-4", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q9-2-extra-5", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Typowe problemy i rozwiązania?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
      { id: "q9-2-extra-6", question: "Kiedy warto wydzielić helper lub fixture?", options: ["Po każdym pojedynczym kliknięciu", "Gdy powtarza się intencja domenowa lub kosztowna konfiguracja", "Tylko po zakończeniu projektu", "Nigdy, bo testy powinny być długie"], correctAnswer: 1, explanation: "Abstrakcja ma ukrywać powtarzalną intencję, nie zaciemniać prosty scenariusz." },
    ],
    references: [{title:"Debugging Guide",url:"https://playwright.dev/docs/debug"}], tipsAndTricks: ["Promise.all z waitForURL + click to bezpieczny pattern.","storageState eliminuje problemy z auth.","Nie zwiększaj timeoutu bez diagnozy — znajdź root cause.",
      "Dla tematu 'Typowe problemy i rozwiązania' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{mistake:"waitForTimeout()",solution:"Antypattern — użyj właściwych waitów."},{mistake:"Zwiększanie timeoutu bez diagnozy",solution:"Znajdź przyczynę."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
