import type { Lesson } from "../../../renderer/types";
export const lesson10_1: Lesson = {
  id: "10.1", moduleId: 10, title: "Raportowanie wbudowane", duration: "90 min",
  description: "HTML, JSON, JUnit, GitHub, List, Dot, Line, Blob reporters + attachments",
  order: 1, difficulty: "intermediate",
  tags: ["reporters","HTML","JSON","JUnit","GitHub","blob"],
  content: {
    objective: "Po ukonczeniu tej lekcji bedziesz umial: konfigurowac wszystkie wbudowane reporters, dodawac attachments, dobierac strategie raportowania per srodowisko.",
    theory: "# 10.1: Raportowanie wbudowane\n\n## Reporter configuration\n\nPlaywright oferuje 8 wbudowanych reporterow. Kazdy sluzy innemu celowi:\n\n- **HTML** - interaktywny raport dla developerow (filtrowanie, screenshoty, trace)\n- **JSON** - dane maszynowe do wlasnych dashboardow\n- **JUnit** - standardowy XML dla CI/CD (Jenkins, GitLab, Azure)\n- **GitHub** - adnotacje w Pull Requestach\n- **List** - czytelny output konsoli (domyslny)\n- **Dot** - minimalistyczny (kropki)\n- **Line** - jeden wiersz na test\n- **Blob** - do shardingu (merge wielu raportow)\n\n```typescript\nreporter: [\n  ['html', { outputFolder: 'playwright-report', open: 'on-failure' }],\n  ['json', { outputFile: 'test-results.json' }],\n  ['junit', { outputFile: 'junit.xml' }],\n  ['github'],\n  ['line'],\n],\n```\n\n## HTML Reporter\n\nNajbogatszy wizualnie reporter: filtrowanie po statusie, wyszukiwarka testow, podglad screenshotow, video i trace bezposrednio w raporcie. Opcja `open: 'on-failure'` otwiera raport tylko gdy testy failna - oszczedza czas.\n\n## JSON Reporter\n\nStrukturalny format do wlasnych pipeline'ow analitycznych i integracji z narzedziami typu Grafana.\n\n## JUnit Reporter\n\nFormat XML rozumiany przez wszystkie platformy CI/CD. Automatycznie pokazuje wyniki w interfejsie CI.\n\n## GitHub Reporter\n\nAutomatycznie dodaje adnotacje w PR pokazujac ktore testy failnely i gdzie w kodzie.\n\n## Blob Reporter\n\nNiezbedny przy shardingu - kazdy shard tworzy wlasny blob report. Na koncu merge:\n```bash\nnpx playwright merge-reports --reporter=html ./blob-reports\n```\n\n## Attachments\n\n```typescript\nawait testInfo.attach('screenshot', { body: await page.screenshot(), contentType: 'image/png' });\n```\n\n## Environment-based\n\n```typescript\nconst isCI = !!process.env.CI;\nreporter: isCI ? [['github'], ['junit']] : [['html', { open: 'on-failure' }], ['line']],\n```\n\n## Rozszerzenie praktyczne\n\n### Jak pracować z tym tematem w prawdziwym projekcie\n\nTa lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Raportowanie wbudowane** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.\n\n**Kontekst lekcji:** HTML, JSON, JUnit, GitHub, List, Dot, Line, Blob reporters + attachments. Przed napisaniem kodu odpowiedz na trzy pytania:\n\n1. Co ma udowodnić ten test lub konfiguracja?\n2. Jaki sygnał diagnostyczny otrzymam, gdy coś się zepsuje?\n3. Który fragment powinien być współdzielony jako helper, fixture albo konwencja zespołowa?\n\n### Proponowany workflow\n\n1. **Arrange** – przygotuj dane, konfigurację i stan aplikacji. Nie ukrywaj istotnych założeń w losowych helperach.\n2. **Act** – wykonaj jedną główną akcję lub jeden spójny przepływ użytkownika/API.\n3. **Assert** – sprawdź efekt na poziomie widocznym dla użytkownika albo kontraktu systemu.\n4. **Diagnose** – dodaj trace, screenshot, attachment, log lub nazwany `test.step`, aby awaria była zrozumiała bez lokalnego odtwarzania.\n5. **Refactor** – po drugim podobnym scenariuszu wydziel helper; po trzecim rozważ fixture lub obiekt domenowy.\n\n### Kryteria dobrej implementacji\n\n- test ma nazwę opisującą zachowanie biznesowe, nie tylko kliknięcia,\n- selektory są stabilne i preferują role/test id zamiast CSS zależnego od layoutu,\n- asercje weryfikują rezultat, a nie szczegóły implementacyjne,\n- dane testowe są izolowane i możliwe do posprzątania,\n- błąd w CI daje wystarczająco informacji, żeby rozpocząć diagnozę bez zgadywania,\n- konfiguracja jest jawna i możliwa do uruchomienia lokalnie oraz w pipeline.\n\n### Checklist przed code review\n\n- [ ] Czy test można uruchomić samodzielnie?\n- [ ] Czy awaria wskazuje przyczynę, a nie tylko timeout?\n- [ ] Czy usunięto `test.only`, sztuczne timeouty i debugowe logi?\n- [ ] Czy przykład obejmuje scenariusz pozytywny oraz przynajmniej jeden negatywny?\n- [ ] Czy nazwy helperów mówią językiem domeny, a nie językiem implementacji UI?\n",
    codeExamples: [
      "reporter: [['html',{open:'on-failure'}],['json'],['junit'],['github'],['line']]",
      "const isCI=!!process.env.CI; reporter: isCI?[['github'],['junit']]:[['html'],['line']]"
    ,
      "// Praktyczny szablon: Raportowanie wbudowane\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Raportowanie wbudowane', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Raportowanie wbudowane', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Raportowanie wbudowane\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [
      { id: "ex-10-1-1", title: "HTML reporter", description: "Skonfiguruj z open:'on-failure'." },
      { id: "ex-10-1-2", title: "JSON reporter", description: "Dla analytics pipeline." },
      { id: "ex-10-1-3", title: "JUnit reporter", description: "Dla CI/CD." },
      { id: "ex-10-1-4", title: "GitHub reporter", description: "Adnotacje w PR." },
      { id: "ex-10-1-5", title: "Blob reporter", description: "Sharding + merge." }
    ,
      { id: "ex-10-1-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ],
    quiz: [
      { id: "q10-1-1", question: "HTML reporter?", options: ["Nic","Interaktywny raport z podgladem screenshot/video/trace","Format","Plugin"], correctAnswer: 1 },
      { id: "q10-1-2", question: "JUnit reporter?", options: ["Nic","XML standardowy dla CI/CD","Format","Plugin"], correctAnswer: 1 },
      { id: "q10-1-3", question: "Blob reporter?", options: ["Nic","Do shardingu - merge wielu raportow w jeden","Format","Plugin"], correctAnswer: 1 },
      { id: "q10-1-4", question: "GitHub reporter?", options: ["Nic","Adnotacje w GitHub PR","Format","Plugin"], correctAnswer: 1 }
    ,
      { id: "q10-1-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q10-1-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Raportowanie wbudowane?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [
      { title: "Playwright Reporters", url: "https://playwright.dev/docs/test-reporters" }
    ],
    tipsAndTricks: [
      "HTML dla dev, JSON dla analytics, JUnit dla CI, GitHub dla PR.",
      "Blob przy shardingu - merge na koniec.",
      "open: 'on-failure' - raport otwiera sie tylko gdy potrzebny."
    ,
      "Dla tematu 'Raportowanie wbudowane' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [
      { mistake: "Brak JUnit w CI", solution: "CI nie pokazuje wynikow testow." },
      { mistake: "Tylko jeden reporter", solution: "Uzywaj wielu: HTML+JSON+JUnit+GitHub." }
    ,
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ]
  }
};
