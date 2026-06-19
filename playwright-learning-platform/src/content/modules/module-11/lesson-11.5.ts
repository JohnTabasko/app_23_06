import type { Lesson } from "../../../renderer/types";
export const lesson11_5: Lesson = {
  id: "11.5", moduleId: 11, title: "CI/CD Best Practices i optymalizacja", duration: "90 min",
  description: "Fast feedback, caching, sharding, quality gates, flaky handling process, security, cost optimization, smoke tests, test tagging strategy",
  order: 5, difficulty: "advanced",
  tags: ["best-practices", "optimization", "caching", "quality-gates", "flaky", "security", "cost", "sharding", "smoke"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Projektujesz pipeline z fast feedback: smoke <5min na PR, full nightly
- Konfigurujesz caching npm + Playwright browsers - 10x szybciej
- Implementujesz sharding dla rownoleglego wykonania 300+ testow
- Tworzysz automatyczne quality gates blokujace zle releasy
- Stosujesz systematyczny proces obslugi flaky testow
- Zabezpieczasz pipeline: secrets, npm audit, least privilege
- Optymalizujesz koszty: spot instances, right-size runners, clean artifacts`,
    theory: `# 11.5: CI/CD Best Practices i optymalizacja

## Dlaczego dobre praktyki CI/CD sa kluczowe?

Pipeline CI/CD to "serce" automatyzacji testow. Wolny pipeline = wolny feedback. Niestabilny pipeline = ignorowane alerty. Drogi pipeline = presja na ciecia. **Cel: szybki, stabilny, tani pipeline.**

Triada dobrego pipeline:
1. **Szybkosc**: Smoke < 5 min, Full < 30 min
2. **Stabilnosc**: < 2% flaky rate, brak false positives
3. **Koszt**: Optymalne wykorzystanie runnerow

## Fast Feedback - smoke testy na PR

**Dlaczego?** Developer czeka na wynik testow zanim zmerguje PR. 5 minut = developer czeka przy biurku. 30 minut = developer robi cos innego, zapomina o PR, merguje bez sprawdźenia.

\`\`\`typescript
// playwright.config.ts - projekty z tagami
export default defineConfig({
  projects: [
    {
      name: "smoke",
      grep: /@smoke/,
      retries: 0, // Smoke musi przechodzic zawsze
    },
    {
      name: "full",
      grep: /@smoke|@regression/,
      retries: 3,
    },
  ],
});
\`\`\`

### Strategia tagowania:
- \`@smoke\`: Krytyczne sciezki - login, checkout, payment. Uruchamiane na kazdym PR.
- \`@regression\`: Pelne pokrycie. Uruchamiane nightly lub przed releasem.
- \`@slow\`: Testy wydajnośćiowe, wizualne. Uruchamiane weekendowo.

## Caching - najszybsza optymalizacja

**Ile zyskujesz?** Instalacja \`npx playwright install --with-deps\` pobiera ~500MB przegladarek. Bez cache - kazdy run pobiera od nowa. Z cache - 10x szybciej.

\`\`\`yaml
# GitHub Actions - cache dla Playwright
- uses: actions/cache@v4
  with:
    path: |
      ~/.cache/ms-playwright
      ~/.npm
    key: playwright-\${{ runner.os }}-\${{ hashFiles("package-lock.json") }}
\`\`\`

\`\`\`yaml
# Azure DevOps - cache task
- task: Cache@2
  inputs:
    key: npm | $(Agent.OS) | package-lock.json
    path: $(Pipeline.Workspace)/.npm
\`\`\`

**Co cacheowac:**
1. \`node_modułes\` (.npm cache)
2. Playwright browsers (\`~/.cache/ms-playwright\`)
3. Build artifacts (jesli aplikacja sie buduje)
4. Test data (jesli dane sa generowane)

## Sharding - rownoleglosc na sterydach

**Dlaczego?** 300 testow x 10s = 50 minut na jednym workerze. 8 shardow = 300/8 x 10s = ~6 minut. 8x szybciej.

\`\`\`yaml
# GitHub Actions - sharding
strategy:
  matrix:
    shard: [1, 2, 3, 4, 5, 6, 7, 8]
steps:
  - run: npx playwright test --shard=\${{ matrix.shard }}/8
\`\`\`

**Optymalna liczba shardow:**
- 50-100 testow: 4 shardy
- 100-300 testow: 8 shardow
- 300+ testow: 12-16 shardow
- Uwaga: więcej shardow = więcej kosztow. ROI maleje po 8-10.

## Quality Gates - zautomatyzowane blokady

\`\`\`typescript
// quality-gate.ts
import { readFileSync } from "fs";

const report = JSON.parse(readFileSync("report.json", "utf-8"));

const gates = {
  successRate: { threshold: 95, actual: report.successRate },
  criticalFailures: { threshold: 0, actual: report.criticalFailures },
  flakyRate: { threshold: 2, actual: report.flakyRate },
  duration: { threshold: 30, actual: report.durationMinutes },
};

let failed = false;
for (const [name, { threshold, actual }] of Object.entries(gates)) {
  if (actual > threshold) {
    console.error("GATE FAILED: " + name + " (" + actual + " > " + threshold + ")");
    failed = true;
  }
}
if (failed) process.exit(1);
\`\`\`

## Flaky Handling - systematyczny proces

Flaky testy to najwiekszy wrog CI. Systematyczny proces:

1. **Detect**: Uruchom suite 5-10x. Testy z roznymi statusami = flaky.
2. **Quarantine**: Przenies flaky testy do osobnej suity. Nie blokuja pipeline.
3. **Root Cause Analysis**: Trace Viewer, screenshot, logi. Znajdz przyczyne.
4. **Fix**: Nie \`waitForTimeout\`! Uzyj \`waitForSelector\`, \`waitForResponse\`.
5. **Verify**: Uruchom naprawiony test 50x. Zero faili = gotowe.
6. **Monitor**: Sledz flaky rate tydzien-do-tygodnia. Cel: <2%.

## Security w CI/CD

**Dlaczego?** CI/CD ma dostęp do sekretow (tokeny, hasla). Wyciek = katastrofa.

\`\`\`yaml
# GitHub Actions - secrets
env:
  BROWSERSTACK_TOKEN: \${{ secrets.BROWSERSTACK_TOKEN }}
  # NIGDY nie hardkoduj tokenow!
\`\`\`

### Security checklist:
- [ ] Sekrety tylko przez secrets manager (GitHub Secrets, Azure Key Vault)
- [ ] Rotacja tokenow co 90 dni
- [ ] Least privilege - token CI ma minimalne uprawnienia
- [ ] \`npm audit\` w pipeline przed testami
- [ ] Container scanning (Trivy, Snyk) dla obrazow Docker
- [ ] Brak sekretow w logach (używaj \`::add-mask::\` w GitHub Actions)

## Cost Optimization

| Optymalizacja | Oszczednosc | Trudnosc |
|--------------|------------|----------|
| Cache npm + browsers | 5-10x szybciej | Latwa |
| Shard 4-8 workerow | 4-8x szybciej | Latwa |
| Spot/Preemptible instances | 60-90% taniej | Srednia |
| Retry only on CI (nie lokalnie) | Mniej CPU | Latwa |
| Clean artifacts (7 days TTL) | Mniej storage | Latwa |
| Right-size runners (nie over-provision) | 30-50% | Srednia |

**Zasada:** Nie optymalizuj kosztow kosztem stabilnośći. Taniej stracic $100/miesiac niz stracic zaufanie zespolu przez niestabilny pipeline.

## Podsumowanie

Najlepszy pipeline CI/CD to taki o którym nikt nie mysli. Testy przechodza szybko, stabilnie, bez false positives. Kluczowe elementy: smoke <5min na PR, caching 10x, sharding 4-8x, quality gates automatyczne, systematyczny proces na flaky testy. Inwestycja w pipeline zwraca sie kazdego dnia - przy kazdym PR, kazdym deployu.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **CI/CD Best Practices i optymalizacja** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **CI/CD**, a więc koncentruje się na włączaniu testów w proces dostarczania oprogramowania i budowaniu bramek jakości.

Zakres lekcji można streścić następująco: Fast feedback, caching, sharding, quality gates, flaky handling process, security, cost optimization, smoke tests, test tagging strategy.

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

\`\`\`yaml
name: quality-gate
on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run lint
      - run: npm run build
      - run: npx playwright test
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report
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
    codeExamples: [
      `// Smoke tests - szybki feedback na PR
// playwright.config.ts
projects: [
  { name: "smoke", grep: /@smoke/, retries: 0 },
  { name: "full", grep: /@smoke|@regression/, retries: 3 },
]`,
      `// GitHub Actions - caching
- uses: actions/cache@v4
  with:
    path: |
      ~/.cache/ms-playwright
      ~/.npm
    key: playwright-\${{ runner.os }}-\${{ hashFiles("package-lock.json") }}`,
      `// Sharding - 8 workerow
strategy:
  matrix:
    shard: [1, 2, 3, 4, 5, 6, 7, 8]
steps:
  - run: npx playwright test --shard=\${{ matrix.shard }}/8`,
      `// Quality gate
if (successRate < 95 || criticalFailures > 0) {
  console.error("GATE FAILED");
  process.exit(1);
}`,
      `// Flaky handling pipeline
// 1. Detect: npx playwright test --repeat-each=10
// 2. Quarantine: przenies do flaky.spec.ts
// 3. Fix: znajdz root cause, nie waitForTimeout
// 4. Verify: npx playwright test --repeat-each=50`
    ],
    exercises: [
      { id: "ex-11-5-1", title: "Fast feedback setup", description: "Skonfiguruj 2 projekty: smoke (@smoke) i full. Zmierz czas smoke - czy <5min?" },
      { id: "ex-11-5-2", title: "Caching", description: "Dodaj actions/cache@v4 do pipeline. Porownaj czas wykonania przed i po." },
      { id: "ex-11-5-3", title: "Sharding", description: "Skonfiguruj sharding na 4 workerow. Zmierz całkowity czas vs 1 worker." },
      { id: "ex-11-5-4", title: "Quality Gates", description: "Zaimplementuj skrypt quality-gate.ts. Dodaj do pipeline po testach." },
      { id: "ex-11-5-5", title: "Flaky process", description: "Uruchom process detect-quarantine-fix-verify dla istniejacych flaky testow." },
      { id: "ex-11-5-6", title: "Security audit", description: "Sprawdz pipeline: czy sekrety w secrets manager? Czy npm audit przechodzi?" }
    ],
    quiz: [
      { id: "q11-5-1", question: "Cel czasu smoke testow:", options: ["30 min", "<5 minut", "60 min", "Bez znaczenia"], correctAnswer: 1 },
      { id: "q11-5-2", question: "Caching daje:", options: ["Nic", "5-10x szybsze runy", "2x", "Wolniej"], correctAnswer: 1 },
      { id: "q11-5-3", question: "Sharding 8 workerow daje:", options: ["Nic", "~8x szybciej", "2x", "Wolniej"], correctAnswer: 1 },
      { id: "q11-5-4", question: "Quality gates sluza do:", options: ["Nic", "Automatyczna blokada zlych releasow", "Szybsze testy", "Estetyka"], correctAnswer: 1 },
      { id: "q11-5-5", question: "Co robic z flaky testem?", options: ["Usunac", "Quarantine -> Fix -> Verify", "Zignorowac", "Dodac retry"], correctAnswer: 1 },
      { id: "q11-5-6", question: "Sekrety w CI przechowujemy w:", options: ["Kodzie", "Secrets manager", "README", "Slack"], correctAnswer: 1 },
      { id: "q11-5-7", question: "Spot instances oszczedzaja:", options: ["Nic", "60-90% kosztow", "10%", "Bez znaczenia"], correctAnswer: 1 },
      { id: "q11-5-8", question: "Strategia tagowania - @slow to:", options: ["Krytyczne sciezki", "Testy wydajnośćiowe weekendowe", "Wszystkie testy", "Unit testy"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright CI Guide", url: "https://playwright.dev/docs/ci" },
      { title: "GitHub Actions Cache", url: "https://github.com/actions/cache" },
      { title: "Playwright Sharding", url: "https://playwright.dev/docs/test-sharding" },
      { title: "GitHub Actions Security", url: "https://docs.github.com/en/actions/security-guides" }
    ],
    tipsAndTricks: [
      "Cache = najlatwiejsza optymalizacja. 10x szybciej za 5 linii YAML.",
      "Smoke na PR (<5min), full nightly, slow weekendowo.",
      "Shard 4-8 workerow. Wiecej niz 10 = malejacy ROI.",
      "Quality gates automatyczne - zero ludzkiej decyzji.",
      "Flaky testy: detect -> quarantine -> fix -> verify. Nie usuwaj!",
      "Sekrety tylko przez secrets manager. Rotacja co 90 dni."
    ],
    commonMistakes: [
      { mistake: "Brak cache", solution: "Kazdy run pobiera 500MB przegladarek. 10x wolniej. Dodaj cache od razu." },
      { mistake: "Testy bez tagow", solution: "Nie da sie rozroznic smoke od full. Taguj @smoke, @regression, @slow." },
      { mistake: "Usuwanie flaky testow", solution: "Ukrywasz problem, tracisz pokrycie. Quarantine + fix." },
      { mistake: "Hardkodowane tokeny", solution: "Wyciek sekretow. Tylko secrets manager." }
    ],
  },
};
