import type { Lesson } from "../../../renderer/types";
export const lesson10_5: Lesson = {
  id: "10.5", moduleId: 10, title: "Zaawansowane strategie raportowania", duration: "75 min",
  description: "Multi-level reporting, executive summaries, quality gates, dashboards, automation, Slack alerts, email reports, metrics trends, Grafana integration",
  order: 5, difficulty: "intermediate",
  tags: ["reporting", "executive", "quality-gates", "dashboards", "automation", "slack", "grafana", "metrics"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Tworzysz raporty wielopoziomowe: executive summary, management, technical
- Implementujesz quality gates: success rate, critical failures, flaky rate, performance
- Budujesz dashboard z trendami (Grafana, ReportPortal)
- Automatyzujesz raportowanie: CI, cron, Slack/Teams alerty
- Generujesz email reports z formatowaniem HTML
- Rozumiesz KTO potrzebuje JAKICH informacji i DLACZEGO`,
    theory: `# 10.5: Zaawansowane strategie raportowania

## Dlaczego zaawansowane raportowanie?

Standardowy HTML report Playwright jest swietny dla developerow, ale Twoi odbiorcy to nie tylko developerzy. Leadership chce KPI. Manager chce wiedziec o ryzykach. DevOps chce metryk. **Jeden raport nie pasuje do wszystkich.**

**Problem z jednym raportem:** Wysylasz 50-stronicowy HTML report CEO. On nie ma czasu tego czytac. Chce 3 liczby: success rate, czas wykonania, critical failures. I chce to w emailu, nie w przegladarce.

## Multi-level reporting - raporty dla kazdego odbiorcy

### Poziom 1: Executive Summary (CEO, VP Engineering)

**Co zawierac:** Tylko kluczowe wskazniki. Zero technicznych detali.

| Metryka | Wartosc |
|---------|--------|
| Success Rate | 97.3% |
| Czas wykonania | 12 min 34s |
| Critical Failures | 0 |
| Flaky Tests | 3 (1.2%) |
| Pokrycie przegladarek | 3/3 (Chromium, Firefox, WebKit) |

**Dlaczego te metryki?** CEO dba o: czy mozemy wydac release? (success rate > 95%), czy testy nie spowalniaja pipeline? (czas < 15min), czy sa krytyczne bugi? (critical = 0).

### Poziom 2: Management Report (Product Manager, Tech Lead)

**Co zawierac:** Podzial na moduly, trendy tydzien-do-tygodnia, lista flaky testow.

| Modul | Testy | Pass | Fail | Flaky | Czas |
|-------|-------|------|------|-------|------|
| Auth | 45 | 45 | 0 | 1 | 2:30 |
| Checkout | 32 | 30 | 2 | 1 | 4:15 |
| Search | 28 | 28 | 0 | 0 | 1:45 |
| Admin | 55 | 53 | 2 | 1 | 3:50 |

**Dlaczego to wazne?** PM widzi ktore moduly sa niestabilne i moze priorytetyzowac fixy.

### Poziom 3: Technical Report (Developerzy, QA)

**Co zawierac:** Stack trace, screenshoty, trace, logi, dane testowe.
To standardowy HTML report Playwright + dodatkowe metadane.

## Implementacja multi-level reporting

\`\`\`typescript
import { FullResult, TestResult } from "@playwright/test/reporter";

class MultiLevelReporter implements Reporter {
  private results: any[] = [];

  onTestEnd(test: TestCase, result: TestResult) {
    this.results.push({
      title: test.title,
      status: result.status,
      duration: result.duration,
      retry: result.retry,
    });
  }

  onEnd(result: FullResult) {
    this.generateExecutiveSummary(result);
    this.generateManagementReport(result);
  }

  private generateExecutiveSummary(result: FullResult) {
    const total = this.results.length;
    const passed = this.results.filter(r => r.status === "passed").length;
    const flaky = this.results.filter(r => r.retry > 0).length;
    const summary = {
      date: new Date().toISOString(),
      successRate: ((passed / total) * 100).toFixed(1) + "%",
      totalTests: total, passed, flaky,
    };
    require("fs").writeFileSync("executive-report.json", JSON.stringify(summary, null, 2));
  }
}
\`\`\`

## Quality Gates - automatyczne blokady

**Dlaczego?** Nawet najlepszy raport jest bezuzyteczny jesli nikt go nie czyta. Quality gates automatyzuja decyzje: jesli testy nie spelniaja kryteriow, release jest automatycznie blokowany. Zero ludzkiej decyzji = zero ryzyka przeoczenia.

### Gate 1: Success Rate
\`\`\`typescript
if (successRate < 95) {
  console.error("GATE FAILED: Success rate " + successRate + "% < 95%");
  process.exit(1);
}
\`\`\`

### Gate 2: Critical Failures
\`\`\`typescript
const criticalTests = ["checkout", "login", "payment"];
const criticalFailures = this.results.filter(r =>
  criticalTests.some(ct => r.title.toLowerCase().includes(ct))
  && r.status === "failed"
);
if (criticalFailures.length > 0) {
  console.error("GATE FAILED: critical test(s) failed");
  process.exit(1);
}
\`\`\`

### Gate 3: Flaky Rate
\`\`\`typescript
const flakyRate = (flaky / total) * 100;
if (flakyRate > 2) {
  console.warn("WARNING: Flaky rate " + flakyRate.toFixed(1) + "% > 2%");
  sendSlackAlert("Flaky testow: " + flakyRate.toFixed(1) + "%");
}
\`\`\`

### Gate 4: Performance
\`\`\`typescript
const maxDuration = process.env.CI ? 15 * 60 * 1000 : 30 * 60 * 1000;
if (result.duration > maxDuration) {
  console.error("GATE FAILED: duration exceeds limit");
  process.exit(1);
}
\`\`\`

## Dashboard - wizualizacja trendow

**Dlaczego dashboard?** Pojedynczy raport pokazuje stan w jednym momencie. Dashboard pokazuje TREND. Czy success rate spada od 3 tygodni? Czy testy staja sie wolniejsze? Te pytania odpowiada tylko historia.

\`\`\`typescript
// Metric collector - zapis do bazy czasu
interface Metric {
  timestamp: string; successRate: number;
  duration: number; flakyCount: number;
}
class MetricsCollector {
  async save(metric: Metric) {
    await db.query(
      "INSERT INTO test_metrics VALUES ($1,$2,$3,$4)",
      [metric.timestamp, metric.successRate, metric.duration, metric.flakyCount]
    );
  }
}
\`\`\`

Rekomendowane narzedzia dashboardowe:
- **Grafana** + Prometheus/InfluxDB (darmowe, self-hosted)
- **Datadog** (platne, pelna obserwowalnosc)
- **Allure TestOps** (platne, dedykowane dla testow)
- **ReportPortal** (darmowe/open-source, dedykowane)

## Automatyzacja raportowania

### CI Pipeline - automatyczny raport po kazdym run
\`\`\`yaml
# .github/workflows/test.yml
jobs:
  test:
    steps:
      - run: npx playwright test
      - name: Generate Executive Report
        if: always()
        run: node reporter.js
      - name: Send Email
        if: always()
        run: node send-report.js
      - name: Upload to Dashboard
        if: always()
        run: node upload-metrics.js
\`\`\`

### Cron - raport dzienny/tygodniowy
\`\`\`bash
# Codziennie o 8:00 - raport z nightly build
0 8 * * * cd /app && npx playwright test && node reporter.js | mail -s "Daily Report" team@firma.pl

# W poniedzialek o 9:00 - raport tygodniowy
0 9 * * 1 cd /app && node weekly-report.js | mail -s "Weekly" management@firma.pl
\`\`\`

### Slack/Teams integration - alerty w czasie rzeczywistym
\`\`\`typescript
async function sendSlackAlert(message: string, level: string) {
  const emoji: Record<string,string> = { info: ":info:", warning: ":warning:", critical: ":alert:" };
  await fetch(process.env.SLACK_WEBHOOK_URL!, {
    method: "POST",
    body: JSON.stringify({ text: emoji[level] + " " + message, channel: "#qa-alerts" }),
  });
}
\`\`\`

## Email Report Template

\`\`\`html
<h2>Test Report - [date]</h2>
<table>
  <tr style="background: [color]">
    <td>Success Rate</td>
    <td style="font-size:24px">97.3%</td>
  </tr>
</table>
<p>Auto-generated by Playwright Reporter</p>
\`\`\`

## Podsumowanie

Dobre raportowanie to nie tylko ladny HTML. To system, ktory:
1. Dostarcza **wlasciwe informacje wlasciwym odbiorcom** (multi-level)
2. **Automatycznie blokuje** zle releasy (quality gates)
3. Pokazuje **trendy**, nie tylko pojedyncze wyniki (dashboard)
4. Dziala **automatycznie** (CI, cron, alerty)

Zainwestuj w raportowanie raz - korzystaj codziennie.`,
    codeExamples: [
      `// Multi-level reporter
class MultiLevelReporter implements Reporter {
  private results: any[] = [];

  onTestEnd(test: TestCase, result: TestResult) {
    this.results.push({
      title: test.title, status: result.status,
      duration: result.duration, retry: result.retry,
    });
  }

  onEnd(result: FullResult) {
    this.generateExecutiveSummary(result);
    this.generateManagementReport(result);
  }
}`,
      `// Quality Gates
if (successRate < 95) {
  console.error("GATE FAILED: " + successRate + "%");
  process.exit(1);
}`,
      `// Slack alert
async function sendSlackAlert(msg: string, level: string) {
  await fetch(process.env.SLACK_WEBHOOK_URL!, {
    method: "POST",
    body: JSON.stringify({ text: msg, channel: "#qa-alerts" }),
  });
}`,
      `// Cron: 0 8 * * * cd /app && npx playwright test && node reporter.js | mail team@firma.pl`
    ],
    exercises: [
      { id: "ex-10-5-1", title: "Executive Summary", description: "Stworz funkcje generateExecutiveSummary(). Powinna zapisac plik JSON z success rate, duration, flaky count." },
      { id: "ex-10-5-2", title: "Management Report", description: "Rozszerz reporter o generateManagementReport() - podzial na moduly, trendy, lista flaky." },
      { id: "ex-10-5-3", title: "Quality Gates", description: "Zaimplementuj 4 gaty: success rate < 95%, critical > 0, flaky > 2%, duration > limit." },
      { id: "ex-10-5-4", title: "Slack Integration", description: "Skonfiguruj Slack webhook. Wyslij alert przy failure i przy flaky rate > 2%." },
      { id: "ex-10-5-5", title: "Dashboard", description: "Zainstaluj Grafane lokalnie. Podepnij metryki testowe. Stworz dashboard z 4 panelami." },
      { id: "ex-10-5-6", title: "Email Report", description: "Stworz szablon HTML dla email reportu z kolorowymi wskaznikami i tabela metryk." }
    ],
    quiz: [
      { id: "q10-5-1", question: "Co zawiera Executive Summary?", options: ["Stack trace", "Tylko kluczowe KPI", "Wszystkie logi", "Screenshoty"], correctAnswer: 1 },
      { id: "q10-5-2", question: "Quality gate przy success rate < 95%?", options: ["Nic", "Blokuje release (exit 1)", "Wysyla email", "Ignoruje"], correctAnswer: 1 },
      { id: "q10-5-3", question: "Do czego sluzy dashboard?", options: ["Pokazuje trendy w czasie", "Pokazuje pojedynczy run", "Zastepuje testy", "Nic"], correctAnswer: 0 },
      { id: "q10-5-4", question: "Jak czesto raport executive?", options: ["Tylko przy fail", "Codziennie", "Raz w tygodniu", "Nigdy"], correctAnswer: 2 },
      { id: "q10-5-5", question: "Co NIE jest celem multi-level?", options: ["Info dla wlasciwych odbiorcow", "Jeden raport dla wszystkich", "Oddzielenie KPI od detali", "Szybsze decyzje"], correctAnswer: 1 },
      { id: "q10-5-6", question: "Narzedzie do dashboardu?", options: ["ESLint", "Grafana", "Prettier", "Husky"], correctAnswer: 1 },
      { id: "q10-5-7", question: "Flaky rate > 2% - co robimy?", options: ["Blokujemy", "Wysylamy alert", "Ignorujemy", "Usuwamy"], correctAnswer: 1 },
      { id: "q10-5-8", question: "Co daje automatyzacja raportowania?", options: ["Nic", "Raporty generuja sie same", "Szybsze testy", "Mniej kodu"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Reporters", url: "https://playwright.dev/docs/test-reporters" },
      { title: "Allure Report", url: "https://allurereport.org/" },
      { title: "ReportPortal", url: "https://reportportal.io/" },
      { title: "Grafana", url: "https://grafana.com/" },
      { title: "Slack Webhooks", url: "https://api.slack.com/messaging/webhooks" }
    ],
    tipsAndTricks: [
      "Dostosuj poziom detali do odbiorcy - CEO chce 3 liczby, dev chce stack trace.",
      "Quality gates niech beda automatyczne - zero ludzkiej decyzji.",
      "Dashboard pokazuje trendy - jeden zielony run nic nie mowi.",
      "Slack alerty ustaw na kanale #qa-alerts - nie spamuj #general.",
      "Raport email formatuj HTML-em - nikt nie czyta plain text z tabelkami.",
      "Separuj generacje raportu od wysylki - latwiej testowac."
    ],
    commonMistakes: [
      { mistake: "Ten sam raport dla wszystkich", solution: "CEO dostaje 50 stron HTML. Rozdziel poziomy raportowania." },
      { mistake: "Brak quality gates", solution: "Testy przechodza na 90% ale nikt nie blokuje. Wprowadz automatyczne gaty." },
      { mistake: "Brak trendow", solution: "Nie widac spadku success rate. Zapisz metryki do bazy czasu." },
      { mistake: "Alerty na nieodpowiednim kanale", solution: "Spam na #general irytuje. Wydziel #qa-alerts." }
    ],
  },
};
