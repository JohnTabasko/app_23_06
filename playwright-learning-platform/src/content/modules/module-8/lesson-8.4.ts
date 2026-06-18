import type { Lesson } from "../../../renderer/types";
export const lesson8_4: Lesson = {
  id: "8.4", moduleId: 8, title: "Performance i Load Testing API", duration: "90 min",
  description: "k6, load/stress/spike/soak testing, VUs, percentyle, thresholds, Artillery", order: 4, difficulty: "intermediate",
  tags: ["performance","load-testing","k6","metrics","thresholds","percentiles"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Rozróżniać typy testów wydajnościowych (load, stress, spike, soak)
- Pisać testy k6 z VUs, stages i thresholds
- Rozumieć różnicę między checks a thresholds
- Używać percentyli (p95, p99) zamiast średniej
- Mierzyć czasy odpowiedzi API w Playwright`,
    theory: `# 8.4: Performance i Load Testing API

## Typy testów wydajnościowych

| Typ | Cel | Przykład |
|-----|-----|----------|
| **Load** | Zachowanie pod oczekiwanym obciążeniem | 1000 użytkowników w ciągu 5 minut |
| **Stress** | Zachowanie powyżej normy - szukanie breaking point | Zwiększanie obciążenia aż system padnie |
| **Spike** | Nagły skok obciążenia | Black Friday - 10x normalny ruch |
| **Soak** | Długotrwałe obciążenie (wykrywa memory leak) | 24h ciągłego obciążenia |

## k6 - load testing w JavaScript

k6 to narzędzie do testów wydajnościowych pisanych w JavaScript. Używa **VUs** (Virtual Users) - wirtualnych użytkowników wykonujących równolegle żądania.

\`\`\`javascript
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "30s", target: 20 },  // ramp-up: dojdź do 20 VUs
    { duration: "1m", target: 20 },   // steady: utrzymaj 20 VUs
    { duration: "30s", target: 0 },   // ramp-down: zejdź do 0
  ],
  thresholds: {
    http_req_duration: ["p(95)<500"], // 95% requestów < 500ms
    http_req_failed: ["rate<0.01"],   // mniej niż 1% błędów
  },
};

export default function () {
  const res = http.get("https://api.example.com/users");
  check(res, { "status 200": (r) => r.status === 200 });
  sleep(1);
}
\`\`\`

## Checks vs Thresholds

| | Checks | Thresholds |
|---|--------|------------|
| Cel | Walidacja oczekiwanej wartości | Kryterium przejścia testu (SLA) |
| Fail | Loguje błąd, test kontynuuje | Oznacza CAŁY test jako FAILED |
| Przykład | status === 200 | p(95) < 500ms |

## Percentyle - dlaczego p95 a nie średnia?

Średnia (avg) jest wrażliwa na skrajne wartości. Jeden request trwający 30 sekund zawyża średnią. **Percentyl p95** mówi: "95% requestów jest szybszych niż X ms" - to lepszy wskaźnik doświadczenia użytkownika.

## Performance testing w Playwright

\`\`\`typescript
test("czas odpowiedzi API", async ({ request }) => {
  const start = performance.now();
  await request.get("/api/users");
  const duration = performance.now() - start;
  expect(duration).toBeLessThan(500); // maksymalnie 500ms
});
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Performance i Load Testing API** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** k6, load/stress/spike/soak testing, VUs, percentyle, thresholds, Artillery. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`import http from "k6/http"; import { check } from "k6";
export const options = { vus: 10, duration: "30s", thresholds: { http_req_duration: ["p(95)<500"] } };
export default function() { const r = http.get("https://api.example.com/users"); check(r, { "status 200": (x) => x.status === 200 }); }`,
      "// Praktyczny szablon: Performance i Load Testing API\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Performance i Load Testing API', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Performance i Load Testing API', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Performance i Load Testing API\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{id:"ex-8-4-1",title:"k6 load test",description:"Stwórz podstawowy test."},{id:"ex-8-4-2",title:"Ramping VUs",description:"Stopniowe zwiększanie."},{id:"ex-8-4-3",title:"Thresholds",description:"Ustaw SLA."},{id:"ex-8-4-4",title:"p95 measurement",description:"Oblicz percentyl."},
      { id: "ex-8-4-extra-5", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
      { id: "ex-8-4-extra-6", title: "Scenariusz negatywny", description: "Dodaj wariant, który celowo sprawdza błąd walidacji, brak uprawnień albo niepoprawną konfigurację." },
    ], quiz: [{id:"q8-4-1",question:"Load vs Stress?",options:["To samo","Load: oczekiwane. Stress: ponad normę","Stress łagodniejsze","Load trudniejsze"],correctAnswer:1},{id:"q8-4-2",question:"p95?",options:["Średnia","95% requestów poniżej tej wartości","Max","Min"],correctAnswer:1},{id:"q8-4-3",question:"Checks vs thresholds?",options:["To samo","Checks logują błąd. Thresholds failują test","Thresholds logują","Checks failują"],correctAnswer:1},
      { id: "q8-4-extra-4", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q8-4-extra-5", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Performance i Load Testing API?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
      { id: "q8-4-extra-6", question: "Kiedy warto wydzielić helper lub fixture?", options: ["Po każdym pojedynczym kliknięciu", "Gdy powtarza się intencja domenowa lub kosztowna konfiguracja", "Tylko po zakończeniu projektu", "Nigdy, bo testy powinny być długie"], correctAnswer: 1, explanation: "Abstrakcja ma ukrywać powtarzalną intencję, nie zaciemniać prosty scenariusz." },
    ],
    references: [{title:"k6 Docs",url:"https://k6.io/docs/"},{title:"Artillery",url:"https://www.artillery.io/"}], tipsAndTricks: ["p95 to lepszy wskaźnik niż avg - nie jest wrażliwy na outliery.","Thresholds to Twoje SLA w kodzie.","Soak testing (24h+) wykrywa memory leaki.",
      "Dla tematu 'Performance i Load Testing API' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{mistake:"Tylko avg",solution:"Używaj percentyli (p95, p99)."},{mistake:"Za krótkie testy",solution:"Soak test minimum 30 min."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
