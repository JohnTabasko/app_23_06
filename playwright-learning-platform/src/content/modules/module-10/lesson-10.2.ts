import type { Lesson } from "../../../renderer/types";
export const lesson10_2: Lesson = {
  id: "10.2", moduleId: 10, title: "Niestandardowe reporters", duration: "90 min",
  description: "Custom reporter interface, Slack/Teams webhook, CSV/JSON/Markdown output",
  order: 2, difficulty: "intermediate",
  tags: ["custom-reporter","Slack","CSV","Markdown","integration"],
  content: {
    objective: `Po ukonczeniu tej lekcji bedziesz umial: tworzyc wlasne reporters implementujace interface Reporter, integrowac Slack/Teams przez webhook, generowac wyniki w CSV/JSON/Markdown.`,
    theory: `# 10.2: Niestandardowe reporters

## Reporter interface

Kazdy reporter w Playwright implementuje interfejs Reporter z metodami: onBegin, onTestBegin, onTestEnd, onEnd. Wszystkie metody sa opcjonalne — implementuj tylko te, ktorych potrzebujesz.

\`\`\`typescript
import type { Reporter, TestCase, TestResult, FullResult } from '@playwright/test/reporter';

class MyReporter implements Reporter {
  onBegin(config, suite) {
    console.log('Starting: ' + suite.allTests().length + ' tests');
  }
  onTestEnd(test, result) {
    console.log(test.title + ' - ' + result.status + ' (' + result.duration + 'ms)');
    if (result.status === 'failed') {
      console.log('  Error: ' + result.errors[0]?.message);
    }
  }
  onEnd(result) {
    console.log('Run finished: ' + result.status);
  }
}
export default MyReporter;
\`\`\`

## Konfiguracja — uzycie custom reportera

\`\`\`typescript
// playwright.config.ts
reporter: [['./my-reporter.ts'], ['html']],
// Z opcjami przekazywanymi do konstruktora:
reporter: [['./my-reporter.ts', { outputFile: 'custom.json' }]],
\`\`\`

## Slack/Teams integration

Reporter ktory wysyla powiadomienia przez webhook do Slack gdy testy failna:

\`\`\`typescript
class SlackReporter implements Reporter {
  private failures: string[] = [];
  onTestEnd(test, result) {
    if (result.status === 'failed') this.failures.push(test.title);
  }
  async onEnd() {
    if (this.failures.length > 0) {
      await fetch(process.env.SLACK_WEBHOOK!, {
        method: 'POST',
        body: JSON.stringify({ text: this.failures.length + ' tests failed' }),
      });
    }
  }
}
\`\`\`

## CSV output

\`\`\`typescript
class CSVReporter implements Reporter {
  private rows = ['test,status,duration'];
  onTestEnd(test, result) {
    this.rows.push(test.title + ',' + result.status + ',' + result.duration);
  }
  onEnd() { fs.writeFileSync('results.csv', this.rows.join('\\n')); }
}
\`\`\`

## Dobre praktyki

- Implementuj tylko potrzebne metody — wszystkie sa opcjonalne
- Ciezkie operacje (zapis plikow, API calls) wykonuj w onEnd() a nie onTestEnd()
- Uzywaj opcji konstruktora do konfiguracji — parametr drugi w tablicy reportera
- Reporter nie powinien crashowac testow — dodaj try-catch

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Niestandardowe reporters** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Custom reporter interface, Slack/Teams webhook, CSV/JSON/Markdown output. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`class MyReporter implements Reporter {
  onBegin(c,s){console.log('Tests: '+s.allTests().length)}
  onTestEnd(t,r){console.log(t.title+' - '+r.status)}
  onEnd(r){console.log('Done: '+r.status)}
}`,
      "// Praktyczny szablon: Niestandardowe reporters\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Niestandardowe reporters', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Niestandardowe reporters', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Niestandardowe reporters\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [
      { id: "ex-10-2-1", title: "Basic reporter", description: "Zaimplementuj interface Reporter." },
      { id: "ex-10-2-2", title: "Slack reporter", description: "Wyslij alert przez webhook." },
      { id: "ex-10-2-3", title: "CSV reporter", description: "Zapisz wyniki do pliku CSV." },
      { id: "ex-10-2-4", title: "Markdown reporter", description: "Wygeneruj raport Markdown." },
      { id: "ex-10-2-5", title: "Options", description: "Dodaj konfiguracje przez konstruktor." }
    ,
      { id: "ex-10-2-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ],
    quiz: [
      { id: "q10-2-1", question: "Reporter interface?", options: ["Nic","onBegin/onTestEnd/onEnd — wszystkie opcjonalne","Nowy","Plugin"], correctAnswer: 1 },
      { id: "q10-2-2", question: "Custom reporter?", options: ["Nic","Wlasny format outputu — CSV, JSON, Markdown, Slack","Nowy","Plugin"], correctAnswer: 1 },
      { id: "q10-2-3", question: "Kiedy custom reporter?", options: ["Nigdy","Gdy wbudowane nie wystarczaja — Slack, Teams, CSV, dashboard","Zawsze","Tylko PROD"], correctAnswer: 1 },
      { id: "q10-2-4", question: "Ciezkie operacje gdzie?", options: ["onTestEnd","onEnd() — zeby nie spowalniac kazdego testu","onBegin","Nigdzie"], correctAnswer: 1 }
    ,
      { id: "q10-2-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q10-2-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Niestandardowe reporters?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [
      { title: "Custom Reporters Guide", url: "https://playwright.dev/docs/test-reporters#custom-reporters" }
    ],
    tipsAndTricks: [
      "Implementuj tylko potrzebne metody — wszystkie sa opcjonalne.",
      "Ciezkie operacje (API, pliki) w onEnd(), nie w onTestEnd().",
      "Reporter nie powinien crashowac — dodaj try-catch.",
      "Opcje konstruktora pozwalaja konfigurowac reporter bez zmiany kodu."
    ,
      "Dla tematu 'Niestandardowe reporters' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [
      { mistake: "Ciezkie operacje w onTestEnd", solution: "Spowalnia kazdy test. Przenies do onEnd()." },
      { mistake: "Brak error handling", solution: "Reporter powinien lapac wlasne bledy — nie crashowac testow." }
    ,
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ]
  }
};
