import type { Lesson } from "../../../renderer/types";
export const lesson9_5: Lesson = {
  id: "9.5", moduleId: 9, title: "Logowanie, monitoring i alerty", duration: "75 min",
  description: "Winston structured logging, metrics collection, Slack alerts, console log collection, CI integration",
  order: 5, difficulty: "intermediate",
  tags: ["logging","monitoring","alerting","metrics","Winston","Slack"],
  content: {
    objective: `Po ukończeniu: implementujesz structured logging, zbierasz metryki (success rate, p95), konfigurujesz Slack alerts.`,
    theory: `# 9.5: Logowanie, monitoring i alerty

## Dlaczego logować?

Gdy test failuje na CI o 3 w nocy, jedyne co masz to logi. **Dobre logowanie to różnica między 5 minutami a 5 godzinami debugowania.**

## Structured logging (Winston)

\`\`\`typescript
import winston from "winston";
const logger = winston.createLogger({
  level: "info",
  format: winston.format.json(),
  transports: [new winston.transports.File({ filename: "test.log" })],
});
logger.info("Test started", { test: test.info().title, timestamp: new Date() });
logger.error("Test failed", { error: (err as Error).message, url: page.url() });
\`\`\`

## Metrics collection

\`\`\`typescript
class MetricsCollector {
  private metrics: any[] = [];
  onTestEnd(test: any, result: any) {
    this.metrics.push({ test: test.title, status: result.status, duration: result.duration });
  }
  onEnd() {
    const total = this.metrics.length;
    const failed = this.metrics.filter(m => m.status === "failed").length;
    const durations = this.metrics.map(m => m.duration).sort((a,b) => a-b);
    const p95 = durations[Math.floor(durations.length * 0.95)];
    console.log(\`Total: \${total}, Failed: \${failed}, p95: \${p95}ms\`);
    fs.writeFileSync("metrics.json", JSON.stringify(this.metrics));
  }
}
\`\`\`

## Slack alerts

\`\`\`typescript
async function notifySlack(text: string) {
  await fetch(process.env.SLACK_WEBHOOK!, {
    method: "POST", body: JSON.stringify({ text }),
  });
}
\`\`\`

## Console log collection ze strony

\`\`\`typescript
const logs: string[] = [];
page.on("console", msg => logs.push(\`[\${msg.type()}] \${msg.text()}\`));
page.on("pageerror", err => logs.push(\`[ERROR] \${err.message}\`));
await test.info().attach("console-logs", { body: logs.join("\n"), contentType: "text/plain" });
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Logowanie, monitoring i alerty** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Winston structured logging, metrics collection, Slack alerts, console log collection, CI integration. Przed napisaniem kodu odpowiedz na trzy pytania:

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

Zagadnienie **Logowanie, monitoring i alerty** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **diagnostyki i raportowania**, a więc koncentruje się na skracaniu czasu od wykrycia awarii do zrozumienia jej przyczyny.

Zakres lekcji można streścić następująco: Winston structured logging, metrics collection, Slack alerts, console log collection, CI integration.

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

test('Logowanie, monitoring i alerty: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
    codeExamples: [`import winston from "winston";
const logger = winston.createLogger({ level: "info", format: winston.format.json(), transports: [new winston.transports.File({ filename: "test.log" })] });
logger.info("Start"); logger.error("Fail", { url: page.url() });`,
      "// Praktyczny szablon: Logowanie, monitoring i alerty\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Logowanie, monitoring i alerty', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Logowanie, monitoring i alerty', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Logowanie, monitoring i alerty\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [{ id: "ex-9-5-1", title: "Winston logger", description: "Skonfiguruj structured logging." },{ id: "ex-9-5-2", title: "Metrics collector", description: "Zbieraj duration, status, p95." },{ id: "ex-9-5-3", title: "Slack alert", description: "Skonfiguruj webhook dla failed testów." },{ id: "ex-9-5-4", title: "Console collection", description: "Zbierz logi konsoli ze strony." },
      { id: "ex-9-5-extra-5", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
      { id: "ex-9-5-extra-6", title: "Scenariusz negatywny", description: "Dodaj wariant, który celowo sprawdza błąd walidacji, brak uprawnień albo niepoprawną konfigurację." },
    ],
    quiz: [{ id: "q9-5-1", question: "Structured logging?", options: ["Nic","JSON logi z kontekstem — łatwe do przeszukiwania","Zwykłe logi","Plugin"], correctAnswer: 1 },{ id: "q9-5-2", question: "Alert fatigue?", options: ["Nic","Za dużo nieistotnych alertów które są ignorowane","Nowy termin","Plugin"], correctAnswer: 1 },{ id: "q9-5-3", question: "Observability?", options: ["Nic","Logs + metrics + traces — pełny obraz systemu","Nowy termin","Plugin"], correctAnswer: 1 },
      { id: "q9-5-extra-4", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektóry CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q9-5-extra-5", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Logowanie, monitoring i alerty?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
      { id: "q9-5-extra-6", question: "Kiedy warto wydzielić helper lub fixture?", options: ["Po każdym pojedynczym kliknięciu", "Gdy powtarza się intencja domenowa lub kosztowna konfiguracja", "Tylko po zakończeniu projektu", "Nigdy, bo testy powinny być długie"], correctAnswer: 1, explanation: "Abstrakcja ma ukrywać powtarzalną intencję, nie zaciemniać prosty scenariusz." },
    ],
    references: [{ title: "Winston", url: "https://github.com/winstonjs/winston" },{ title: "Grafana", url: "https://grafana.com/" }],
    tipsAndTricks: ["💡 Structured logging (JSON) — łatwiej przeszukiwać niż plain text.","💡 Alert tylko na istotne zdarzenia — unikaj alert fatigue.","💡 Zbieraj metryki z każdego CI runu do analizy trendów.",
      "Dla tematu 'Logowanie, monitoring i alerty' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [{ mistake: "Brak logów", solution: "Zawsze loguj kontekst błędu (URL, test name, timestamp)." },{ mistake: "Za dużo alertów", solution: "Alert tylko gdy flaky rate > próg lub nowy typ błędu." },
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
