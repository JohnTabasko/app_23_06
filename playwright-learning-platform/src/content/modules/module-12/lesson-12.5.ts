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
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Antywzorce i typowe błędy** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Hardcoded waits, fragile selectors, test interdependence, God objects, test logic in POM. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`// ❌ Anti-pattern
await page.waitForTimeout(2000);
// ✅ Fix — auto-waiting
await page.getByTestId('submit-btn').click();`,
      "// Praktyczny szablon: Antywzorce i typowe błędy\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Antywzorce i typowe błędy', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Antywzorce i typowe błędy', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Antywzorce i typowe błędy\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [
      { id: "ex-12-5-1", title: "Hardcoded waits", description: "Zamien waitForTimeout na auto-waiting." },
      { id: "ex-12-5-2", title: "Fragile selectors", description: "Zamien klasy CSS na data-testid." },
      { id: "ex-12-5-3", title: "Interdependence", description: "Izoluj testy." },
      { id: "ex-12-5-4", title: "God object", description: "Podziel na mniejsze klasy." },
      { id: "ex-12-5-5", title: "Test logic in POM", description: "Przenies asercje z POM do testow." }
    ,
      { id: "ex-12-5-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ],
    quiz: [
      { id: "q12-5-1", question: "Najgorszy antywzorzec?", options: ["Brak","waitForTimeout()","Fragile selector","God object"], correctAnswer: 1 },
      { id: "q12-5-2", question: "Fragile selector?", options: ["Nic","Latwo psujacy sie przy zmianach UI","Odporny","Plugin"], correctAnswer: 1 },
      { id: "q12-5-3", question: "Test interdependence?", options: ["Nic","Testy zalezne od siebie — nieparallelne i flaky","Niezalezne","Plugin"], correctAnswer: 1 },
      { id: "q12-5-4", question: "Gdzie powinny byc asercje?", options: ["W POM","W testach — POM tylko akcje i gettery","Wszedzie","Nigdzie"], correctAnswer: 1 }
    ,
      { id: "q12-5-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q12-5-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Antywzorce i typowe błędy?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [
      { title: "Playwright Best Practices", url: "https://playwright.dev/docs/best-practices" }
    ],
    tipsAndTricks: [
      "Nigdy waitForTimeout() — to glowna przyczyna flaky i wolnych testow.",
      "Testy niezalezne = parallel safe = szybsze wykonanie.",
      "Asercje w testach, nie w POM — separacja odpowiedzialnosci.",
      "data-testid > role > label > placeholder > text > CSS > XPath."
    ,
      "Dla tematu 'Antywzorce i typowe błędy' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [
      { mistake: "waitForTimeout dla pewnosci", solution: "To najgorszy mozliwy pattern. Jesli element nie jest gotowy — dowiedz sie DLACZEGO." },
      { mistake: "Asercje w POM", solution: "POM powinien dostarczac dane i akcje. Asercje to odpowiedzialnosc testu." }
    ,
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ]
  }
};
