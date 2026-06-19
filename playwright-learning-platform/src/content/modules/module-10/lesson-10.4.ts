import type { Lesson } from "../../../renderer/types";
export const lesson10_4: Lesson = {
  id: "10.4", moduleId: 10, title: "Integracja z Allure", duration: "75 min",
  description: "Allure setup, annotations (severity, epic, feature), steps, categories, CI/CD hosting", order: 4, difficulty: "intermediate", tags: ["Allure","annotations","severity","epic","steps","categories","CI"],
  content: {
    objective: `Po lekcji: instalujesz Allure, dodajesz severity/epic/feature/owner annotations, używasz steps i categories, hostujesz raport na GitHub Pages.`,
    theory: `# 10.4: Integracja z Allure

## Dlaczego Allure?

Allure to **najbogatszy framework raportowania** dostępny dla Playwright. Oferuje: hierarchiczną organizację testów (Epic → Feature → Story), severity levels, timeline view, historię trendów, kategorie błędów. Idealny dla menedżerów i stakeholderów którzy potrzebują wizualnych, zrozumiałych raportów.

## Installation

\`\`\`bash
npm install -D allure-playwright
npx playwright test --reporter=allure-playwright
allure generate ./allure-results -o ./allure-report --clean
allure open ./allure-report
\`\`\`

## Test annotations

\`\`\`typescript
import { allure } from 'allure-playwright';

test('critical login test', async ({ page }) => {
  await allure.description('Test sprawdza logowanie z poprawnymi danymi');
  await allure.severity('critical');  // blocker, critical, normal, minor, trivial
  await allure.tag('auth', 'smoke');
  await allure.epic('Authentication');
  await allure.feature('Login');
  await allure.story('Valid credentials');
  await allure.owner('team-frontend');
  await allure.issue('PROJ-1234', 'https://jira.example.com/PROJ-1234');
  await allure.tms('TC-5678', 'https://testrail.example.com/TC-5678');
});
\`\`\`

## Steps — automatycznie z test.step()

\`\`\`typescript
await test.step('Open login page', async () => { await page.goto('/login'); });
await test.step('Fill credentials', async () => { await page.fill('#email', 'admin@test.pl'); });
await test.step('Submit and verify', async () => {
  await page.click('button[type=submit]');
  await expect(page).toHaveURL('/dashboard');
});
\`\`\`

## Categories — klasyfikacja błędów

\`\`\`json
[
  { "name": "Product defects", "matchedStatuses": ["failed"], "messageRegex": ".*AssertionError.*" },
  { "name": "Test defects", "matchedStatuses": ["broken"] },
  { "name": "Infrastructure", "matchedStatuses": ["failed"], "traceRegex": ".*ECONNREFUSED.*" }
]
\`\`\`

## CI/CD — GitHub Pages hosting

\`\`\`yaml
- run: npx playwright test --reporter=allure-playwright
- uses: simple-elf/allure-report-action@v1
  if: always()
  with: { allure_results: allure-results }
- uses: peaceiris/actions-gh-pages@v3
  with: { publish_dir: allure-report }
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Integracja z Allure** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Allure setup, annotations (severity, epic, feature), steps, categories, CI/CD hosting. Przed napisaniem kodu odpowiedz na trzy pytania:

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
- selektóry są stabilne i preferują role/test id zamiast CSS zależnego od layoutu,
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


## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Integracja z Allure** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **diagnostyki i raportowania**, a więc koncentruje się na skracaniu czasu od wykrycia awarii do zrozumienia jej przyczyny.

Zakres lekcji można streścić następująco: Allure setup, annotations (severity, epic, feature), steps, categories, CI/CD hosting.

### Definicja i podstawy teoretyczne

W sensie inżynierskim omawiane zagadnienie jest sposobem ograniczania niepewności. Test nie jest jedynie skryptem, który „klika” albo „wysyła żądanie”; jest sformalizowaną hipotezą o zachowaniu systemu. Gdy hipoteza zostaje spełniona, zyskujemy uzasadnione zaufanie. Gdy zostaje obalona, otrzymujemy sygnał diagnostyczny, który powinien prowadzić do przyczyny problemu.

Dlatego każde rozwiązanie testowe powinno zawierać trzy warstwy:

1. **Warstwę intencji** – jasno sformułowane ryzyko lub wymaganie, które chcemy sprawdzić.
2. **Warstwę wykonania** – kod, dane i środowisko potrzebne do przeprowadzenia sprawdzenia.
3. **Warstwę obserwacji** – asercje, logi, raporty, zrzuty ekranu, ślady wykonania i metryki pozwalające zrozumieć wynik.

Dopiero połączenie tych trzech warstw tworzy test wartościowy. Sam kod bez intencji jest trudny w utrzymaniu; sama intencja bez obserwowalności nie pomaga w diagnozie; obserwowalność bez poprawnego scenariusza generuje szum.

### Stopniowanie złożoności

Na początku wystarcza proste sprawdzenie szczęśliwej ścieżki. Następnie należy dodać przypadki brzegowe, scenariusze negatywne i kontrolę zachowania w warunkach niepełnej dostępności zależności. W dojrzałym projekcie dochodzi jeszcze wymiar utrzymaniowy: koszt uruchomienia, stabilność w CI, czytelność raportu i zgodność z przyjętą strategią testów.

Dobry tester nie pyta wyłącznie: „czy potrafię to zautomatyzować?”. Pyta raczej: „na którym poziomie testu uzyskam najwięcej informacji przy najmniejszym koszcie utrzymania?”. Czasem odpowiedzią będzie test jednostkowy, czasem kontraktowy, czasem eksploracja manualna, a czasem pełny scenariusz end-to-end.

### Praktyczny przykład

Poniższy przykład pokazuje styl, do którego warto dążyć: nazwy opisują intencję, kroki porządkują narrację, a asercje weryfikują rezultat istotny z punktu widzenia użytkownika lub kontraktu systemu.

\`\`\`typescript
import { test, expect } from '@playwright/test';

test('Integracja z Allure: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
  await test.step('Przygotowanie danych i kontekstu', async () => {
    testInfo.annotations.push({ type: 'risk', description: 'opis ryzyka biznesowego' });
  });

  await test.step('Wykonanie działania użytkownika', async () => {
    await page.goto('/');
  });

  await test.step('Weryfikacja rezultatu', async () => {
    await expect(page.getByRole('main')).toBeVisible();
  });
});
\`\`\`

Zwróć uwagę, że przykład nie próbuje ukryć znaczenia testu w przypadkowych helperach. Najpierw widzimy cel, potem działanie, a na końcu kryterium oceny. Taka struktura ułatwia code review i pozwala nowej osobie w zespole zrozumieć sens testu bez długiego śledzenia implementacji.

### Studium przypadku

Wyobraź sobie zespół rozwijający platformę sprzedażową. Po wdrożeniu nowej wersji aplikacji klienci zgłaszają, że część zamówień znika z widoku historii, choć płatność została pobrana. Zespół ma test end-to-end sprawdzający złożenie zamówienia, ale test kończy się na komunikacie „Dziękujemy za zakup”. Nie weryfikuje zapisu w bazie, zdarzenia wysłanego do kolejki ani spójności odpowiedzi API.

W takiej sytuacji test daje fałszywe poczucie bezpieczeństwa. Profesjonalne podejście polegałoby na rozbiciu ryzyka na kilka warstw: kontrakt API, integralność danych, zdarzenie domenowe, widoczność w interfejsie i obserwowalność przepływu. Dzięki temu awaria nie jest tajemniczym „flakiem”, lecz konkretną niezgodnością na jednym z poziomów systemu.

### Najlepsze praktyki

- Formułuj nazwy testów językiem domeny, nie językiem implementacji.
- Zaczynaj od ryzyka, a dopiero potem wybieraj narzędzie.
- Utrzymuj testy niezależne od kolejności wykonania i współdzielonego stanu.
- Zastępuj stałe opóźnienia oczekiwaniem na znaczący stan systemu.
- Dodawaj diagnostykę proporcjonalną do kosztu awarii: trace, logi, identyfikatory korelacyjne, załączniki i metryki.
- Uzgadniaj konwencje w zespole: nazewnictwo, strukturę katalogów, sposób przygotowania danych i kryteria review.

### Typowe pułapki

Najczęstszą pułapką jest utożsamienie automatyzacji z jakością. Automatyczny test może być szybki, elegancki i całkowicie bezużyteczny, jeżeli sprawdza niewłaściwe ryzyko. Drugą pułapką jest nadmierna abstrakcja: helpery i obiekty stron powinny upraszczać lekturę, a nie tworzyć labirynt zależności. Trzecią jest brak obserwowalności — test, który tylko informuje, że „coś nie działa”, nie jest narzędziem inżynierskim, lecz alarmem bez mapy.

### Powiązania z innymi zagadnieniami

Ten temat łączy się bezpośrednio z projektowaniem przypadków testowych, zarządzaniem danymi, architekturą frameworka, CI/CD oraz diagnostyką. W zależności od kontekstu może wymagać znajomości TypeScriptu, HTTP, SQL, kontenerów, kontraktów API albo narzędzi obserwowalności. Full stack tester nie musi być ekspertem od wszystkiego naraz, ale powinien rozumieć, gdzie przebiega granica odpowiedzialności każdego poziomu systemu.

### Podsumowanie

Kluczowa myśl tej lekcji jest prosta: wartościowy test to kontrolowany eksperyment. Ma cel, warunki, działanie, obserwację i wniosek. Jeżeli którykolwiek z tych elementów jest niejasny, test będzie trudny w utrzymaniu i mało pomocny przy awarii.

### Pytania kontrolne

1. Jakie ryzyko biznesowe lub techniczne jest najważniejsze w tym zagadnieniu?
2. Czy wybrany poziom testu jest najtańszym poziomem, który daje wiarygodną informację?
3. Jakie dane testowe są potrzebne i jak zostaną posprzątane?
4. Co zobaczy osoba analizująca awarię w CI?
5. Jak ten temat łączy się z API, bazą danych, infrastrukturą albo obserwowalnością?
`,
    codeExamples: [`import { allure } from "allure-playwright";
test("critical", async ({ page }) => {
  await allure.severity("critical");
  await allure.epic("Auth");
  await allure.feature("Login");
  await allure.owner("team-frontend");
  await allure.issue("PROJ-1234", "https://jira.example.com/PROJ-1234");
});`,`await test.step("Login", async () => {
  await page.goto("/login");
  await page.fill("#email","admin@test.pl");
  await page.click("button");
});`,
      "// Praktyczny szablon: Integracja z Allure\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Integracja z Allure', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Integracja z Allure', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Integracja z Allure\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{ id: "ex-10-4-1", title: "Install Allure", description: "Skonfiguruj allure-playwright." },{ id: "ex-10-4-2", title: "Annotations", description: "Dodaj severity, epic, feature, owner." },{ id: "ex-10-4-3", title: "Steps", description: "Użyj test.step() — automatycznie w Allure." },{ id: "ex-10-4-4", title: "Categories", description: "Stwórz categories.json." },{ id: "ex-10-4-5", title: "CI/CD", description: "Hostuj raport na GitHub Pages." },{ id: "ex-10-4-6", title: "History", description: "Skonfiguruj przechowywanie historii." }], quiz: [{ id: "q10-4-1", question: "Allure?", options: ["Nic", "Najbogatszy framework raportowania — severity, epic, timeline, trendy", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q10-4-2", question: "Severity levels?", options: ["Nic", "blocker/critical/normal/minor/trivial — priorytetyzacja błędów", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q10-4-3", question: "Epic/Feature/Story?", options: ["Nic", "Hierarchiczna organizacja testów w Allure", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q10-4-4", question: "Categories?", options: ["Nic", "Automatyczna klasyfikacja błędów według wzorców", "Nowy", "Plugin"], correctAnswer: 1 },
      { id: "q10-4-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektóry CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q10-4-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Integracja z Allure?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{ title: "Allure Docs", url: "https://allurereport.org/" },{ title: "allure-playwright", url: "https://www.npmjs.com/package/allure-playwright" }], tipsAndTricks: ["💡 Allure daje najbogatsze raporty — idealne dla stakeholderów.","💡 Severity pozwala priorytetyzować błędy: critical first.","💡 Categories automatycznie klasyfikują błędy — product vs test vs infrastructure.","💡 test.step() automatycznie tworzy steps w Allure — zero dodatkowego kodu.",
      "Dla tematu 'Integracja z Allure' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{ mistake: "Brak annotations", solution: "Allure bez nich to zwykły raport — traci 80% wartości." },{ mistake: "Brak CI integration", solution: "Hostuj raport na GitHub Pages — dostępny dla całego zespołu." },
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
