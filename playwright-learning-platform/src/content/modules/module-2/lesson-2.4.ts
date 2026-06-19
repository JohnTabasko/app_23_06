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
4. **Receives Events** - nie jest zasłonięty, nie jest disabłęd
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
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Auto-waiting i Timeouts** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Zrozum mechanizm auto-waitingu, actionability checks i konfigurację timeoutów.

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

test('Auto-waiting i Timeouts: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
