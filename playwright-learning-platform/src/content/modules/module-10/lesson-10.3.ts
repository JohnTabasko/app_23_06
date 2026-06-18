import type { Lesson } from "../../../renderer/types";
export const lesson10_3: Lesson = {
  id: "10.3", moduleId: 10, title: "Analityka testów i metryki", duration: "90 min",
  description: "Metrics collection, success rate, p95, Grafana, flakiness detection", order: 3, difficulty: "intermediate", tags: ["analytics","metrics","Grafana","flakiness","dashboards"],
  content: {
    objective: `Po lekcji: zbierasz metryki z każdego CI runu, obliczasz success rate, p95, tworzysz dashboardy w Grafanie, wykrywasz flaky testy.`,
    theory: `# 10.3: Analityka testów i metryki

## Dlaczego metryki są ważne?

Bez metryk nie wiesz czy Twoje testy stają się lepsze czy gorsze. **Metryki dają obiektywny obraz**: czy success rate spada, czy duration rośnie, które testy są flaky. Na podstawie trendów możesz podejmować decyzje: które testy naprawić, gdzie zoptymalizować.

## Kluczowe metryki

| Metryka | Wzór | Znaczenie |
|---------|------|-----------|
| Success rate | passed / total | Ogólna kondycja testów |
| Flakiness rate | flaky / total | Stabilność (< 2% to cel) |
| p95 duration | 95. percentyl czasów | Doświadczenie developera |
| Mean time to detect | czas od buga do faila | Skuteczność testów |

## Metrics collector — zbieranie danych

\`\`\`typescript
class MetricsCollector {
  private metrics: any[] = [];
  onTestEnd(test: any, result: any) {
    this.metrics.push({
      test: test.title,
      status: result.status,
      duration: result.duration,
      retry: result.retry,
      timestamp: Date.now(),
    });
  }
  onEnd() {
    const total = this.metrics.length;
    const failed = this.metrics.filter(m => m.status === 'failed').length;
    const durations = this.metrics.map(m => m.duration).sort((a,b) => a-b);
    const p95 = durations[Math.floor(durations.length * 0.95)];
    const p50 = durations[Math.floor(durations.length * 0.5)];
    console.log(\`Total: \${total} | Failed: \${failed} | p50: \${p50}ms | p95: \${p95}ms\`);
    fs.writeFileSync('metrics.json', JSON.stringify(this.metrics));
  }
}
\`\`\`

## Dlaczego p95 a nie średnia?

Średnia (avg) jest **wrażliwa na wartości odstające**. Jeden test trwający 5 minut zawyża średnią dla 100 testów trwających po 10 sekund. Percentyl p95 mówi: "95% testów jest szybszych niż X ms" — znacznie lepiej oddaje doświadczenie użytkownika.

## Grafana dashboard

Eksportuj metryki do InfluxDB lub Prometheus:
- \`test_success_rate\` — wykres liniowy (trend dzienny/tygodniowy)
- \`test_duration_p95\` — histogram czasów
- \`test_flaky_rate\` — licznik testów z różnymi statusami
- Alert gdy success rate < 95% lub flaky rate > 5%

## Flakiness detection — wykrywanie niestabilnych testów

\`\`\`bash
# Uruchom 10 razy, zbierz wyniki, znajdź testy z różnymi statusami
for i in {1..10}; do npx playwright test --reporter=json > run-$i.json; done
# Analiza: test który czasem pass a czasem fail = flaky
\`\`\``,
    codeExamples: [`class MetricsCollector {
  private m:any[]=[];
  onTestEnd(t,r){this.m.push({test:t.title,status:r.status,duration:r.duration})}
  onEnd(){const f=this.m.filter(x=>x.status==="failed").length;const d=this.m.map(x=>x.duration).sort((a,b)=>a-b);console.log("Failed:",f,"p95:",d[Math.floor(d.length*0.95)]);fs.writeFileSync("metrics.json",JSON.stringify(this.m));}
}`], exercises: [{ id: "ex-10-3-1", title: "Metrics collector", description: "Zaimplementuj klasę zbierającą duration, status, retry." },{ id: "ex-10-3-2", title: "Success rate", description: "Oblicz success rate z ostatnich 10 runów." },{ id: "ex-10-3-3", title: "p95 vs avg", description: "Porównaj p95 i avg — znajdź outliery." },{ id: "ex-10-3-4", title: "Grafana", description: "Eksportuj do InfluxDB i zbuduj dashboard." },{ id: "ex-10-3-5", title: "Flakiness detect", description: "Uruchom 10x i znajdź testy z różnymi statusami." }], quiz: [{ id: "q10-3-1", question: "Dlaczego p95 zamiast avg?", options: ["To samo", "p95 nie jest wrażliwy na outliery — lepiej oddaje doświadczenie", "avg jest lepsze", "Nie ma różnicy"], correctAnswer: 1 },{ id: "q10-3-2", question: "Flaky test?", options: ["Stabilny", "Czasem pass, czasem fail", "Szybki", "Wolny"], correctAnswer: 1 },{ id: "q10-3-3", question: "Success rate?", options: ["Nic", "passed / total — ogólna kondycja testów", "Nowy termin", "Plugin"], correctAnswer: 1 },{ id: "q10-3-4", question: "Co robi MetricsCollector?", options: ["Nic", "Zbiera duration, status i retry z każdego testu", "Nowy test", "Plugin"], correctAnswer: 1 }],
    references: [{ title: "Grafana", url: "https://grafana.com/" },{ title: "InfluxDB", url: "https://www.influxdata.com/" }], tipsAndTricks: ["💡 p95 lepszy niż avg — nie jest wrażliwy na outliery.","💡 Zbieraj metryki z każdego CI runu — trend mówi więcej niż pojedynczy wynik.","💡 Flaky testy naprawiaj pierwsze — niszczą zaufanie do całej automatyzacji."], commonMistakes: [{ mistake: "Tylko avg", solution: "Używaj percentyli (p50, p95, p99) — dają pełniejszy obraz." },{ mistake: "Brak historii", solution: "Zapisuj metryki z timestampem — pojedynczy run nic nie mówi." }],
  },
};
