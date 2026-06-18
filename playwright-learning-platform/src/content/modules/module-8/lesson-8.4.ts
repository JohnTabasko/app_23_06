import type { Lesson } from "../../../renderer/types";
export const lesson8_4: Lesson = {
  id: "8.4", moduleId: 8, title: "Performance i Load Testing API", duration: "90 min",
  description: "k6, load/stress/spike/soak testing, VUs, percentyle, thresholds, Artillery", order: 4, difficulty: "intermediate",
  tags: ["performance","load-testing","k6","metrics","thresholds","percentiles"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Rozróżniać typy testów wydajnościowych (load, stress, spike, soak)
- Pisać testy k6 z VUs, stages i thresholds
- Rozumieć różnicę między checks a thresholds
- Używać percentyli (p95, p99) zamiast średniej
- Mierzyć czasy odpowiedzi API w Playwright`,
    theory: `# 8.4: Performance i Load Testing API

## Typy testów wydajnościowych

| Typ | Cel | Przykład |
|-----|-----|----------|
| **Load** | Zachowanie pod oczekiwanym obciążeniem | 1000 użytkowników w ciągu 5 minut |
| **Stress** | Zachowanie powyżej normy - szukanie breaking point | Zwiększanie obciążenia aż system padnie |
| **Spike** | Nagły skok obciążenia | Black Friday - 10x normalny ruch |
| **Soak** | Długotrwałe obciążenie (wykrywa memory leak) | 24h ciągłego obciążenia |

## k6 - load testing w JavaScript

k6 to narzędzie do testów wydajnościowych pisanych w JavaScript. Używa **VUs** (Virtual Users) - wirtualnych użytkowników wykonujących równolegle żądania.

\`\`\`javascript
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "30s", target: 20 },  // ramp-up: dojdź do 20 VUs
    { duration: "1m", target: 20 },   // steady: utrzymaj 20 VUs
    { duration: "30s", target: 0 },   // ramp-down: zejdź do 0
  ],
  thresholds: {
    http_req_duration: ["p(95)<500"], // 95% requestów < 500ms
    http_req_failed: ["rate<0.01"],   // mniej niż 1% błędów
  },
};

export default function () {
  const res = http.get("https://api.example.com/users");
  check(res, { "status 200": (r) => r.status === 200 });
  sleep(1);
}
\`\`\`

## Checks vs Thresholds

| | Checks | Thresholds |
|---|--------|------------|
| Cel | Walidacja oczekiwanej wartości | Kryterium przejścia testu (SLA) |
| Fail | Loguje błąd, test kontynuuje | Oznacza CAŁY test jako FAILED |
| Przykład | status === 200 | p(95) < 500ms |

## Percentyle - dlaczego p95 a nie średnia?

Średnia (avg) jest wrażliwa na skrajne wartości. Jeden request trwający 30 sekund zawyża średnią. **Percentyl p95** mówi: "95% requestów jest szybszych niż X ms" - to lepszy wskaźnik doświadczenia użytkownika.

## Performance testing w Playwright

\`\`\`typescript
test("czas odpowiedzi API", async ({ request }) => {
  const start = performance.now();
  await request.get("/api/users");
  const duration = performance.now() - start;
  expect(duration).toBeLessThan(500); // maksymalnie 500ms
});
\`\`\``,
    codeExamples: [`import http from "k6/http"; import { check } from "k6";
export const options = { vus: 10, duration: "30s", thresholds: { http_req_duration: ["p(95)<500"] } };
export default function() { const r = http.get("https://api.example.com/users"); check(r, { "status 200": (x) => x.status === 200 }); }`], exercises: [{id:"ex-8-4-1",title:"k6 load test",description:"Stwórz podstawowy test."},{id:"ex-8-4-2",title:"Ramping VUs",description:"Stopniowe zwiększanie."},{id:"ex-8-4-3",title:"Thresholds",description:"Ustaw SLA."},{id:"ex-8-4-4",title:"p95 measurement",description:"Oblicz percentyl."}], quiz: [{id:"q8-4-1",question:"Load vs Stress?",options:["To samo","Load: oczekiwane. Stress: ponad normę","Stress łagodniejsze","Load trudniejsze"],correctAnswer:1},{id:"q8-4-2",question:"p95?",options:["Średnia","95% requestów poniżej tej wartości","Max","Min"],correctAnswer:1},{id:"q8-4-3",question:"Checks vs thresholds?",options:["To samo","Checks logują błąd. Thresholds failują test","Thresholds logują","Checks failują"],correctAnswer:1}],
    references: [{title:"k6 Docs",url:"https://k6.io/docs/"},{title:"Artillery",url:"https://www.artillery.io/"}], tipsAndTricks: ["p95 to lepszy wskaźnik niż avg - nie jest wrażliwy na outliery.","Thresholds to Twoje SLA w kodzie.","Soak testing (24h+) wykrywa memory leaki."], commonMistakes: [{mistake:"Tylko avg",solution:"Używaj percentyli (p95, p99)."},{mistake:"Za krótkie testy",solution:"Soak test minimum 30 min."}],
  },
};
