import type { Lesson } from "../../../renderer/types";
export const lesson10_3: Lesson = {
  id: "10.3", moduleId: 10, title: "Analityka testów i metryki", duration: "90 min",
  description: "Metrics collection, success rate, p95, Grafana, flakiness detection", order: 3, difficulty: "intermediate", tags: ["analytics","metrics","Grafana","flakiness","dashboards"],
  content: {
    objective: `Po lekcji: zbierasz metryki z każdego CI runu, obliczasz success rate, p95, tworzysz dashboardy w Grafanie, wykrywasz flaky testy.`,
    theory: `# 10.3: Analityka testów i metryki

## Dlaczego metryki są ważne?

Bez metryk nie wiesz czy Twoje testy stają się lepsze czy gorsze. **Metryki dają obiektywny obraz**: czy success rate spada, czy duration rośnie, które testy są flaky. Na podstawie trendów możesz podejmować decyzje: które testy naprawić, gdzie zoptymalizować.

## Kluczowe metryki

| Metryka | Wzór | Znaczenie |
|---------|------|-----------|
| Success rate | passed / total | Ogólna kondycja testów |
| Flakiness rate | flaky / total | Stabilność (< 2% to cel) |
| p95 duration | 95. percentyl czasów | Doświadczenie developera |
| Mean time to detect | czas od buga do faila | Skuteczność testów |

## Metrics collector — zbieranie danych

\`\`\`typescript
class MetricsCollector {
  private metrics: any[] = [];
  onTestEnd(test: any, result: any) {
    this.metrics.push({
      test: test.title,
      status: result.status,
      duration: result.duration,
      retry: result.retry,
      timestamp: Date.now(),
    });
  }
  onEnd() {
    const total = this.metrics.length;
    const failed = this.metrics.filter(m => m.status === 'failed').length;
    const durations = this.metrics.map(m => m.duration).sort((a,b) => a-b);
    const p95 = durations[Math.floor(durations.length * 0.95)];
    const p50 = durations[Math.floor(durations.length * 0.5)];
    console.log(\`Total: \${total} | Failed: \${failed} | p50: \${p50}ms | p95: \${p95}ms\`);
    fs.writeFileSync('metrics.json', JSON.stringify(this.metrics));
  }
}
\`\`\`

## Dlaczego p95 a nie średnia?

Średnia (avg) jest **wrażliwa na wartości odstające**. Jeden test trwający 5 minut zawyża średnią dla 100 testów trwających po 10 sekund. Percentyl p95 mówi: "95% testów jest szybszych niż X ms" — znacznie lepiej oddaje doświadczenie użytkownika.

## Grafana dashboard

Eksportuj metryki do InfluxDB lub Prometheus:
- \`test_success_rate\` — wykres liniowy (trend dzienny/tygodniowy)
- \`test_duration_p95\` — histogram czasów
- \`test_flaky_rate\` — licznik testów z różnymi statusami
- Alert gdy success rate < 95% lub flaky rate > 5%

## Flakiness detection — wykrywanie niestabilnych testów

\`\`\`bash
# Uruchom 10 razy, zbierz wyniki, znajdź testy z różnymi statusami
for i in {1..10}; do npx playwright test --reporter=json > run-$i.json; done
# Analiza: test który czasem pass a czasem fail = flaky
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Analityka testów i metryki** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Metrics collection, success rate, p95, Grafana, flakiness detection. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`class MetricsCollector {
  private m:any[]=[];
  onTestEnd(t,r){this.m.push({test:t.title,status:r.status,duration:r.duration})}
  onEnd(){const f=this.m.filter(x=>x.status==="failed").length;const d=this.m.map(x=>x.duration).sort((a,b)=>a-b);console.log("Failed:",f,"p95:",d[Math.floor(d.length*0.95)]);fs.writeFileSync("metrics.json",JSON.stringify(this.m));}
}`,
      "// Praktyczny szablon: Analityka testów i metryki\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Analityka testów i metryki', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Analityka testów i metryki', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Analityka testów i metryki\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{ id: "ex-10-3-1", title: "Metrics collector", description: "Zaimplementuj klasę zbierającą duration, status, retry." },{ id: "ex-10-3-2", title: "Success rate", description: "Oblicz success rate z ostatnich 10 runów." },{ id: "ex-10-3-3", title: "p95 vs avg", description: "Porównaj p95 i avg — znajdź outliery." },{ id: "ex-10-3-4", title: "Grafana", description: "Eksportuj do InfluxDB i zbuduj dashboard." },{ id: "ex-10-3-5", title: "Flakiness detect", description: "Uruchom 10x i znajdź testy z różnymi statusami." },
      { id: "ex-10-3-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ], quiz: [{ id: "q10-3-1", question: "Dlaczego p95 zamiast avg?", options: ["To samo", "p95 nie jest wrażliwy na outliery — lepiej oddaje doświadczenie", "avg jest lepsze", "Nie ma różnicy"], correctAnswer: 1 },{ id: "q10-3-2", question: "Flaky test?", options: ["Stabilny", "Czasem pass, czasem fail", "Szybki", "Wolny"], correctAnswer: 1 },{ id: "q10-3-3", question: "Success rate?", options: ["Nic", "passed / total — ogólna kondycja testów", "Nowy termin", "Plugin"], correctAnswer: 1 },{ id: "q10-3-4", question: "Co robi MetricsCollector?", options: ["Nic", "Zbiera duration, status i retry z każdego testu", "Nowy test", "Plugin"], correctAnswer: 1 },
      { id: "q10-3-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q10-3-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Analityka testów i metryki?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{ title: "Grafana", url: "https://grafana.com/" },{ title: "InfluxDB", url: "https://www.influxdata.com/" }], tipsAndTricks: ["💡 p95 lepszy niż avg — nie jest wrażliwy na outliery.","💡 Zbieraj metryki z każdego CI runu — trend mówi więcej niż pojedynczy wynik.","💡 Flaky testy naprawiaj pierwsze — niszczą zaufanie do całej automatyzacji.",
      "Dla tematu 'Analityka testów i metryki' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{ mistake: "Tylko avg", solution: "Używaj percentyli (p50, p95, p99) — dają pełniejszy obraz." },{ mistake: "Brak historii", solution: "Zapisuj metryki z timestampem — pojedynczy run nic nie mówi." },
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
