import type { Lesson } from "../../../renderer/types";
export const lesson9_1: Lesson = {
  id: "9.1", moduleId: 9, title: "Narzędzia debugowania w Playwright", duration: "120 min",
  description: "Playwright Inspector, Trace Viewer, UI Mode, page.pause(), VS Code, console/network debugging, CI artifacts", order: 1, difficulty: "intermediate", tags: ["debugging","inspector","trace","UI-mode","VS-Code","console","CI"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał: uruchomić Inspector (--debug) i przechodzić test krok po kroku, analizować Trace Viewer (time-travel debugging), używać UI Mode, debugować w VS Code, zbierać artifacty w CI.`,
    theory: `# 9.1: Narzędzia debugowania w Playwright

## Dlaczego debugowanie testów jest trudniejsze niż zwykłego kodu?

Testy automatyzacyjne operują na złożonym stosie technologicznym: przeglądarka + silnik JavaScript + DOM + sieć + zdarzenia asynchroniczne. Gdy test failuje, rzadko od razu widać przyczynę. Playwright dostarcza 5 narzędzi które rozwiązują ten problem.

## 1. Playwright Inspector (--debug)

Najpotężniejsze narzędzie do interaktywnego debugowania. Uruchamiasz test z flagą --debug, a Playwright otwiera Inspector gdzie możesz przechodzić test krok po kroku (Step Over), używać Locator Pickera (kliknij element → zobacz selektor) i nagrywać akcje.

\`\`\`bash
npx playwright test --debug          # Otwiera Inspector
PWDEBUG=1 npx playwright test         # To samo przez zmienną
npx playwright test --debug --headed  # Inspector + widoczna przeglądarka
\`\`\`

## 2. Trace Viewer — time-travel debugging

Trace Viewer nagrywa pełną historię testu: każdy krok, snapshot DOM, screenshoty, requesty sieciowe, logi konsoli. To jak nagrywanie ekranu dla testu — możesz przewinąć do momentu błędu i zobaczyć dokładny stan strony.

\`\`\`typescript
// playwright.config.ts — NAJLEPSZA konfiguracja
use: {
  trace: 'retain-on-failure',  // tylko dla failed testów
  // trace: 'on' — zawsze (wolniejsze, więcej miejsca)
  // trace: 'on-first-retry' — tylko przy pierwszym retry
},
\`\`\`

\`\`\`bash
npx playwright show-trace trace.zip  # otwórz konkretny plik
\`\`\`

## 3. UI Mode (--ui)

Interaktywny explorer testów z podglądem na żywo. Oferuje: watch mode, filtrowanie testów, time travel, podgląd trace.

\`\`\`bash
npx playwright test --ui
\`\`\`

## 4. page.pause() — interaktywny breakpoint

\`\`\`typescript
test('debugowanie z page.pause()', async ({ page }) => {
  await page.goto('/login');
  await page.fill('#email', 'test@test.pl');
  await page.pause(); // test się zatrzyma — sprawdź stan ręcznie
  await page.click('button');
});
\`\`\`

## 5. VS Code debugging

Skonfiguruj .vscode/launch.json by debugować testy z breakpointami bezpośrednio z IDE.

## Console + Network

\`\`\`typescript
page.on('console', msg => console.log('BROWSER:', msg.text()));
page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
page.on('requestfailed', req => console.log('NET FAIL:', req.url()));
\`\`\`

## Screenshot debugging — przed/po

\`\`\`typescript
await page.screenshot({ path: 'before.png', fullPage: true });
await page.click('button');
await page.screenshot({ path: 'after.png', fullPage: true }); // porównaj!
\`\`\`

## CI — zbieraj artifacty

\`\`\`typescript
use: { screenshot: 'only-on-failure', video: 'retain-on-failure', trace: 'retain-on-failure' },
// Upload: playwright-report/ i test-results/
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Narzędzia debugowania w Playwright** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **diagnostyki i raportowania**, a więc koncentruje się na skracaniu czasu od wykrycia awarii do zrozumienia jej przyczyny.

Zakres lekcji można streścić następująco: Playwright Inspector, Trace Viewer, UI Mode, page.pause(), VS Code, console/network debugging, CI artifacts.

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

test('Narzędzia debugowania w Playwright: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
    codeExamples: [`// Kompletny zestaw debugowania
test('debug example', async ({ page }) => {
  page.on('console', msg => console.log('BROWSER:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  await page.goto('/');
  await page.screenshot({ path: 'before.png', fullPage: true });
  console.log('URL:', page.url(), 'Title:', await page.title());
  await page.pause(); // interaktywny breakpoint
  await page.click('button');
  await page.screenshot({ path: 'after.png' });
});`,`// playwright.config.ts — optymalna konfiguracja
use: { screenshot: 'only-on-failure', video: 'retain-on-failure', trace: 'retain-on-failure' },`], exercises: [{id:"ex-9-1-1",title:"Inspector",description:"Uruchom --debug. Przejdź krok po kroku przez 5 akcji."},{id:"ex-9-1-2",title:"Trace Viewer",description:"Nagraj trace dla failed testu i przeanalizuj moment błędu."},{id:"ex-9-1-3",title:"UI Mode",description:"Uruchom --ui. Przefiltruj testy po @smoke."},{id:"ex-9-1-4",title:"page.pause()",description:"Wstaw przed krytyczną asercją — ręcznie zweryfikuj stan."},{id:"ex-9-1-5",title:"VS Code debug",description:"Skonfiguruj launch.json i debuguj z breakpointami."},{id:"ex-9-1-6",title:"Console+network",description:"Dodaj nasłuchiwanie console, pageerror, requestfailed."},{id:"ex-9-1-7",title:"CI artifacts",description:"Skonfiguruj retain-on-failure dla trace/screenshot/video."}], quiz: [
      { id: "q9-1-1", question: "Jak uruchomic Playwright Inspector?", options: ["npx playwright test", "npx playwright test --debug", "npm start", "node test.js"], correctAnswer: 1 },
      { id: "q9-1-2", question: "Trace Viewer pokazuje:", options: ["Tylko logi", "Pelna os czasu: akcje, screenshoty, requesty, logi", "Tylko błędy", "Nic"], correctAnswer: 1 },
      { id: "q9-1-3", question: "UI Mode (--ui) pozwala na:", options: ["Nic", "Przegladanie, filtrowanie i debugowanie testow w GUI", "Tylko uruchamianie", "Tylko czytanie"], correctAnswer: 1 },
      { id: "q9-1-4", question: "page.pause() dziala jak:", options: ["Nic", "Interaktywny breakpoint - zatrzymuje test", "Konczenie testu", "Pominiecie"], correctAnswer: 1 },
      { id: "q9-1-5", question: "Ktora konfiguracja trace jest optymalna?", options: ["trace: 'on'", "trace: 'retain-on-failure'", "trace: 'off'", "Bez trace"], correctAnswer: 1 },
      { id: "q9-1-6", question: "Co robic z trace/screenshot w CI?", options: ["Ignorowac", "Zbierac jako artifacts (retain-on-failure)", "Usuwac", "Tylko lokalnie"], correctAnswer: 1 },
      { id: "q9-1-7", question: "VS Code debug - co potrzebne?", options: ["Nic", "Konfiguracja launch.json + breakpointy w kodzie", "Nowe IDE", "Plugin"], correctAnswer: 1 },
      { id: "q9-1-8", question: "page.on('console') sluzy do:", options: ["Nic", "Przechwytywania console.log z przeglądarki", "Szybszych testow", "Nic"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Debugging Guide", url: "https://playwright.dev/docs/debug" },
      { title: "Playwright Trace Viewer", url: "https://playwright.dev/docs/trace-viewer" },
      { title: "Playwright UI Mode", url: "https://playwright.dev/docs/test-ui-mode" }
    ], tipsAndTricks: ["trace:'retain-on-failure' — nie spowalnia, daje pełen obraz.","page.pause() to interaktywny breakpoint.","W CI zbieraj screenshot+video+trace."], commonMistakes: [
      { mistake: "Debugowanie przez console.log zamiast Inspectora", solution: "Inspector pokazuje stan krok po kroku. console.log wymaga zgadywania. Uzywaj Inspectora." },
      { mistake: "Ignorowanie trace w CI", solution: "Bez trace nie wiesz co sie stalo. retain-on-failure daje pelny obraz tylko przy fail." },
      { mistake: "Brak nasluchiwania błędow konsoli", solution: "page.on('pageerror') lapie błędy JS. Dodaj do globalnej konfiguracji." }
    ],
  },
};
