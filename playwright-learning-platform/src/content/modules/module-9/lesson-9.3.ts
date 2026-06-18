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
\`\`\``,
    codeExamples: [`async function retry<T>(fn: () => Promise<T>, max=3, d=1000): Promise<T> { for(let i=0;i<max;i++){try{return await fn()}catch(e){if(i===max-1)throw e} await new Promise(r=>setTimeout(r,d*Math.pow(2,i)))} throw new Error("unreachable"); }`],
    exercises: [{ id: "ex-9-3-1", title: "Try-catch z kontekstem", description: "Zbierz screenshot, URL i logi przed rethrow." },{ id: "ex-9-3-2", title: "Retry z exponential backoff", description: "Zaimplementuj retry(fn, 3, 1000)." },{ id: "ex-9-3-3", title: "Soft assertions", description: "Użyj expect.soft() do sprawdzenia 5 elementów." },{ id: "ex-9-3-4", title: "Cleanup guarantee", description: "Dodaj finally z DELETE dla utworzonych zasobów." },{ id: "ex-9-3-5", title: "Circuit Breaker", description: "Zaimplementuj CircuitBreaker dla zewnętrznego API." }],
    quiz: [{ id: "q9-3-1", question: "Co to jest exponential backoff?", options: ["Stałe opóźnienie","Opóźnienie rośnie wykładniczo: 1s,2s,4s,8s","Natychmiastowe","Brak opóźnienia"], correctAnswer: 1 },{ id: "q9-3-2", question: "Co robi expect.soft()?", options: ["Nic","Nie przerywa testu — zbiera wszystkie błędy","Przerywa test","Ignoruje błędy"], correctAnswer: 1 },{ id: "q9-3-3", question: "Dlaczego trzeba rethrow w catch?", options: ["Nie trzeba","Bez rethrow test przechodzi mimo błędu","Dla wydajności","Dla czytelności"], correctAnswer: 1 },{ id: "q9-3-4", question: "Co to Circuit Breaker?", options: ["Nic","Wzorzec przerywający próby gdy usługa nie odpowiada","Nowy test","Plugin"], correctAnswer: 1 },{ id: "q9-3-5", question: "Kiedy finally jest lepsze od afterEach?", options: ["Nigdy","Oba gwarantują wykonanie — finally jest wewnątrz testu, afterEach globalnie","finally nie działa","afterEach nie działa"], correctAnswer: 1 }],
    references: [{ title: "Playwright Debugging Guide", url: "https://playwright.dev/docs/debug" }],
    tipsAndTricks: ["💡 ZAWSZE rethrow błąd po zebraniu kontekstu.","💡 expect.soft() pokazuje wszystkie problemy od razu.","💡 Circuit Breaker chroni przed kaskadowymi błędami.","💡 finally gwarantuje cleanup nawet przy fail."],
    commonMistakes: [{ mistake: "Pusty catch bez rethrow", solution: "Test przechodzi mimo błędu. Zawsze rethrow." },{ mistake: "Brak kontekstu w catch", solution: "Zbierz screenshot, URL, stan strony przed rethrow." },{ mistake: "Połykanie błędów w cleanup", solution: "Używaj .catch(() => {}) w cleanup." }],
  },
};
