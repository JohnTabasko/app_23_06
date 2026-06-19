import type { Lesson } from "../../../renderer/types";
export const lesson13_5: Lesson = {
  id: "13.5", moduleId: 13, title: "Monitorowanie wydajności i Continuous Performance", duration: "90 min",
  description: "Prometheus, Grafana, performance regression detection, CI performance budgets, alerting, long-term tracking, Pushgateway, baseline comparison, PostgreSQL metrics",
  order: 5, difficulty: "advanced",
  tags: ["monitoring", "Prometheus", "Grafana", "regression", "alerting", "baseline", "continuous-performance", "metrics"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Implementujesz monitoring wydajności: Prometheus + Grafana
- Wykrywasz performance regression automatycznie przez porownanie z baseline
- Konfigurujesz CI performance budgets z alertami Slack
- Zapisujesz metryki do bazy czasu dla dlugoterminowych trendow
- Masz strategie alertowania: info/warning/critical/emergency
- Rozumiesz architekture Continuous Performance: mierz -> zapisz -> wizualizuj -> alertuj`,
    theory: `# 13.5: Monitorowanie wydajności i Continuous Performance

## Dlaczego monitorowac wydajność ciagle?

Jednorazowy test wydajności to jak jednorazowy pomiar cisnienia - nic nie mowi o trendzie. Strona dzialala szybko wczoraj. Dzisiaj developer dodal nowy npm package. Jutro strona laduje sie 2x dluzej. **Bez monitoringu nikt tego nie zauwazy.**

**Continuous Performance to filozofia:**
1. Mierzysz metryki przy KAZDYM pushu
2. Zapisujesz do bazy czasu (Prometheus, InfluxDB)
3. Wizualizujesz trendy (Grafana)
4. Alertujesz gdy metryka przekracza prog
5. Blokujesz PR który psuje wydajność

## Architektura monitoringu

\`\`\`
Playwright Tests -> JSON metrics -> Prometheus Pushgateway -> Prometheus -> Grafana
                                                         |
                                                         v
                                                   AlertManager -> Slack/Email
\`\`\`

## Prometheus + Grafana - konfiguracja

### Krok 1: Pushgateway - wysylanie metryk z testow
\`\`\`typescript
// reporter-metrics.ts
import { FullResult } from "@playwright/test/reporter";
import fetch from "node-fetch";

class MetricsReporter implements Reporter {
  async onEnd(result: FullResult) {
    const metrics = {
      totalDuration: result.duration,
      status: result.status,
    };

    // Push do Prometheus Pushgateway
    await fetch("http://prometheus-pushgateway:9091/metrics/job/playwright", {
      method: "POST",
      body: \`playwright_duration_ms \${result.duration}\nplaywright_status{status="\${result.status}"} 1\nplaywright_timestamp \${Date.now()}\`,
    });
  }
}
\`\`\`

### Krok 2: Prometheus - zbieranie metryk
\`\`\`yaml
# prometheus.yml
scrape_configs:
  - job_name: playwright
    static_configs:
      - targets: ["pushgateway:9091"]
\`\`\`

### Krok 3: Grafana - dashboard
\`\`\`json
{
  "dashboard": {
    "title": "Playwright Performance",
    "panels": [
      { "title": "Test Duration (7d trend)", "type": "graph" },
      { "title": "Success Rate %", "type": "stat" },
      { "title": "Slowest 10 Tests", "type": "table" },
      { "title": "Flaky Test Count", "type": "stat" }
    ]
  }
}
\`\`\`

## Performance Regression Detection

\`\`\`typescript
// performance-regression.ts
import { readFileSync } from "fs";

interface Baseline {
  testName: string;
  avgDuration: number;
  p95Duration: number;
}

function detectRegression(current: Baseline, baseline: Baseline): boolean {
  const threshold = 1.2; // 20% pogorszenie
  if (current.avgDuration > baseline.avgDuration * threshold) {
    console.error(
      "REGRESSION: " + current.testName +
      " - " + current.avgDuration + "ms vs baseline " + baseline.avgDuration + "ms"
    );
    return true;
  }
  return false;
}

// Zapisz baseline po mergu, porownuj przy kazdym PR
const baseline = JSON.parse(readFileSync("baseline.json", "utf-8"));
const current = JSON.parse(readFileSync("current.json", "utf-8"));

let hasRegression = false;
for (const test of current) {
  const base = baseline.find(b => b.testName === test.testName);
  if (base && detectRegression(test, base)) hasRegression = true;
}

if (hasRegression) {
  console.error("Performance regression detected!");
  process.exit(1);
}
\`\`\`

## CI Performance Budgets

\`\`\`yaml
# GitHub Actions - performance gate
jobs:
  performance:
    steps:
      - run: npx playwright test --grep "@perf"
      - name: Performance Regression Check
        run: node scripts/performance-regression.js
      - name: Alert on Regression
        if: failure()
        uses: slackapi/slack-github-action@v1
        with:
          payload: |
            { "text": ":warning: Performance regression detected in PR!" }
\`\`\`

## Alerting Strategy

| Poziom | Warunek | Akcja |
|--------|---------|-------|
| Info | Duration > baseline + 5% | Log only |
| Warning | Duration > baseline + 15% | Slack message |
| Critical | Duration > baseline + 30% | Blokada PR + email |
| Emergency | Duration > baseline + 50% | PagerDuty/on-call |

## Long-Term Performance Tracking

\`\`\`sql
-- Metryki testow w PostgreSQL
CREATE TABLE test_performance (
  id SERIAL PRIMARY KEY,
  test_name VARCHAR(255),
  duration_ms INTEGER,
  status VARCHAR(20),
  browser VARCHAR(50),
  run_at TIMESTAMP DEFAULT NOW()
);

-- Znajdz testy które staly sie wolniejsze w ciagu 30 dni
SELECT
  test_name,
  AVG(duration_ms) FILTER (WHERE run_at > NOW() - INTERVAL "7 days") as last_week,
  AVG(duration_ms) FILTER (WHERE run_at BETWEEN NOW() - INTERVAL "30 days" AND NOW() - INTERVAL "7 days") as previous,
  (AVG(duration_ms) FILTER (WHERE run_at > NOW() - INTERVAL "7 days")) /
  NULLIF(AVG(duration_ms) FILTER (WHERE run_at BETWEEN NOW() - INTERVAL "30 days" AND NOW() - INTERVAL "7 days")), 0) as ratio
FROM test_performance
GROUP BY test_name
HAVING AVG(duration_ms) FILTER (WHERE run_at > NOW() - INTERVAL "7 days") >
       AVG(duration_ms) FILTER (WHERE run_at BETWEEN NOW() - INTERVAL "30 days" AND NOW() - INTERVAL "7 days")) * 1.2;
\`\`\`

## Podsumowanie

Continuous Performance to nie jednorazowy audyt - to proces. Mierz metryki przy kazdym pushu, zapisuj do bazy czasu, wizualizuj trendy, alertuj o regresji, blokuj PR które psuja wydajność. Bez monitoringu nie wiesz czy Twoja strona jest dzisiaj wolniejsza niz wczoraj. Z monitoringiem - wiesz zanim uzytkownicy zauwaza.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Monitorowanie wydajności i Continuous Performance** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **testów niefunkcjonalnych**, a więc koncentruje się na wydajności, bezpieczeństwie, dostępności, regresji wizualnej i zgodności.

Zakres lekcji można streścić następująco: Prometheus, Grafana, performance regression detection, CI performance budgets, alerting, long-term tracking, Pushgateway, baseline comparison, PostgreSQL metrics.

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

test('Monitorowanie wydajności i Continuous Performance: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
    codeExamples: [
      `// Pushgateway - wysylanie metryk
await fetch("http://pushgateway:9091/metrics/job/playwright", {
  method: "POST",
  body: \`playwright_duration_ms \${duration}\nplaywright_status 1\`,
});`,
      `// Performance regression detection
function detectRegression(current: Baseline, baseline: Baseline) {
  if (current.avgDuration > baseline.avgDuration * 1.2) {
    console.error("REGRESSION: " + current.avgDuration + "ms");
    return true;
  }
  return false;
}`,
      `// CI performance gate
jobs:
  performance:
    steps:
      - run: npx playwright test --grep "@perf"
      - name: Check Regression
        run: node scripts/performance-regression.js`,
      `// PostgreSQL - long term tracking
SELECT test_name, AVG(duration_ms)
FROM test_performance
WHERE run_at > NOW() - INTERVAL "30 days"
GROUP BY test_name
HAVING AVG(duration_ms) > baseline * 1.2;`
    ],
    exercises: [
      { id: "ex-13-5-1", title: "Prometheus + Grafana", description: "Uruchom lokalnie Prometheus + Grafana (docker-compose). Podepnij Pushgateway. Wyslij 1 metryke z testow." },
      { id: "ex-13-5-2", title: "Grafana dashboard", description: "Stworz dashboard z 4 panelami: duration trend, success rate, slowest tests, flaky count." },
      { id: "ex-13-5-3", title: "Regression detection", description: "Zaimplementuj skrypt performance-regression.ts. Porownaj 2 runy - czy wykrywa regresje?" },
      { id: "ex-13-5-4", title: "CI performance gate", description: "Dodaj performance gate do pipeline: testy @perf + regression check + alert na Slack." },
      { id: "ex-13-5-5", title: "Baseline management", description: "Stworz system baseline: zapisuj po mergu do main, porownuj na PR." },
      { id: "ex-13-5-6", title: "Long-term tracking", description: "Skonfiguruj PostgreSQL. Zapisz metryki z 10 runow. Znajdz testy z trendem wzrostowym." }
    ],
    quiz: [
      { id: "q13-5-1", question: "Po co Continuous Performance?", options: ["Dla estetyki", "Zeby wykryc regresje zanim uzytkownicy zauwaza", "Raz w roku", "Bez potrzeby"], correctAnswer: 1 },
      { id: "q13-5-2", question: "Prometheus sluzy do:", options: ["Nic", "Zbierania i przechowywania metryk czasu", "Testowania", "Deploy"], correctAnswer: 1 },
      { id: "q13-5-3", question: "Grafana sluzy do:", options: ["Nic", "Wizualizacji dashboardow z metryk", "Testowania", "Kompilacji"], correctAnswer: 1 },
      { id: "q13-5-4", question: "Performance regression =", options: ["Szybsze testy", "Test wolniejszy o >20% od baseline", "Nowy test", "Bug"], correctAnswer: 1 },
      { id: "q13-5-5", question: "Baseline to:", options: ["Nic", "Referencyjny pomiar wydajności", "Nowy test", "Bug"], correctAnswer: 1 },
      { id: "q13-5-6", question: "Kiedy alertowac?", options: ["Nigdy", "Gdy duration > baseline + 15%", "Zawsze", "Raz w miesiacu"], correctAnswer: 1 },
      { id: "q13-5-7", question: "Pushgateway w Prometheus:", options: ["Nic", "Posrednik dla krotkotrwalych jobow (testow)", "Baza danych", "Plugin"], correctAnswer: 1 },
      { id: "q13-5-8", question: "SQL do sledzenia trendow:", options: ["Nic", "AVG(duration) group by test_name over time", "SELECT *", "DROP TABLE"], correctAnswer: 0 }
    ],
    references: [
      { title: "Prometheus", url: "https://prometheus.io/" },
      { title: "Grafana", url: "https://grafana.com/" },
      { title: "Prometheus Pushgateway", url: "https://prometheus.io/docs/practices/pushing/" },
      { title: "Playwright Custom Reporter", url: "https://playwright.dev/docs/test-reporters#custom-reporters" }
    ],
    tipsAndTricks: [
      "Prometheus + Grafana = industry standard. Darmowe, self-hosted, ogromna spolecznosc.",
      "Baseline aktualizuj po kazdym mergu do main. Nie porownuj do starej baseline.",
      "Alerty: nie spamuj. info -> warning -> critical -> emergency. Eskalacja.",
      "Pushgateway dla krotkotrwalych jobow. Testy koncza sie szybko, Prometheus nie zdazy scrapowac.",
      "Long-term tracking: 30 dni to minimum. Trend roczny daje pelen obraz.",
      "Performance regression gate w CI: blokuj PR które psuja wydajność >20%."
    ],
    commonMistakes: [
      { mistake: "Brak monitoringu", solution: "Nie wiesz czy strona jest wolniejsza. Mierz przy kazdym pushu." },
      { mistake: "Stale progi alertow", solution: "Co bylo wolne rok temu jest normalne dzis. Aktualizuj baseline." },
      { mistake: "Alerty tylko na Slack", solution: "Slack jest łatwy do zignorowania. Krytyczne alerty -> email/PagerDuty." },
      { mistake: "Tylko srednia, bez percentyli", solution: "Srednia ukrywa outliers. Uzywaj p50, p95, p99." }
    ],
  },
};
