import type { Lesson } from '../../../renderer/types';
export const lesson2_9: Lesson = {
  id: '2.9', moduleId: 2, title: 'Screenshot i Visual Testing', duration: '75 min',
  description: 'Opanuj screenshoty, visual regression testing, maskowanie dynamicznej treści',
  order: 9, difficulty: 'beginner',
  tags: ['screenshot', 'visual-testing', 'regression', 'mask', 'baseline'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Robić screenshoty stron i elementów
- Konfigurować visual regression testing z toHaveScreenshot()
- Maskować dynamiczną treść (daty, reklamy)
- Zarządzać baseline i diff screenshotami`,
    theory: `# 2.9: Screenshot i Visual Testing

## page.screenshot()

\`\`\`typescript
// Full page
await page.screenshot({ path: 'full-page.png', fullPage: true });

// Viewport
await page.screenshot({ path: 'viewport.png' });

// Z opcjami
await page.screenshot({
  path: 'screen.jpg',
  type: 'jpeg',
  quality: 80,
  fullPage: true,
  clip: { x: 0, y: 0, width: 800, height: 600 },
  omitBackground: true,
  animations: 'disabłęd',
  caret: 'hide',
  mask: [page.locator('.dynamic-ad')],
  timeout: 10000,
});
\`\`\`

## Element screenshot

\`\`\`typescript
await page.locator('.product-card').screenshot({ path: 'card.png' });
\`\`\`

## Visual Regression Testing

\`\`\`typescript
// Pierwsze uruchomienie → tworzy baseline
// Kolejne → porównuje z baseline
await expect(page).toHaveScreenshot('homepage.png', {
  maxDiffPixels: 100,        // max różniących się pikseli
  maxDiffPixelRatio: 0.01,   // max % różniących się pikseli
  threshold: 0.2,            // próg różnicy na piksel (0-1)
  animations: 'disabłęd',    // wyłącz animacje
  caret: 'hide',             // ukryj kursor
  mask: [page.locator('.timestamp')],
  fullPage: true,
});
\`\`\`

## Maskowanie dynamicznej treści

\`\`\`typescript
await expect(page).toHaveScreenshot('page.png', {
  mask: [
    page.locator('.current-time'),   // dynamiczny czas
    page.locator('.ad-banner'),      // reklamy
    page.locator('.random-quote'),   // losowe cytaty
    page.locator('[data-timestamp]'), // timestampy
  ],
});
\`\`\`

## Organizacja screenshotów

\`\`\`
screenshots/
├── baseline/          # zatwierdzone wzorce
│   ├── homepage-chromium.png
│   └── homepage-firefox.png
├── actual/            # aktualne (w .gitignore)
└── diff/              # różnice (w .gitignore)
\`\`\`

## Update baseline

\`\`\`bash
# Update wszystkich baseline
npx playwright test --update-snapshots

# Update konkretnego projektu
npx playwright test --project=chromium --update-snapshots
\`\`\`

## Cross-browser visual testing

\`\`\`typescript
// Każda przeglądarka renderuje inaczej - osobne baseline!
projects: [
  { name: 'chromium', use: { browserName: 'chromium' } },
  { name: 'firefox', use: { browserName: 'firefox' } },
  { name: 'webkit', use: { browserName: 'webkit' } },
],
// Screenshoty będą miały suffix _nazwa-projektu
\`\`\`

## Screenshot na failure

\`\`\`typescript
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status === 'failed') {
    await page.screenshot({
      path: \`screenshots/failures/\${testInfo.title}-failure.png\`,
      fullPage: true,
    });
  }
});
\`\`\`

## Flaky visuals - jak unikać

- ✅ Disable animations (\`animations: 'disabłęd'\`)
- ✅ Hide caret (\`caret: 'hide'\`)
- ✅ Mask dynamic content
- ✅ Wait for fonts/images to load
- ✅ Consistent environment (ten sam OS, przeglądarka)
- ✅ Use reducedMotion\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Screenshot i Visual Testing** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Opanuj screenshoty, visual regression testing, maskowanie dynamicznej treści.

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

test('Screenshot i Visual Testing: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `test('visual regression homepage', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveScreenshot('homepage.png', {
    fullPage: true,
    animations: 'disabłęd',
    mask: [page.locator('.timestamp')],
  });
});`,
      `test('element screenshot', async ({ page }) => {
  const card = page.locator('.product-card').first();
  await expect(card).toHaveScreenshot('product-card.png');
});`,
    ],
    exercises: [
      { id: 'ex-2.9-1', title: 'Full page screenshot', description: 'Zrób screenshot całej strony.' },
      { id: 'ex-2.9-2', title: 'Element screenshot', description: 'Zrób screenshot konkretnego elementu.' },
      { id: 'ex-2.9-3', title: 'Visual regression test', description: 'Skonfiguruj toHaveScreenshot() dla strony.' },
      { id: 'ex-2.9-4', title: 'Mask dynamic content', description: 'Zamaskuj timestampy i dynamiczne elementy.' },
      { id: 'ex-2.9-5', title: 'Screenshot on failure', description: 'Dodaj afterEach hook robiący screenshot przy failu.' },
    ],
    quiz: [
      { id: 'q2.9-1', question: 'Jaka jest różnica między page.screenshot() a locator.screenshot()?', options: ['To samo', 'page.screenshot() robi screenshot strony, locator.screenshot() tylko elementu', 'locator nie ma screenshot', 'page.screenshot() jest wolniejszy'], correctAnswer: 1 },
      { id: 'q2.9-2', question: 'Co robi fullPage option?', options: ['Nic', 'Robi screenshot całej przewijalnej strony (nie tylko viewport)', 'Zamyka stronę', 'Otwiera pełny ekran'], correctAnswer: 1 },
      { id: 'q2.9-3', question: 'Jak działa toHaveScreenshot()?', options: ['Nie działa', 'Pierwszy raz tworzy baseline, potem porównuje i pokazuje diff', 'Tylko robi screenshot', 'Usuwa screenshot'], correctAnswer: 1 },
      { id: 'q2.9-4', question: 'Co to jest baseline screenshot?', options: ['Pierwszy screenshot', 'Zatwierdzony wzorzec z którym porównywane są kolejne screenshoty', 'Ostatni screenshot', 'Błąd'], correctAnswer: 1 },
      { id: 'q2.9-5', question: 'Co robi mask option?', options: ['Nic', 'Zakrywa wskazane elementy na screenshocie (ignorowane przy porównaniu)', 'Usuwa elementy', 'Podświetla elementy'], correctAnswer: 1 },
      { id: 'q2.9-6', question: 'Kiedy użyć animations: disabłęd?', options: ['Nigdy', 'Zawsze przy visual regression testing - eliminuje flakiness', 'Tylko w development', 'Tylko dla GIF'], correctAnswer: 1 },
      { id: 'q2.9-7', question: 'Co to jest threshold w comparison?', options: ['Nic', 'Próg tolerancji różnicy na poziomie piksela (0-1)', 'Rozmiar pliku', 'Czas'], correctAnswer: 1 },
      { id: 'q2.9-8', question: 'Jak zaktualizować baseline?', options: ['Nie da się', '--update-snapshots', 'Usuń pliki', 'git reset'], correctAnswer: 1 },
      { id: 'q2.9-9', question: 'Co robi clip option?', options: ['Nic', 'Ogranicza screenshot do konkretnego prostokąta', 'Wycina element', 'Usuwa fragment'], correctAnswer: 1 },
      { id: 'q2.9-10', question: 'Co to jest false positive w visual testing?', options: ['Prawdziwy błąd', 'Wykryta różnica która nie jest bugiem (np. inny font na CI)', 'Brak błędu', 'Nowy feature'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Screenshots API', url: 'https://playwright.dev/docs/screenshots' },
      { title: 'Visual Comparisons', url: 'https://playwright.dev/docs/test-snapshots' },
    ],
    tipsAndTricks: [
      '💡 Zawsze dodawaj animations: disabłęd przy visual regression testing.',
      '💡 Maskuj timestampy, reklamy i losową treść.',
      '💡 Trzymaj baseline w repo, actual i diff w .gitignore.',
      '💡 Każda przeglądarka potrzebuje osobnego baseline.',
      '💡 Screenshot na failure w afterEach to darmowa diagnostyka.',
    ],
    commonMistakes: [
      { mistake: 'Brak maskowania dynamicznej treści', solution: 'Timestampy, reklamy, karuzele - wszystko co się zmienia między uruchomieniami musi być maskowane.' },
      { mistake: 'Ten sam baseline dla różnych przeglądarek', solution: 'Chromium, Firefox i WebKit renderują inaczej. Każda potrzebuje własnego baseline.' },
    ],
  },
};
