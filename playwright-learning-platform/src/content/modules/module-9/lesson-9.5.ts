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
\`\`\``,
    codeExamples: [`import winston from "winston";
const logger = winston.createLogger({ level: "info", format: winston.format.json(), transports: [new winston.transports.File({ filename: "test.log" })] });
logger.info("Start"); logger.error("Fail", { url: page.url() });`],
    exercises: [{ id: "ex-9-5-1", title: "Winston logger", description: "Skonfiguruj structured logging." },{ id: "ex-9-5-2", title: "Metrics collector", description: "Zbieraj duration, status, p95." },{ id: "ex-9-5-3", title: "Slack alert", description: "Skonfiguruj webhook dla failed testów." },{ id: "ex-9-5-4", title: "Console collection", description: "Zbierz logi konsoli ze strony." }],
    quiz: [{ id: "q9-5-1", question: "Structured logging?", options: ["Nic","JSON logi z kontekstem — łatwe do przeszukiwania","Zwykłe logi","Plugin"], correctAnswer: 1 },{ id: "q9-5-2", question: "Alert fatigue?", options: ["Nic","Za dużo nieistotnych alertów które są ignorowane","Nowy termin","Plugin"], correctAnswer: 1 },{ id: "q9-5-3", question: "Observability?", options: ["Nic","Logs + metrics + traces — pełny obraz systemu","Nowy termin","Plugin"], correctAnswer: 1 }],
    references: [{ title: "Winston", url: "https://github.com/winstonjs/winston" },{ title: "Grafana", url: "https://grafana.com/" }],
    tipsAndTricks: ["💡 Structured logging (JSON) — łatwiej przeszukiwać niż plain text.","💡 Alert tylko na istotne zdarzenia — unikaj alert fatigue.","💡 Zbieraj metryki z każdego CI runu do analizy trendów."],
    commonMistakes: [{ mistake: "Brak logów", solution: "Zawsze loguj kontekst błędu (URL, test name, timestamp)." },{ mistake: "Za dużo alertów", solution: "Alert tylko gdy flaky rate > próg lub nowy typ błędu." }],
  },
};
