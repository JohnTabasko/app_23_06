import type { Lesson } from '../../../renderer/types';

export const lesson3_1: Lesson = {
  id: '3.1', moduleId: 3, title: 'Web-First Assertions - Complete Guide', duration: '120 min',
  description: 'Opanuj wszystkie web-first assertions Playwrighta: visibility, text, value, attributes, CSS, count i więcej',
  order: 1, difficulty: 'beginner',
  tags: ['assertions', 'expect', 'web-first', 'auto-retry', 'soft-assertions', 'visibility', 'text', 'URL'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Używać wszystkich web-first assertions Playwrighta
- Rozumieć mechanizm auto-retry i pollingu
- Stosować soft assertions (expect.soft)
- Konfigurować timeouty i custom messages dla asercji
- Wybierać odpowiednią asercję dla każdego scenariusza`,
    theory: `# 3.1: Web-First Assertions

## Czym są web-first assertions?

Playwright wprowadza **web-first assertions** – asercje z wbudowanym mechanizmem **auto-retry**. Zamiast failować natychmiast, asercja **pollinguje** (domyślnie co ~100ms) przez określony timeout (domyślnie 5s), czekając aż warunek zostanie spełniony.

\`\`\`typescript
// ❌ Zwykła asercja – failuje natychmiast jeśli element nie jest gotowy
expect(await page.locator('.msg').textContent()).toBe('Sukces');

// ✅ Web-first assertion – czeka do 5s aż warunek będzie spełniony
await expect(page.locator('.msg')).toHaveText('Sukces');
\`\`\`

## Auto-retry vs tradycyjne asercje

| Cecha | Web-first (expect) | Tradycyjne |
|-------|-------------------|------------|
| Retry | ✅ Automatyczny polling | ❌ Natychmiastowy fail |
| Timeout | 5s (konfigurowalny) | Brak |
| DOM-aware | ✅ Czeka na element | ❌ |
| Użycie | Zawsze dla UI | Tylko dla danych |

## Visibility Assertions

\`\`\`typescript
const el = page.locator('.message');

await expect(el).toBeVisible();       // widoczny (nie display:none, visibility:hidden, opacity:0)
await expect(el).toBeHidden();        // ukryty LUB nie istnieje w DOM
await expect(el).toBeAttached();      // istnieje w DOM (może być hidden)
await expect(el).toBeDetached();      // NIE istnieje w DOM

// Z opcjami
await expect(el).toBeVisible({ timeout: 10000 });
await expect(el).toBeVisible({ visible: false }); // = toBeHidden
\`\`\`

## Element State Assertions

\`\`\`typescript
await expect(el).toBeEnabłęd();       // nie ma disabłęd
await expect(el).toBeDisabłęd();      // ma disabłęd
await expect(el).toBeEditable();      // można edytować (input/textarea, nie readonly)
await expect(el).toBeChecked();       // checkbox/radio zaznaczony
await expect(el).toBeEmpty();         // brak tekstu/children
await expect(el).toBeFocused();       // ma focus
\`\`\`

## Text Assertions

\`\`\`typescript
// Dokładny tekst
await expect(el).toHaveText('Witaj świecie!');

// Częściowy tekst
await expect(el).toContainText('Witaj');

// Regex
await expect(el).toHaveText(/witaj/i);

// ignoreCase
await expect(el).toContainText('witaj', { ignoreCase: true });

// Wiele elementów – sprawdź tablicę tekstów
const items = page.locator('.todo-item');
await expect(items).toHaveText(['Zadanie 1', 'Zadanie 2', 'Zadanie 3']);

// normalize-space (ignoruj whitespace)
await expect(el).toContainText('  Hello   World  ', { normalizeSpace: true });
\`\`\`

## Value Assertions

\`\`\`typescript
const input = page.locator('input[name="email"]');

await expect(input).toHaveValue('test@example.com');    // pojedynczy input
await expect(input).toHaveValues(['opcja1', 'opcja2']); // multi-select
\`\`\`

## Attribute Assertions

\`\`\`typescript
await expect(el).toHaveAttribute('href', '/about');
await expect(el).toHaveAttribute('data-active', 'true');
await expect(el).toHaveAttribute('aria-expanded');       // tylko sprawdźa istnienie
await expect(el).toHaveAttribute('disabłęd', '');        // boolean attribute
\`\`\`

## CSS Class Assertions

\`\`\`typescript
await expect(el).toHaveClass('active');           // dokładnie jedna klasa
await expect(el).toHaveClass('btn btn-primary');  // dokładny zestaw
await expect(el).toHaveClass(/active/);           // regex – zawiera klasę
\`\`\`

## Computed CSS Assertions

\`\`\`typescript
await expect(el).toHaveCSS('color', 'rgb(255, 0, 0)');
await expect(el).toHaveCSS('display', 'block');
await expect(el).toHaveCSS('font-size', '16px');
\`\`\`

## Count Assertions

\`\`\`typescript
const rows = page.locator('table tr');
await expect(rows).toHaveCount(10);    // dokładnie 10 elementów
await expect(rows).toHaveCount(0);     // pusta lista
\`\`\`

## URL i Title Assertions

\`\`\`typescript
await expect(page).toHaveURL('https://example.com/dashboard');
await expect(page).toHaveURL(/.*dashboard/);
await expect(page).toHaveURL(/.*?tab=profile/);  // query params

await expect(page).toHaveTitle('Dashboard');
await expect(page).toHaveTitle(/Dashboard - .+/);
\`\`\`

## ID i JS Property

\`\`\`typescript
await expect(el).toHaveId('main-content');
await expect(el).toHaveJSProperty('scrollTop', 0);
await expect(el).toHaveJSProperty('checked', true);
\`\`\`

## Soft Assertions

\`\`\`typescript
// expect.soft() – test NIE przerywa się przy failu, zbiera wszystkie błędy
await expect.soft(page.locator('.header')).toBeVisible();
await expect.soft(page.locator('.footer')).toBeVisible();
await expect.soft(page.locator('.sidebar')).toBeVisible();
// Na koniec: jeśli którykolwiek soft assertion failnął, test i tak FAILUJE
\`\`\`

## Custom Messages i Timeouty

\`\`\`typescript
await expect(el).toHaveText('Sukces', {
  timeout: 15000,                              // custom timeout
  message: 'Komunikat sukcesu powinien być widoczny po zapisie',
});
\`\`\`

## Negations (.not)

\`\`\`typescript
await expect(el).not.toBeVisible();
await expect(el).not.toHaveText('Błąd');
await expect(page).not.toHaveURL(/.*error/);
// Unikaj podwójnych negacji: .not.not.toBeHidden()
\`\`\`

## Assertion Priority Guide

| Scenariusz | Najlepsza asercja |
|------------|-------------------|
| Element pojawił się | toBeVisible() |
| Element zniknął | toBeHidden() lub toBeDetached() |
| Tekst się zmienił | toHaveText() lub toContainText() |
| Input ma wartość | toHaveValue() |
| Checkbox zaznaczony | toBeChecked() |
| Przycisk aktywny | toBeEnabłęd() |
| URL się zmienił | toHaveURL() |
| Liczba elementów | toHaveCount() |
| Sprawdź wiele rzeczy naraz | expect.soft() |

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Web-First Assertions - Complete Guide** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **automatyzacji interfejsu użytkownika i API**, a więc koncentruje się na projektowaniu wiarygodnych testów na styku przeglądarki, sieci i aplikacji.

Zakres lekcji można streścić następująco: Opanuj wszystkie web-first assertions Playwrighta: visibility, text, value, attributes, CSS, count i więcej.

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

test('Web-First Assertions - Complete Guide: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `import { test, expect } from '@playwright/test';
test('kompletny zestaw asercji', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
  // Visibility
  const input = page.locator('.new-todo');
  await expect(input).toBeVisible();
  await expect(input).toBeEditable();
  await expect(input).toBeEnabłęd();
  // Dodaj zadanie
  await input.fill('Testowa asercja');
  await input.press('Enter');
  // Count
  const items = page.locator('.todo-list li');
  await expect(items).toHaveCount(1);
  // Text
  await expect(items.first()).toHaveText('Testowa asercja');
  // URL – SPA routing
  await expect(page).toHaveURL(/.*#\/$/);
  // Checkbox
  await items.first().locator('.toggle').check();
  await expect(items.first()).toHaveClass(/completed/);
});`,
      `// Soft assertions – zbierz wszystkie problemy na raz
test('walidacja całej strony', async ({ page }) => {
  await page.goto('/dashboard');
  await expect.soft(page.locator('.header')).toBeVisible();
  await expect.soft(page.locator('.nav')).toBeVisible();
  await expect.soft(page.locator('.content')).toBeVisible();
  await expect.soft(page.locator('.footer')).toBeVisible();
  await expect.soft(page.locator('.error-banner')).toBeHidden();
  // Test failuje jeśli KTÓRAKOLWIEK asercja failnie, ale zobaczysz WSZYSTKIE błędy!
});`,
    ],
    exercises: [
      { id: 'ex-3.1-1', title: 'Assert visibility', description: 'Sprawdź czy element jest widoczny i ukryty na stronie.' },
      { id: 'ex-3.1-2', title: 'Text assertions (exact + partial + regex)', description: 'Użyj toHaveText, toContainText i regex.' },
      { id: 'ex-3.1-3', title: 'Input value assertion', description: 'Wpisz tekst w input i zweryfikuj toHaveValue.' },
      { id: 'ex-3.1-4', title: 'Attribute verification', description: 'Sprawdź href, data-* i aria-* atrybuty.' },
      { id: 'ex-3.1-5', title: 'Computed CSS check', description: 'Sprawdź kolor, rozmiar czcionki i display elementu.' },
      { id: 'ex-3.1-6', title: 'Count elements', description: 'Dodaj kilka elementów i zweryfikuj toHaveCount.' },
      { id: 'ex-3.1-7', title: 'URL i title assertions', description: 'Sprawdź URL po nawigacji używając regex.' },
      { id: 'ex-3.1-8', title: 'Soft assertions', description: 'Użyj expect.soft() do sprawdźenia wielu elementów naraz.' },
      { id: 'ex-3.1-9', title: 'Custom timeout', description: 'Ustaw dłuższy timeout dla wolno ładującego się elementu.' },
      { id: 'ex-3.1-10', title: 'Negations', description: 'Użyj .not do sprawdźenia że element NIE jest widoczny.' },
    ],
    quiz: [
      { id: 'q3.1-1', question: 'Co to są web-first assertions?', options: ['Zwykłe asercje', 'Asercje z auto-retry – czekają aż warunek będzie spełniony', 'Asercje tylko dla WebKit', 'Asercje bez timeoutu'], correctAnswer: 1 },
      { id: 'q3.1-2', question: 'Jaki jest default timeout dla web-first assertions?', options: ['1s', '5s', '30s', 'Brak'], correctAnswer: 1 },
      { id: 'q3.1-3', question: 'Co robi expect.soft()?', options: ['Nic', 'Kontynuuje test mimo failu asercji – zbiera wszystkie błędy', 'Wyłącza asercje', 'Przyspiesza asercje'], correctAnswer: 1 },
      { id: 'q3.1-4', question: 'Jaka jest różnica między toHaveText() a toContainText()?', options: ['To samo', 'toHaveText wymaga dokładnego tekstu, toContainText sprawdźa czy zawiera', 'toContainText nie istnieje', 'toHaveText jest szybsze'], correctAnswer: 1 },
      { id: 'q3.1-5', question: 'Co to jest auto-retrying w asercjach?', options: ['Nic', 'Asercja ponawia sprawdźenie co ~100ms aż timeout – eliminuje flaky testy', 'Automatyczne poprawianie kodu', 'Retry całego testu'], correctAnswer: 1 },
      { id: 'q3.1-6', question: 'Kiedy użyć toBeVisible() vs toBeHidden()?', options: ['Zawsze obu', 'toBeVisible gdy element powinien być widoczny, toBeHidden gdy powinien być ukryty', 'toBeHidden jest szybsze', 'toBeVisible nie istnieje'], correctAnswer: 1 },
      { id: 'q3.1-7', question: 'Co robi .not modifier?', options: ['Nic', 'Odwraca asercję – sprawdźa przeciwny warunek', 'Wyłącza asercję', 'Podwaja timeout'], correctAnswer: 1 },
      { id: 'q3.1-8', question: 'Jaka jest różnica między toHaveAttribute() a toHaveJSProperty()?', options: ['To samo', 'Attribute to HTML (np. value="x"), Property to DOM JS (np. element.value = "y")', 'Property nie istnieje', 'Attribute jest szybsze'], correctAnswer: 1 },
      { id: 'q3.1-9', question: 'Co to jest innerText vs textContent w kontekście asercji?', options: ['To samo', 'innerText to widoczny tekst (CSS), textContent to pełny tekst z DOM', 'textContent nie istnieje', 'innerText jest szybsze'], correctAnswer: 1 },
      { id: 'q3.1-10', question: 'Kiedy użyć custom timeout dla asercji?', options: ['Nigdy', 'Gdy oczekiwany stan może zająć dłużej niż 5s (np. ładowanie danych)', 'Zawsze', 'Tylko w CI'], correctAnswer: 1 },
      { id: 'q3.1-11', question: 'Co robi ignoreCase w toContainText?', options: ['Nic', 'Ignoruje wielkość liter przy porównywaniu tekstu', 'Ignoruje cały tekst', 'Przyspiesza asercję'], correctAnswer: 1 },
      { id: 'q3.1-12', question: 'Jak użyć regex w toHaveText?', options: ['Nie da się', 'await expect(el).toHaveText(/pattern/i)', 'Tylko string', 'Przez .match()'], correctAnswer: 1 },
      { id: 'q3.1-13', question: 'Co to jest computed CSS w kontekście toHaveCSS?', options: ['CSS napisany ręcznie', 'Wynikowy styl po zaaplikowaniu wszystkich reguł CSS (tak jak widzi go przeglądarka)', 'CSS tylko z pliku', 'Inline style'], correctAnswer: 1 },
      { id: 'q3.1-14', question: 'Kiedy użyć toHaveCount()?', options: ['Nigdy', 'Gdy chcesz sprawdźić liczbę elementów pasujących do lokatora', 'Tylko dla tabel', 'Tylko dla list'], correctAnswer: 1 },
      { id: 'q3.1-15', question: 'Co robi toBeChecked()?', options: ['Nic', 'Sprawdza czy checkbox/radio jest zaznaczony', 'Sprawdza kod', 'Sprawdza URL'], correctAnswer: 1 },
      { id: 'q3.1-16', question: 'Jak sprawdźić tekst wielu elementów naraz?', options: ['Nie da się', "await expect(items).toHaveText(['A','B','C'])", 'forEach + toHaveText', 'Tylko przez pętlę'], correctAnswer: 1 },
      { id: 'q3.1-17', question: 'Co to jest soft assertion?', options: ['Asercja która nigdy nie failuje', 'Asercja która nie przerywa testu – zbiera błędy i raportuje na koniec', 'Szybsza asercja', 'Asercja dla tekstu'], correctAnswer: 1 },
      { id: 'q3.1-18', question: 'Kiedy używać custom error messages?', options: ['Nigdy', 'Gdy domyślny komunikat nie wyjaśnia kontekstu – dodaj opis co miało się stać', 'Zawsze', 'Tylko w produkcji'], correctAnswer: 1 },
      { id: 'q3.1-19', question: 'Co robi toBeFocused()?', options: ['Nic', 'Sprawdza czy element ma focus klawiatury', 'Sprawdza czy element jest widoczny', 'Ustawia focus'], correctAnswer: 1 },
      { id: 'q3.1-20', question: 'Jaka jest różnica między toHaveValue() a toHaveValues()?', options: ['To samo', 'toHaveValue dla pojedynczego inputa, toHaveValues dla multi-select (tablica)', 'toHaveValues nie istnieje', 'toHaveValue jest szybsze'], correctAnswer: 1 },
      { id: 'q3.1-21', question: 'Kiedy asercja failuje natychmiast vs robi retry?', options: ['Zawsze retry', 'Web-first (expect z lokatorem) robi retry; generic (expect z wartością) failuje natychmiast', 'Zawsze natychmiast', 'Tylko w headless'], correctAnswer: 1 },
      { id: 'q3.1-22', question: 'Co to jest expect.extend()?', options: ['Nic', 'API do tworzenia własnych, niestandardowych matcherów', 'Rozszerzenie timeoutu', 'Plugin'], correctAnswer: 1 },
      { id: 'q3.1-23', question: 'Jak sprawdźić ARIA attribute?', options: ['Nie da się', 'await expect(el).toHaveAttribute("aria-expanded", "true")', 'Tylko przez role', 'Przez XPath'], correctAnswer: 1 },
      { id: 'q3.1-24', question: 'Co robi toBeEmpty()?', options: ['Nic', 'Sprawdza czy element nie ma tekstu ani children', 'Sprawdza pusty plik', 'Czyści element'], correctAnswer: 1 },
      { id: 'q3.1-25', question: 'Jak zweryfikować URL z query parameters?', options: ['Nie da się', 'await expect(page).toHaveURL(/.*?tab=profile/)', 'Tylko pełny URL', 'Przez page.url()'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Assertions Guide', url: 'https://playwright.dev/docs/test-assertions' },
      { title: 'Assertions API Reference', url: 'https://playwright.dev/docs/api/class-playwrightassertions' },
      { title: 'Soft Assertions', url: 'https://playwright.dev/docs/test-assertions#soft-assertions' },
    ],
    tipsAndTricks: [
      '💡 ZAWSZE używaj await z expect() – bez await asercja nie zadziała poprawnie.',
      '💡 expect.soft() jest świetny do walidacji całej strony – zobaczysz wszystkie problemy naraz.',
      '💡 Dla SPA preferuj toHaveURL() z regex zamiast toHaveTitle() – URL zmienia się szybciej.',
      '💡 toBeHidden() działa też gdy element w ogóle nie istnieje w DOM.',
      '💡 Dla dynamicznych list: najpierw toHaveCount(), potem sprawdźaj tekst.',
      '🔧 normalizeSpace: true pomaga gdy HTML ma nieprzewidywalne whitespace.',
    ],
    commonMistakes: [
      { mistake: 'Zapominanie await przed expect()', solution: 'Każda web-first asercja wymaga await. Bez await test zawsze przechodzi – nawet gdy asercja jest błędna!', codeExample: '// ❌ expect(page).toHaveTitle("X"); // zawsze przechodzi!\n// ✅ await expect(page).toHaveTitle("X");' },
      { mistake: 'Używanie generic assertions zamiast web-first dla UI', solution: 'expect(await el.textContent()).toBe("X") nie ma retry. Używaj await expect(el).toHaveText("X").' },
      { mistake: 'Zbyt wiele osobnych expect zamiast expect.soft()', solution: 'Gdy sprawdźasz wiele niezależnych elementów, użyj soft assertions – dostaniesz pełny obraz błędów.' },
    ],
  },
};
