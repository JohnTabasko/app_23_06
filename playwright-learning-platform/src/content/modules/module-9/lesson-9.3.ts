import type { Lesson } from "../../../renderer/types";
export const lesson9_3: Lesson = {
  id: "9.3", moduleId: 9, title: "Obsługa błędów i odzyskiwanie", duration: "90 min",
  description: "Try-catch z kontekstem, retry z exponential backoff, soft assertions, cleanup guarantee, Circuit Breaker",
  order: 3, difficulty: "intermediate",
  tags: ["error-handling","retry","soft-assertions","cleanup","circuit-breaker"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał: zbierać kontekst błędów (screenshot, URL, logi), implementować retry z exponential backoff, używać expect.soft() do wielu asercji, gwarantować cleanup przez finally.`,
    theory: `# 9.3: Obsługa błędów i odzyskiwanie

## Dlaczego sama obsługa błędów nie wystarcza?

Złapanie błędu (\`catch\`) to dopiero początek. **Kluczowe jest zebranie kontekstu** zanim błąd zostanie przekazany dalej. Bez kontekstu (screenshot, URL, stan strony) debugowanie failującego testu to zgadywanie.

## Try-catch z kontekstem

\`\`\`typescript
test("logowanie z pełnym kontekstem błędu", async ({ page }) => {
  try {
    await page.goto("/login");
    await page.getByTestId("submit").click();
    await expect(page.locator(".success")).toBeVisible({ timeout: 5000 });
  } catch (err) {
    // Zbierz maksimum kontekstu ZANIM rethrow
    await page.screenshot({ path: "error.png", fullPage: true });
    console.log("URL przy błędzie:", page.url());
    console.log("Tytuł strony:", await page.title());
    throw err; // ZAWSZE rethrow — nie połykaj błędów!
  }
});
\`\`\`

## Retry z exponential backoff

Gdy testujesz zewnętrzne API lub niestabilne elementy, proste retry z tym samym opóźnieniem może nie wystarczyć. Exponential backoff zwiększa odstęp między próbami: 1s → 2s → 4s → 8s. Daje to usłudze czas na regenerację.

\`\`\`typescript
async function retry<T>(fn: () => Promise<T>, max = 3, delay = 1000): Promise<T> {
  for (let i = 0; i < max; i++) {
    try { return await fn(); }
    catch (e) { if (i === max - 1) throw e; }
    await new Promise(r => setTimeout(r, delay * Math.pow(2, i))); // 1s, 2s, 4s
  }
  throw new Error("unreachable");
}
\`\`\`

## Soft assertions — zbierz wszystkie błędy naraz

\`expect.soft()\` nie przerywa testu przy pierwszym błędzie — kontynuuje wykonanie i zbiera wszystkie błędy. Na końcu testu, jeśli jakikolwiek soft assertion failnął, test jest FAILED. **Zaleta**: widzisz wszystkie problemy na stronie od razu, zamiast poprawiać po kolei.

\`\`\`typescript
test("walidacja całej strony", async ({ page }) => {
  await page.goto("/dashboard");
  await expect.soft(page.locator(".header")).toBeVisible();
  await expect.soft(page.locator(".nav")).toBeVisible();
  await expect.soft(page.locator(".footer")).toBeVisible();
  // Test failuje na końcu jeśli KTÓRAKOLWIEK asercja failnęła — widzisz WSZYSTKIE
});
\`\`\`

## Cleanup guarantee — finally i afterEach

Kod w \`finally\` wykonuje się ZAWSZE — nawet jeśli test failnie. Idealne do sprzątania utworzonych danych.

\`\`\`typescript
let userId: string | undefined;
try {
  const resp = await request.post("/api/users", { data: { name: "Test" } });
  userId = (await resp.json()).id;
} finally {
  if (userId) await request.delete(\`/api/users/\${userId}\`).catch(() => {});
}
\`\`\`

## Circuit Breaker — kiedy przestać próbować

Gdy zewnętrzna usługa nie odpowiada, Circuit Breaker przerywa próby na określony czas, zapobiegając kaskadowym błędom.

\`\`\`typescript
class CircuitBreaker {
  private failures = 0; private state = "CLOSED"; private lastFailure = 0;
  async execute<T>(fn: () => Promise<T>, threshold = 3, resetTimeout = 30000): Promise<T> {
    if (this.state === "OPEN" && Date.now() - this.lastFailure < resetTimeout)
      throw new Error("Circuit breaker OPEN");
    try { const r = await fn(); this.failures = 0; this.state = "CLOSED"; return r; }
    catch (e) { this.failures++; this.lastFailure = Date.now();
      if (this.failures >= threshold) this.state = "OPEN"; throw e; }
  }
}
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Obsługa błędów i odzyskiwanie** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Try-catch z kontekstem, retry z exponential backoff, soft assertions, cleanup guarantee, Circuit Breaker. Przed napisaniem kodu odpowiedz na trzy pytania:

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

Zagadnienie **Obsługa błędów i odzyskiwanie** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **diagnostyki i raportowania**, a więc koncentruje się na skracaniu czasu od wykrycia awarii do zrozumienia jej przyczyny.

Zakres lekcji można streścić następująco: Try-catch z kontekstem, retry z exponential backoff, soft assertions, cleanup guarantee, Circuit Breaker.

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

test('Obsługa błędów i odzyskiwanie: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
    codeExamples: [`async function retry<T>(fn: () => Promise<T>, max=3, d=1000): Promise<T> { for(let i=0;i<max;i++){try{return await fn()}catch(e){if(i===max-1)throw e} await new Promise(r=>setTimeout(r,d*Math.pow(2,i)))} throw new Error("unreachable"); }`,
      "// Praktyczny szablon: Obsługa błędów i odzyskiwanie\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Obsługa błędów i odzyskiwanie', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Obsługa błędów i odzyskiwanie', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Obsługa błędów i odzyskiwanie\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [{ id: "ex-9-3-1", title: "Try-catch z kontekstem", description: "Zbierz screenshot, URL i logi przed rethrow." },{ id: "ex-9-3-2", title: "Retry z exponential backoff", description: "Zaimplementuj retry(fn, 3, 1000)." },{ id: "ex-9-3-3", title: "Soft assertions", description: "Użyj expect.soft() do sprawdźenia 5 elementów." },{ id: "ex-9-3-4", title: "Cleanup guarantee", description: "Dodaj finally z DELETE dla utworzonych zasobów." },{ id: "ex-9-3-5", title: "Circuit Breaker", description: "Zaimplementuj CircuitBreaker dla zewnętrznego API." },
      { id: "ex-9-3-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ],
    quiz: [{ id: "q9-3-1", question: "Co to jest exponential backoff?", options: ["Stałe opóźnienie","Opóźnienie rośnie wykładniczo: 1s,2s,4s,8s","Natychmiastowe","Brak opóźnienia"], correctAnswer: 1 },{ id: "q9-3-2", question: "Co robi expect.soft()?", options: ["Nic","Nie przerywa testu — zbiera wszystkie błędy","Przerywa test","Ignoruje błędy"], correctAnswer: 1 },{ id: "q9-3-3", question: "Dlaczego trzeba rethrow w catch?", options: ["Nie trzeba","Bez rethrow test przechodzi mimo błędu","Dla wydajności","Dla czytelności"], correctAnswer: 1 },{ id: "q9-3-4", question: "Co to Circuit Breaker?", options: ["Nic","Wzorzec przerywający próby gdy usługa nie odpowiada","Nowy test","Plugin"], correctAnswer: 1 },{ id: "q9-3-5", question: "Kiedy finally jest lepsze od afterEach?", options: ["Nigdy","Oba gwarantują wykonanie — finally jest wewnątrz testu, afterEach globalnie","finally nie działa","afterEach nie działa"], correctAnswer: 1 },
      { id: "q9-3-extra-6", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektóry CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
    ],
    references: [{ title: "Playwright Debugging Guide", url: "https://playwright.dev/docs/debug" }],
    tipsAndTricks: ["💡 ZAWSZE rethrow błąd po zebraniu kontekstu.","💡 expect.soft() pokazuje wszystkie problemy od razu.","💡 Circuit Breaker chroni przed kaskadowymi błędami.","💡 finally gwarantuje cleanup nawet przy fail.",
      "Dla tematu 'Obsługa błędów i odzyskiwanie' zapisuj decyzje projektowe obok testu: co sprawdźamy, czego celowo nie sprawdźamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [{ mistake: "Pusty catch bez rethrow", solution: "Test przechodzi mimo błędu. Zawsze rethrow." },{ mistake: "Brak kontekstu w catch", solution: "Zbierz screenshot, URL, stan strony przed rethrow." },{ mistake: "Połykanie błędów w cleanup", solution: "Używaj .catch(() => {}) w cleanup." },
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
    ],
  },
};
