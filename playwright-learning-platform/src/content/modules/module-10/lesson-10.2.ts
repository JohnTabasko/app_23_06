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
- Reporter nie powinien crashowac testow — dodaj try-catch`,
    codeExamples: [`class MyReporter implements Reporter {
  onBegin(c,s){console.log('Tests: '+s.allTests().length)}
  onTestEnd(t,r){console.log(t.title+' - '+r.status)}
  onEnd(r){console.log('Done: '+r.status)}
}`],
    exercises: [
      { id: "ex-10-2-1", title: "Basic reporter", description: "Zaimplementuj interface Reporter." },
      { id: "ex-10-2-2", title: "Slack reporter", description: "Wyslij alert przez webhook." },
      { id: "ex-10-2-3", title: "CSV reporter", description: "Zapisz wyniki do pliku CSV." },
      { id: "ex-10-2-4", title: "Markdown reporter", description: "Wygeneruj raport Markdown." },
      { id: "ex-10-2-5", title: "Options", description: "Dodaj konfiguracje przez konstruktor." }
    ],
    quiz: [
      { id: "q10-2-1", question: "Reporter interface?", options: ["Nic","onBegin/onTestEnd/onEnd — wszystkie opcjonalne","Nowy","Plugin"], correctAnswer: 1 },
      { id: "q10-2-2", question: "Custom reporter?", options: ["Nic","Wlasny format outputu — CSV, JSON, Markdown, Slack","Nowy","Plugin"], correctAnswer: 1 },
      { id: "q10-2-3", question: "Kiedy custom reporter?", options: ["Nigdy","Gdy wbudowane nie wystarczaja — Slack, Teams, CSV, dashboard","Zawsze","Tylko PROD"], correctAnswer: 1 },
      { id: "q10-2-4", question: "Ciezkie operacje gdzie?", options: ["onTestEnd","onEnd() — zeby nie spowalniac kazdego testu","onBegin","Nigdzie"], correctAnswer: 1 }
    ],
    references: [
      { title: "Custom Reporters Guide", url: "https://playwright.dev/docs/test-reporters#custom-reporters" }
    ],
    tipsAndTricks: [
      "Implementuj tylko potrzebne metody — wszystkie sa opcjonalne.",
      "Ciezkie operacje (API, pliki) w onEnd(), nie w onTestEnd().",
      "Reporter nie powinien crashowac — dodaj try-catch.",
      "Opcje konstruktora pozwalaja konfigurowac reporter bez zmiany kodu."
    ],
    commonMistakes: [
      { mistake: "Ciezkie operacje w onTestEnd", solution: "Spowalnia kazdy test. Przenies do onEnd()." },
      { mistake: "Brak error handling", solution: "Reporter powinien lapac wlasne bledy — nie crashowac testow." }
    ]
  }
};
