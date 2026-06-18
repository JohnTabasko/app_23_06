import type { Lesson } from "../../../renderer/types";
export const lesson11_3: Lesson = {
  id: "11.3", moduleId: 11, title: "Jenkins Integration", duration: "90 min",
  description: "Jenkinsfile, Declarative Pipeline, parallel stages, JUnit, HTML Publisher, Docker agent, post actions",
  order: 3, difficulty: "advanced",
  tags: ["Jenkins","Jenkinsfile","pipeline","parallel","JUnit","Docker"],
  content: {
    objective: `Po ukonczeniu tej lekcji bedziesz umial: tworzyc Jenkinsfile, konfigurowac parallel stages z Docker agent, publikowac JUnit/HTML reports, dodawac post actions z powiadomieniami.`,
    theory: `# 11.3: Jenkins Integration

## Dlaczego Jenkins?

Jenkins to najstarszy i najbardziej elastyczny serwer CI/CD. **Jenkinsfile** (Declarative Pipeline) pozwala zdefiniowac caly proces CI/CD jako kod w repozytorium. Docker agent zapewnia spojne srodowisko.

## Jenkinsfile — struktura

Jenkinsfile uzywa jezyka Groovy. Declarative Pipeline jest prostszy i czytelniejszy niz Scripted Pipeline.

Agent Docker gwarantuje to samo srodowisko przy kazdym buildzie — koniec z problemami "u mnie dziala".

Parallel stage'e pozwalaja uruchamiac testy na wielu przegladarkach rownolegle.

Post actions wykonuja sie zawsze po buildzie (always, success, failure, unstable).

\`\`\`groovy
pipeline {
  agent { docker { image 'mcr.microsoft.com/playwright:v1.60.0-focal' } }
  environment {
    PLAYWRIGHT_JUNIT_OUTPUT_NAME = 'junit.xml'
  }
  stages {
    stage('Test') {
      parallel {
        stage('Chromium') {
          steps { sh 'npx playwright test --project=chromium' }
        }
        stage('Firefox') {
          steps { sh 'npx playwright test --project=firefox' }
        }
      }
    }
  }
  post {
    always {
      junit 'junit.xml'
      publishHTML(target: [reportDir: 'playwright-report', reportFiles: 'index.html'])
      cleanWs()
    }
    failure {
      emailext(body: 'Tests FAILED', subject: 'FAILED', to: 'team@test.pl')
    }
  }
}
\`\`\`

## Kluczowe elementy

- **agent { docker }** — spojne srodowisko (Playwright Docker image)
- **parallel** — rownolegle stage'e (Chromium + Firefox jednoczesnie)
- **post { always }** — publikuj wyniki nawet gdy testy failna
- **post { failure }** — powiadomienia email tylko przy failu (nie spamuj)
- **cleanWs()** — sprzataj workspace po buildzie

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Jenkins Integration** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Jenkinsfile, Declarative Pipeline, parallel stages, JUnit, HTML Publisher, Docker agent, post actions. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`pipeline {
  agent { docker { image "mcr.microsoft.com/playwright:v1.60.0-focal" } }
  stages {
    stage("Test") {
      parallel {
        stage("Chrome") { steps { sh "npx playwright test --project=chromium" } }
        stage("Firefox") { steps { sh "npx playwright test --project=firefox" } }
      }
    }
  }
  post { always { junit "junit.xml" } }
}`,
      "// Praktyczny szablon: Jenkins Integration\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Jenkins Integration', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Jenkins Integration', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Jenkins Integration\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [
      { id: "ex-11-3-1", title: "Jenkinsfile", description: "Stworz Declarative Pipeline." },
      { id: "ex-11-3-2", title: "Parallel stages", description: "2 przegladarki rownolegle." },
      { id: "ex-11-3-3", title: "JUnit reports", description: "Publikuj wyniki testow." },
      { id: "ex-11-3-4", title: "Docker agent", description: "Skonfiguruj Playwright image." },
      { id: "ex-11-3-5", title: "Post actions", description: "Dodaj emailext przy failure." }
    ,
      { id: "ex-11-3-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ],
    quiz: [
      { id: "q11-3-1", question: "Jenkins pipeline?", options: ["Nic","CI/CD jako kod w Jenkinsfile","Nowy","Plugin"], correctAnswer: 1 },
      { id: "q11-3-2", question: "Declarative vs Scripted?", options: ["To samo","Declarative: prostszy. Scripted: wiecej kontroli","Scripted lepszy","Brak"], correctAnswer: 1 },
      { id: "q11-3-3", question: "Docker agent?", options: ["Nic","Kontener Docker jako srodowisko build","Nowy","Plugin"], correctAnswer: 1 },
      { id: "q11-3-4", question: "Post actions?", options: ["Nic","Akcje po buildzie: always, success, failure","Nowy","Plugin"], correctAnswer: 1 }
    ,
      { id: "q11-3-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q11-3-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Jenkins Integration?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [
      { title: "Jenkins Pipeline Docs", url: "https://www.jenkins.io/doc/book/pipeline/" }
    ],
    tipsAndTricks: [
      "Docker agent = spojne srodowisko — koniec z problemami ze rodowiskami.",
      "parallel dla shardingu — 4 stage'e = 4x szybciej.",
      "post { always { cleanWs() } } — nie zostawiaj smieci po buildzie.",
      "emailext tylko przy failure — nie spamuj przy sukcesie."
    ,
      "Dla tematu 'Jenkins Integration' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [
      { mistake: "Brak Docker agent", solution: "Roznice w srodowiskach — testy failuja przez brakujace zaleznosci systemowe." },
      { mistake: "Brak post actions", solution: "Brak powiadomien o failu — nikt nie wie ze testy nie przeszly." }
    ,
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ]
  }
};
