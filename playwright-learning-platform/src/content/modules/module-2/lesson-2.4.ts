import type { Lesson } from '../../../renderer/types';
export const lesson2_4: Lesson = {
  id: '2.4', moduleId: 2, title: 'Auto-waiting i Timeouts', duration: '90 min',
  description: 'Zrozum mechanizm auto-waitingu, actionability checks i konfigurację timeoutów',
  order: 4, difficulty: 'beginner',
  tags: ['auto-waiting', 'timeout', 'actionability', 'wait', 'race-conditions'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Wyjaśnić jak działa auto-waiting Playwrighta
- Rozumieć actionability checks dla każdej akcji
- Konfigurować timeouty na różnych poziomach
- Unikać antypatternów (waitForTimeout)
- Radzić sobie z race conditions`,
    theory: `# 2.4: Auto-waiting i Timeouts

## Jak działa auto-waiting?

Playwright **automatycznie czeka** aż element będzie gotowy przed wykonaniem akcji. Sprawdza:

1. **Attached** - element jest w DOM
2. **Visible** - nie ma display:none, visibility:hidden, opacity:0
3. **Stable** - nie animuje się (pozycja jest stabilna)
4. **Receives Events** - nie jest zasłonięty, nie jest disabled
5. **Editable** - dla inputów (nie readonly)

## Actionability checks per action

| Akcja | Attached | Visible | Stable | Events | Editable |
|-------|----------|---------|--------|--------|----------|
| click() | ✅ | ✅ | ✅ | ✅ | ❌ |
| fill() | ✅ | ✅ | ❌ | ❌ | ✅ |
| type() | ✅ | ✅ | ❌ | ❌ | ✅ |
| check() | ✅ | ✅ | ✅ | ✅ | ❌ |
| selectOption() | ✅ | ✅ | ❌ | ❌ | ✅ |
| hover() | ✅ | ✅ | ✅ | ❌ | ❌ |
| focus() | ✅ | ✅ | ❌ | ❌ | ❌ |

## Timeout hierarchy

\`\`\`
Global timeout (config)  ← 30s default
  └── Test timeout       ← per test
       ├── Action timeout   ← click(), fill()
       ├── Navigation timeout ← page.goto()
       └── Expect timeout    ← expect().toBeVisible()
\`\`\`

## Konfiguracja timeoutów

\`\`\`typescript
// playwright.config.ts
export default defineConfig({
  timeout: 60000,         // globalny: 60s
  expect: { timeout: 10000 },  // asercje: 10s
  use: {
    actionTimeout: 15000,      // akcje: 15s
    navigationTimeout: 30000,  // nawigacja: 30s
  },
});

// Override per action
await page.click('#btn', { timeout: 5000 });
await expect(page.locator('.msg')).toBeVisible({ timeout: 20000 });
\`\`\`

## Explicit waits - tylko gdy trzeba

\`\`\`typescript
// ✅ DOBRZE: auto-waiting wystarcza
await page.click('#button');

// ⚠️ RZADKO potrzebne:
await page.waitForLoadState('networkidle');
await page.waitForURL('**/success');
await page.waitForResponse(resp => resp.url().includes('/api/users') && resp.status() === 200);
await page.waitForFunction(() => document.querySelector('.loaded'));

// ❌ ANTI-PATTERN: nigdy nie używaj stałych timeoutów!
await page.waitForTimeout(2000); // NIGDY!
\`\`\`

## Custom wait conditions

\`\`\`typescript
// Czekaj na zmianę w localStorage
await page.waitForFunction(() => localStorage.getItem('token') !== null);

// Czekaj na konkretny stan aplikacji
await page.waitForFunction(() => {
  return document.querySelectorAll('.todo-item').length === 5;
});

// Czekaj na zniknięcie elementu
await page.locator('.spinner').waitFor({ state: 'hidden' });
\`\`\`

## Race conditions - jak unikać

\`\`\`typescript
// ❌ RACE CONDITION: click może wywołać nawigację
await page.click('button');
await expect(page).toHaveTitle('Next Page'); // może failować!

// ✅ Użyj Promise.all dla równoległych operacji
await Promise.all([
  page.waitForURL('**/next'),
  page.click('button'),  // triggeruje nawigację
]);
await expect(page).toHaveTitle('Next Page'); // bezpieczne
\`\`\`

## Animacje

\`\`\`typescript
// Playwright czeka aż animacje się zakończą (stability check)
await page.click('.animated-button'); // ✅ OK

// Jeśli animacja jest nieskończona - użyj force
await page.click('.infinite-spin', { force: true });

// Lub wyłącz animacje globalnie
test.use({ reducedMotion: 'reduce' });
\`\`\`

## CI/CD timeout considerations

\`\`\`typescript
// W CI środowisko jest wolniejsze - zwiększ timeouty
const isCI = !!process.env.CI;
export default defineConfig({
  timeout: isCI ? 90000 : 30000,
  expect: { timeout: isCI ? 15000 : 5000 },
  retries: isCI ? 2 : 0,
});
\`\`\``,
    codeExamples: [`// Demonstracja auto-waitingu
test('auto-waiting w akcji', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
  // Element może jeszcze nie istnieć - Playwright poczeka!
  await page.locator('.new-todo').fill('Test');
  await page.locator('.new-todo').press('Enter');
  // Playwright automatycznie czeka aż element będzie widoczny
  await expect(page.locator('.todo-list li')).toBeVisible();
});`,
      `// Bezpieczny click z nawigacją (unikamy race condition)
test('bezpieczny click z nawigacją', async ({ page }) => {
  await Promise.all([
    page.waitForURL('**/dashboard'),
    page.click('text=Dashboard'),
  ]);
  await expect(page.locator('.dashboard-title')).toBeVisible();
});`],
    exercises: [
      { id: 'ex-2.4-1', title: 'Zademonstruj auto-waiting', description: 'Uruchom test gdzie element pojawia się z opóźnieniem. Playwright sam poczeka.' },
      { id: 'ex-2.4-2', title: 'Skonfiguruj timeouty na różnych poziomach', description: 'Ustaw globalny, action, navigation i expect timeout.' },
      { id: 'ex-2.4-3', title: 'Custom wait z waitForFunction()', description: 'Napisz waitForFunction który czeka na konkretny stan aplikacji.' },
      { id: 'ex-2.4-4', title: 'Obsługa race condition', description: 'Użyj Promise.all do bezpiecznego kliknięcia które wywołuje nawigację.' },
      { id: 'ex-2.4-5', title: 'Wait for API response', description: 'Użyj page.waitForResponse() do czekania na konkretny endpoint.' },
    ],
    quiz: [
      { id: 'q2.4-1', question: 'Co to jest auto-waiting?', options: ['Ręczne czekanie', 'Automatyczne czekanie na gotowość elementu przed akcją', 'Brak czekania', 'Timeout'], correctAnswer: 1 },
      { id: 'q2.4-2', question: 'Jakie są actionability checks dla click()?', options: ['Tylko visible', 'Attached + visible + stable + receives events', 'Tylko attached', 'Żadne'], correctAnswer: 1 },
      { id: 'q2.4-3', question: 'Kiedy użyć waitForTimeout()?', options: ['Zawsze', 'NIGDY - to antypattern', 'Na początku testu', 'W CI'], correctAnswer: 1 },
      { id: 'q2.4-4', question: 'Co to jest timeout hierarchy?', options: ['Struktura plików', 'Global → Test → Action/Navigation/Expect', 'Kolejność testów', 'Nic'], correctAnswer: 1 },
      { id: 'q2.4-5', question: 'Jaki jest default expect timeout?', options: ['1s', '5s', '30s', '60s'], correctAnswer: 1 },
      { id: 'q2.4-6', question: 'Kiedy użyć waitForFunction()?', options: ['Nigdy', 'Gdy potrzebujesz niestandardowego warunku (np. zmiana w localStorage)', 'Zawsze', 'Tylko dla debugowania'], correctAnswer: 1 },
      { id: 'q2.4-7', question: 'Co robi waitForLoadState("networkidle")?', options: ['Nic', 'Czeka aż nie ma aktywnych requestów przez 500ms', 'Czeka 5 sekund', 'Zamyka stronę'], correctAnswer: 1 },
      { id: 'q2.4-8', question: 'Jak override timeout dla konkretnej akcji?', options: ['Nie da się', 'Przekazując { timeout: ms } w opcjach akcji', 'Tylko globalnie', 'Przez zmienną'], correctAnswer: 1 },
      { id: 'q2.4-9', question: 'Co to są web-first assertions?', options: ['Zwykłe asercje', 'Asercje z wbudowanym retry/auto-waiting', 'Asercje tylko dla web', 'Asercje bez await'], correctAnswer: 1 },
      { id: 'q2.4-10', question: 'Jak obsłużyć animowany element?', options: ['force: true', 'Playwright sam czeka aż animacja się skończy (stability check)', 'waitForTimeout(1000)', 'Nie da się'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Auto-waiting Guide', url: 'https://playwright.dev/docs/actionability' },
      { title: 'Timeouts', url: 'https://playwright.dev/docs/test-timeouts' },
    ],
    tipsAndTricks: [
      '💡 Nigdy nie używaj waitForTimeout() - to główna przyczyna flaky testów.',
      '💡 W CI zwiększ timeouty 2-3x - środowisko jest wolniejsze.',
      '💡 Promise.all z waitForURL + click to najlepszy pattern na nawigację.',
      '💡 reducedMotion: reduce wyłącza animacje i przyspiesza testy.',
      '💡 force: true używaj tylko w ostateczności gdy element jest trwale zasłonięty.',
    ],
    commonMistakes: [
      { mistake: 'Używanie waitForTimeout() "dla pewności"', solution: 'To najgorszy możliwy pattern. Jeśli element nie jest gotowy, dowiedz się DLACZEGO i użyj odpowiedniego waita.' },
      { mistake: 'Zbyt krótkie timeouty w CI', solution: 'CI jest wolniejsze. Zawsze zwiększaj timeouty 2-3x dla środowiska CI.' },
    ],
  },
};
