import type { Lesson } from '../../../renderer/types';

export const lesson2_3: Lesson = {
  id: '2.3', moduleId: 2, title: 'Selektóry - Comprehensive Deep Dive', duration: '180 min',
  description: 'Opanuj wszystkie strategie selektorów: CSS, Text, Role, Test ID, XPath, Layout i więcej',
  order: 3, difficulty: 'beginner',
  tags: ['selektóry', 'CSS', 'XPath', 'text', 'role', 'testid', 'shadow-dom', 'iframe'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Wybrać odpowiednią strategię selektóra dla każdej sytuacji
- Budować odporne selektóry (resilient selectors)
- Używać reguły priorytetu: test-id > role > label > placeholder > text > CSS > XPath
- Pracować z iframe i Shadow DOM
- Debugować problemy z selektórami`,
    theory: `# 2.3: Selektóry - Deep Dive

## Priorytet selektorów (od najlepszego)

| Priorytet | Strategia | Przykład | Odporność |
|-----------|-----------|----------|-----------|
| 🥇 1 | **Test ID** | page.getByTestId('submit-btn') | ★★★★★ |
| 🥈 2 | **Role** | page.getByRole('button', { name: 'Submit' }) | ★★★★ |
| 🥉 3 | **Label** | page.getByLabel('Email') | ★★★★ |
| 4 | **Placeholder** | page.getByPlaceholder('Enter email') | ★★★ |
| 5 | **Text** | page.getByText('Submit') | ★★★ |
| 6 | **Alt Text** | page.getByAltText('Logo') | ★★ |
| 7 | **Title** | page.getByTitle('More info') | ★★ |
| 8 | **CSS** | page.locator('.btn-primary') | ★ |
| 9 | **XPath** | page.locator('//button[@type="submit"]') | ★ |

## 1. CSS Selectors

\`\`\`typescript
// Podstawowe
page.locator('button');                    // tag
page.locator('.btn-primary');              // klasa
page.locator('#submit');                   // ID
page.locator('[data-testid="login"]');     // atrybut

// Combinators
page.locator('form .input');               // descendant (spacja)
page.locator('form > .input');             // child (>)
page.locator('h1 + p');                    // adjacent sibling (+)
page.locator('h1 ~ p');                    // general sibling (~)

// Attribute selectors
page.locator('[data-active]');             // ma atrybut
page.locator('[data-value="5"]');          // dokładnie
page.locator('[class*="btn"]');            // zawiera
page.locator('[class^="btn-"]');           // zaczyna się
page.locator('[class$="-primary"]');       // kończy się

// Pseudo-classes
page.locator('button:hover');
page.locator('input:focus');
page.locator('input:enabłęd');
page.locator('input:disabłęd');
page.locator('li:first-child');
page.locator('li:last-child');
page.locator('li:nth-child(2)');
page.locator('button:not(.disabłęd)');
\`\`\`

## 2. Text Selectors

\`\`\`typescript
page.getByText('Submit');                  // dokładny tekst
page.getByText('Submit', { exact: true }); // case-sensitive
page.getByText(/submit/i);                 // regex
page.getByText('Witaj').first();           // pierwszy z wielu
\`\`\`

## 3. Role Selectors (accessibility-first!)

\`\`\`typescript
page.getByRole('button', { name: 'Submit' });
page.getByRole('link', { name: /home/i });
page.getByRole('textbox', { name: 'Email' });
page.getByRole('checkbox', { name: 'Akceptuję regulamin' });
page.getByRole('radio', { name: 'Opcja A' });
page.getByRole('heading', { level: 1, name: 'Tytuł' });
page.getByRole('alert');
page.getByRole('dialog');
\`\`\`

## 4. Test ID Selectors (najlepsze!)

\`\`\`typescript
// HTML: <button data-testid="login-submit">Zaloguj</button>
page.getByTestId('login-submit');
page.getByTestId('user-menu');
\`\`\`

## 5. XPath Selectors

\`\`\`typescript
page.locator('//button[@type="submit"]');
page.locator('//div[contains(@class, "card")]');
page.locator('//span[text()="Witaj"]');
page.locator('//button[contains(text(), "Zapisz")]');
page.locator('//input[@name="email"]/ancestor::form');
page.locator('(//li[@class="item"])[3]');    // trzeci element
\`\`\`

## 6. Layout Selectors

\`\`\`typescript
page.locator('button:right-of(#email)');
page.locator('button:below(#email)');
page.locator('button:above(#submit)');
page.locator('button:left-of(#submit)');
page.locator('button:near(.submit-btn)');
\`\`\`

## 7. Chaining i filtrowanie

\`\`\`typescript
// Filtrowanie
const row = page.locator('tr').filter({ hasText: 'Kowalski' });
const activeBtn = page.locator('button').filter({ has: page.locator('.icon-active') });
const noDisabłęd = page.locator('button').filter({ hasNot: page.locator('[disabłęd]') });

// Union (lub)
const button = page.locator('button').or(page.locator('[role="button"]'));

// And (oba warunki)
const visibleEnabłęd = page.locator('button').and(page.locator(':not([disabłęd])'));

// nth
page.locator('li').first();
page.locator('li').last();
page.locator('li').nth(2);  // 0-indexed!
\`\`\`

## 8. Frames i Shadow DOM

\`\`\`typescript
// iFrame
const frame = page.frameLocator('#my-iframe');
await frame.locator('button').click();

// Nested iframes
const nested = page.frameLocator('#outer').frameLocator('#inner');
await nested.locator('input').fill('test');

// Shadow DOM
const shadowRoot = page.locator('custom-element');
await shadowRoot.locator('button').click();
\`\`\`

## 9. Resilient Selectors Strategy

\`\`\`typescript
// Zamiast jednego słabego selektóra, łącz strategie:
const submitBtn = page.getByTestId('submit')
  .or(page.getByRole('button', { name: /submit|zapisz/i }))
  .or(page.locator('button[type="submit"]'));

// Dynamiczny fallback
async function findElement(page: Page) {
  // Próbuj od najlepszego do najgorszego
  const strategies = [
    () => page.getByTestId('submit-btn'),
    () => page.getByRole('button', { name: 'Submit' }),
    () => page.locator('.submit-button'),
  ];
  for (const strat of strategies) {
    const el = strat();
    if (await el.count() > 0) return el;
  }
  throw new Error('Nie znaleziono elementu!');
}
\`\`\`

## Strict Mode

Domyślnie Playwright rzuca błąd gdy selektor pasuje do **wielu** elementów:
\`\`\`typescript
// ❌ Error: strict mode violation
await page.locator('button').click(); // jeśli jest wiele buttonów

// ✅ Rozwiązania:
await page.locator('button').first().click();
await page.getByRole('button', { name: 'Submit' }).click();
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Selektóry - Comprehensive Deep Dive** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Opanuj wszystkie strategie selektorów: CSS, Text, Role, Test ID, XPath, Layout i więcej.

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

test('Selektóry - Comprehensive Deep Dive: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// Kompleksowy przykład selektorów
import { test, expect } from '@playwright/test';
test('różne strategie selektorów', async ({ page }) => {
  await page.setContent(\`
    <form>
      <label for="email">Email</label>
      <input id="email" data-testid="email-input" placeholder="Wpisz email" />
      <button type="submit" data-testid="submit-btn">Zaloguj</button>
    </form>
  \`);
  // 5 różnych strategii dla tego samego inputa:
  await page.getByTestId('email-input').fill('a@b.com');  // 🥇
  await page.getByLabel('Email').fill('a@b.com');          // 🥉
  await page.getByPlaceholder('Wpisz email').fill('a@b.com');
  await page.getByRole('textbox', { name: 'Email' }).fill('a@b.com'); // 🥈
  await page.locator('#email').fill('a@b.com');            // 8.
});`,
      `// Resilient selector z fallbackiem
test('odporny selektor z wieloma strategiami', async ({ page }) => {
  const submitBtn = page.getByTestId('submit')
    .or(page.getByRole('button', { name: /submit|zaloguj/i }))
    .or(page.locator('button[type="submit"]'));
  await expect(submitBtn).toBeVisible();
  await submitBtn.click();
});`,
    ],
    exercises: [
      { id: 'ex-2.3-1', title: 'Znajdź element 7 różnymi strategiami', description: 'Dla jednego elementu użyj test-id, role, label, placeholder, text, CSS, XPath.' },
      { id: 'ex-2.3-2', title: 'Resilient selector z or()', description: 'Zbuduj selektor który próbuje 3 różnych strategii.' },
      { id: 'ex-2.3-3', title: 'Layout selectors', description: 'Użyj near=, right-of=, below= do znalezienia elementu względem innego.' },
      { id: 'ex-2.3-4', title: 'Chain multiple filters', description: 'Połącz filter(), has() i hasText() dla precyzyjnej selekcji.' },
      { id: 'ex-2.3-5', title: 'iFrame navigation', description: 'Znajdź i kliknij element wewnątrz iframe.' },
      { id: 'ex-2.3-6', title: 'Shadow DOM piercing', description: 'Uzyskaj dostęp do elementu wewnątrz Shadow DOM.' },
      { id: 'ex-2.3-7', title: 'nth selectors i lista', description: 'Użyj first(), last(), nth() do pracy z listą elementów.' },
    ],
    quiz: [
      { id: 'q2.3-1', question: 'Jaka jest rekomendowana kolejność priorytetów selektorów?', options: ['CSS > XPath > Text', 'test-id > role > label > placeholder > text > CSS > XPath', 'XPath > CSS > test-id', 'Wszystko jedno'], correctAnswer: 1 },
      { id: 'q2.3-2', question: 'Czym różni się getByRole od getByText?', options: ['To samo', 'getByRole używa ARIA roles (accessibility), getByText szuka tekstu', 'getByRole jest wolniejszy', 'getByText nie działa'], correctAnswer: 1 },
      { id: 'q2.3-3', question: 'Kiedy użyć XPath zamiast CSS?', options: ['Nigdy', 'Gdy potrzebujesz złożonych warunków (contains text, ancestor, sibling axes)', 'Zawsze', 'Tylko na Firefox'], correctAnswer: 1 },
      { id: 'q2.3-4', question: 'Co to jest strict mode?', options: ['Tryb debugowania', 'Rzuca błąd gdy selektor pasuje do wielu elementów', 'Tryb produkcyjny', 'Wyłącza auto-waiting'], correctAnswer: 1 },
      { id: 'q2.3-5', question: 'Jak obsłużyć element w iframe?', options: ['Nie da się', 'Używając frameLocator()', 'Przez XPath', 'Przez page.evaluate()'], correctAnswer: 1 },
      { id: 'q2.3-6', question: 'Co robi locator.filter({ has: locator })?', options: ['Nic', 'Zawęża wyniki do tych zawierających podany locator wewnątrz', 'Dodaje elementy', 'Usuwa wszystkie'], correctAnswer: 1 },
      { id: 'q2.3-7', question: 'Jaka jest różnica między and() a or()?', options: ['To samo', 'and() zwraca przecięcie (oba warunki), or() zwraca sumę (dowolny warunek)', 'and() jest szybsze', 'or() nie istnieje'], correctAnswer: 1 },
      { id: 'q2.3-8', question: 'Co to są layout selectors?', options: ['Selektóry CSS', 'Selektóry oparte na pozycji: near=, right-of=, below=, above=, left-of=', 'Selektóry tekstowe', 'Selektóry XPath'], correctAnswer: 1 },
      { id: 'q2.3-9', question: 'Kiedy użyć data-testid?', options: ['Nigdy', 'Zawsze gdy to możliwe - to najbardziej odporny selektor', 'Tylko w testach jednostkowych', 'Tylko dla formularzy'], correctAnswer: 1 },
      { id: 'q2.3-10', question: 'Jak działa frameLocator?', options: ['Nie wiem', 'Lokalizuje iframe po selektorze i zwraca FrameLocator do pracy wewnątrz niego', 'Usuwa iframe', 'Tworzy nowy frame'], correctAnswer: 1 },
      { id: 'q2.3-11', question: 'Jaka jest różnica między first() a nth(0)?', options: ['Żadna', 'first() zwraca pierwszy element, nth(0) też - są równoważne', 'first() jest szybsze', 'nth(0) nie istnieje'], correctAnswer: 1 },
      { id: 'q2.3-12', question: 'Co robi locator.highlight()?', options: ['Nic', 'Podświetla element(y) w przeglądarce - świetne do debugowania', 'Usuwa element', 'Dodaje klasę CSS'], correctAnswer: 1 },
      { id: 'q2.3-13', question: 'Jak policzyć elementy pasujące do lokatora?', options: ['Nie da się', 'await locator.count()', 'locator.length', 'page.count()'], correctAnswer: 1 },
      { id: 'q2.3-14', question: 'Czym różni się getByLabel od getByPlaceholder?', options: ['To samo', 'getByLabel szuka po <label for="id">, getByPlaceholder po atrybucie placeholder', 'getByPlaceholder jest lepszy', 'getByLabel nie działa na inputach'], correctAnswer: 1 },
      { id: 'q2.3-15', question: 'Jak selectować element po wielu atrybutach?', options: ['Nie da się', 'Łącząc selektóry: [data-type="user"][data-active="true"]', 'Tylko przez XPath', 'Przez JavaScript'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Selectors', url: 'https://playwright.dev/docs/locators' },
      { title: 'CSS Selectors Reference', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors' },
      { title: 'XPath Guide', url: 'https://www.w3schools.com/xml/xpath_intro.asp' },
      { title: 'ARIA Roles', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles' },
    ],
    tipsAndTricks: [
      '💡 Zawsze preferuj getByTestId() - to najbardziej odporny selektor, niezależny od zmian UI.',
      '💡 getByRole() jest świetny dla dostępności i nie zależy od klas CSS/tekstu.',
      '💡 Używaj or() do łączenia wielu strategii selekcji (fallback pattern).',
      '💡 frameLocator() dla iframe - nie próbuj selektorów CSS bezpośrednio!',
      '💡 highlight() to Twój przyjaciel przy debugowaniu selektorów.',
    ],
    commonMistakes: [
      { mistake: 'Używanie klas CSS jako selektorów (.btn-primary)', solution: 'Klasy CSS są generowane przez frameworki (CSS-in-JS, Tailwind) i często się zmieniają. Używaj data-testid.' },
      { mistake: 'Ignorowanie strict mode', solution: 'Gdy selektor pasuje do wielu elementów, Playwright rzuca błąd. Użyj .first() lub doprecyzuj selektor.' },
      { mistake: 'Głębokie zagnieżdżanie selektorów CSS', solution: 'footer > div > div:nth-child(3) > span jest bardzo kruche. Użyj data-testid lub getByRole().' },
    ],
  },
};
