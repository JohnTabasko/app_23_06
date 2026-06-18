import type { Lesson } from "../../../renderer/types";
export const lesson13_5: Lesson = {
  id: "13.5", moduleId: 13, title: "Monitorowanie wydajnosci i Continuous Performance", duration: "90 min",
  description: "Prometheus, Grafana, performance regression detection, CI performance budgets, alerting, long-term tracking, Pushgateway, baseline comparison, PostgreSQL metrics",
  order: 5, difficulty: "advanced",
  tags: ["monitoring", "Prometheus", "Grafana", "regression", "alerting", "baseline", "continuous-performance", "metrics"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Implementujesz monitoring wydajnosci: Prometheus + Grafana
- Wykrywasz performance regression automatycznie przez porownanie z baseline
- Konfigurujesz CI performance budgets z alertami Slack
- Zapisujesz metryki do bazy czasu dla dlugoterminowych trendow
- Masz strategie alertowania: info/warning/critical/emergency
- Rozumiesz architekture Continuous Performance: mierz -> zapisz -> wizualizuj -> alertuj`,
    theory: `# 13.5: Monitorowanie wydajnosci i Continuous Performance

## Dlaczego monitorowac wydajnosc ciagle?

Jednorazowy test wydajnosci to jak jednorazowy pomiar cisnienia - nic nie mowi o trendzie. Strona dzialala szybko wczoraj. Dzisiaj developer dodal nowy npm package. Jutro strona laduje sie 2x dluzej. **Bez monitoringu nikt tego nie zauwazy.**

**Continuous Performance to filozofia:**
1. Mierzysz metryki przy KAZDYM pushu
2. Zapisujesz do bazy czasu (Prometheus, InfluxDB)
3. Wizualizujesz trendy (Grafana)
4. Alertujesz gdy metryka przekracza prog
5. Blokujesz PR ktory psuje wydajnosc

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

-- Znajdz testy ktore staly sie wolniejsze w ciagu 30 dni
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

Continuous Performance to nie jednorazowy audyt - to proces. Mierz metryki przy kazdym pushu, zapisuj do bazy czasu, wizualizuj trendy, alertuj o regresji, blokuj PR ktore psuja wydajnosc. Bez monitoringu nie wiesz czy Twoja strona jest dzisiaj wolniejsza niz wczoraj. Z monitoringiem - wiesz zanim uzytkownicy zauwaza.`,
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
      { id: "q13-5-5", question: "Baseline to:", options: ["Nic", "Referencyjny pomiar wydajnosci", "Nowy test", "Bug"], correctAnswer: 1 },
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
      "Performance regression gate w CI: blokuj PR ktore psuja wydajnosc >20%."
    ],
    commonMistakes: [
      { mistake: "Brak monitoringu", solution: "Nie wiesz czy strona jest wolniejsza. Mierz przy kazdym pushu." },
      { mistake: "Stale progi alertow", solution: "Co bylo wolne rok temu jest normalne dzis. Aktualizuj baseline." },
      { mistake: "Alerty tylko na Slack", solution: "Slack jest latwy do zignorowania. Krytyczne alerty -> email/PagerDuty." },
      { mistake: "Tylko srednia, bez percentyli", solution: "Srednia ukrywa outliers. Uzywaj p50, p95, p99." }
    ],
  },
};
