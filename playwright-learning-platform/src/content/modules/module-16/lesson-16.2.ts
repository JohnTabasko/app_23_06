import type { Lesson } from "../../../renderer/types";
export const lesson16_2: Lesson = {
  id: "16.2", moduleId: 16, title: "Testowanie emaili", duration: "75 min",
  description: "MailHog, Mailpit, SMTP testing, activation links, password reset flow, HTML template validation, email content assertions, REST API for emails",
  order: 2, difficulty: "intermediate",
  tags: ["email", "MailHog", "Mailpit", "SMTP", "activation", "reset-password", "HTML-email", "transactional"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Konfigurujesz MailHog/Mailpit jako lokalny serwer SMTP
- Testujesz czy email zostal wyslany po akcji użytkownika
- Sprawdzasz tresc emaila: temat, body, linki, dane osobowe
- Testujesz pelny flow: rejestracja → email → link aktywacyjny
- Testujesz reset hasla: zadanie → link → nowe haslo → logowanie
- Walidujesz szablony HTML: brak placeholderow, poprawna struktura`,
    theory: `# 16.2: Testowanie emaili

## Dlaczego testować emaile?

Email to krytyczna część user experience: rejestracja, reset hasła, potwierdzenie zamówienia, powiadomienia. **Zepsuty email = utracony klient.** Automatyczne testy emaili sprawdźają nie tylko czy email został wysłany, ale też czy ma poprawną treść, linki, formatowanie.

**Co testować:**
- Czy email został wysłany (nie utknął w kolejce)
- Czy treść jest poprawna (imię, kwota, link)
- Czy linki działają i prowadzą we właściwe miejsce
- Czy formatowanie HTML jest poprawne
- Czy email nie trafia do spamu (SPF, DKIM, DMARC)
- Czy załączniki są poprawne

## MailHog / Mailpit - lokalny serwer SMTP

**Dlaczego MailHog?** To lokalny serwer SMTP z web UI i REST API. Przechwytuje wszystkie emaile wysłane przez aplikację, nie wysyła ich na prawdziwe adresy. Idealne do testów.

\`\`\`yaml
# docker-compose: dodaj MailHog
services:
  mailhog:
    image: mailhog/mailhog
    ports:
      - "1025:1025"  # SMTP
      - "8025:8025"  # Web UI
\`\`\`

Konfiguracja aplikacji: \`SMTP_HOST=localhost SMTP_PORT=1025\`

## Testowanie przez API MailHog

\`\`\`typescript
test("email wyslany po rejestracji", async ({ page, request }) => {
  // 1. Zarejestruj użytkownika
  await page.goto("/register");
  const email = "test-" + Date.now() + "@test.pl";
  await page.fill("#email", email);
  await page.fill("#password", "Test123!");
  await page.click("button[type=submit]");

  // 2. Sprawdz czy email trafil do MailHog
  const resp = await request.get(
    "http://localhost:8025/api/v2/messages"
  );
  const messages = (await resp.json()).items;
  const welcomeEmail = messages.find(
    m => m.To.some(t => t.Address === email)
  );
  expect(welcomeEmail).toBeDefined();

  // 3. Sprawdz tresc
  expect(welcomeEmail!.Subject).toContain("Witaj");

  // 4. Sprawdz link aktywacyjny
  const body = welcomeEmail!.Content.Body;
  expect(body).toContain("/activate?token=");
});
\`\`\`

## Testowanie linków aktywacyjnych

\`\`\`typescript
test("link aktywacyjny dziala", async ({ page, request }) => {
  // 1. Rejestracja
  await page.goto("/register");
  await page.fill("#email", "test@test.pl");
  await page.fill("#password", "Test123!");
  await page.click("button[type=submit]");

  // 2. Pobierz link z MailHog
  const resp = await request.get(
    "http://localhost:8025/api/v2/messages"
  );
  const body = (await resp.json()).items[0].Content.Body;
  const linkMatch = body.match(/https?:\/\/[^\s]+activate[^\s]+/);
  const activationLink = linkMatch![0];

  // 3. Kliknij link aktywacyjny
  await page.goto(activationLink);
  await expect(page.locator("text=Konto aktywowane")).toBeVisible();
});
\`\`\`

## Testowanie resetu hasła

\`\`\`typescript
test("reset hasla - pelny flow", async ({ page, request }) => {
  // 1. Popros o reset
  await page.goto("/forgot-password");
  await page.fill("#email", "user@test.pl");
  await page.click("button[type=submit]");
  await expect(page.locator("text=Email wyslany")).toBeVisible();

  // 2. Pobierz link z MailHog
  const resp = await request.get("http://localhost:8025/api/v2/messages");
  const body = (await resp.json()).items[0].Content.Body;
  const resetLink = body.match(/https?:\/\/[^\s]+reset[^\s]+/)![0];

  // 3. Ustaw nowe haslo
  await page.goto(resetLink);
  await page.fill("#new-password", "NewPass123!");
  await page.fill("#confirm-password", "NewPass123!");
  await page.click("button[type=submit]");

  // 4. Zaloguj sie nowym haslem
  await page.goto("/login");
  await page.fill("#email", "user@test.pl");
  await page.fill("#password", "NewPass123!");
  await page.click("button[type=submit]");
  await expect(page).toHaveURL("**/dashboard");
});
\`\`\`

## Testowanie szablonów HTML

\`\`\`typescript
test("email HTML - poprawna struktura", async ({ request }) => {
  // Pobierz ostatni email
  const resp = await request.get("http://localhost:8025/api/v2/messages");
  const email = (await resp.json()).items[0];

  // Sprawdz strukture HTML
  expect(email.Content.Body).toContain("<!DOCTYPE html>");
  expect(email.Content.Body).toContain("<html");
  expect(email.Content.Body).toContain("</html>");

  // Sprawdz czy nie ma placeholderow
  expect(email.Content.Body).not.toContain("{{");
  expect(email.Content.Body).not.toContain("undefined");
  expect(email.Content.Body).not.toContain("null");

  // Sprawdz kluczowe elementy
  expect(email.Content.Body).toContain(userName);
  expect(email.Content.Body).toContain(orderNumber);
});
\`\`\`

## Mailpit - alternatywa dla MailHog

Mailpit to nowsza alternatywa z lepszym UI i wsparciem dla MIME. API podobne, ale bardziej rozbudowane. \`docker run -d -p 1025:1025 -p 8025:8025 axllent/mailpit\`

## Podsumowanie

Automatyczne testy emaili to must-have dla kazdej aplikacji z mailem. MailHog/Mailpit daje lokalne SMTP + REST API. Testuj: czy email wyslany, czy tresc poprawna, czy linki dzialaja, czy HTML nie ma placeholderow. Pelny flow: rejestracja → email → link aktywacyjny → konto aktywne.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Testowanie emaili** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **projektów praktycznych i tematów zaawansowanych**, a więc koncentruje się na łączeniu wiedzy w realistycznych projektach oraz obsłudze integracji zewnętrznych.

Zakres lekcji można streścić następująco: MailHog, Mailpit, SMTP testing, activation links, password reset flow, HTML template validation, email content assertions, REST API for emails.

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

test('Testowanie emaili: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// MailHog API - sprawdź czy email wyslany
const resp = await request.get("http://localhost:8025/api/v2/messages");
const messages = (await resp.json()).items;
const email = messages.find(m => m.To.some(t => t.Address === userEmail));
expect(email).toBeDefined();`,
      `// Wyciagnij link aktywacyjny z emaila
const body = email.Content.Body;
const link = body.match(/https?:\/\/[^\s]+activate[^\s]+/)![0];
await page.goto(link);
await expect(page.locator("text=Konto aktywowane")).toBeVisible();`,
      `// Walidacja HTML emaila
expect(email.Content.Body).toContain("<!DOCTYPE html>");
expect(email.Content.Body).not.toContain("{{");  // brak placeholderow
expect(email.Content.Body).not.toContain("undefined");`,
      `// MailHog docker-compose
mailhog:
  image: mailhog/mailhog
  ports: ["1025:1025", "8025:8025"]`
    ],
    exercises: [
      { id: "ex-16-2-1", title: "MailHog setup", description: "Dodaj MailHog do docker-compose. Skonfiguruj aplikacje na SMTP localhost:1025." },
      { id: "ex-16-2-2", title: "Email po rejestracji", description: "Przetestuj: rejestracja → sprawdź MailHog API → email istnieje?" },
      { id: "ex-16-2-3", title: "Link aktywacyjny", description: "Przetestuj: rejestracja → wyciagnij link z emaila → otworz → konto aktywne." },
      { id: "ex-16-2-4", title: "Reset hasla", description: "Przetestuj pelny flow resetu hasla: zadanie → email → link → nowe haslo." },
      { id: "ex-16-2-5", title: "HTML validation", description: "Sprawdz szablon: DOCTYPE, brak placeholderow, dane użytkownika w tresci." }
    ],
    quiz: [
      { id: "q16-2-1", question: "MailHog to:", options: ["Klient email", "Lokalny serwer SMTP z API", "Baza danych", "Plugin CI"], correctAnswer: 1 },
      { id: "q16-2-2", question: "MailHog API endpoint:", options: ["/api", "/api/v2/messages", "/messages", "/email"], correctAnswer: 1 },
      { id: "q16-2-3", question: "Co testowac w emailach?", options: ["Nic", "Czy wyslany, tresc, linki, HTML", "Tylko tytul", "Tylko adres"], correctAnswer: 1 },
      { id: "q16-2-4", question: "Jak wyciagnac link z emaila?", options: ["Recznie", "Regex z body emaila", "Nie da sie", "Zgadywac"], correctAnswer: 1 },
      { id: "q16-2-5", question: "Czego NIE powinno byc w HTML emailu?", options: ["HTML", "Placeholderow {{}} i undefined", "Linkow", "Obrazow"], correctAnswer: 1 },
      { id: "q16-2-6", question: "Mailpit to:", options: ["To samo co MailHog", "Nowsza alternatywa MailHog", "Baza danych", "Plugin"], correctAnswer: 1 }
    ],
    references: [
      { title: "MailHog", url: "https://github.com/mailhog/MailHog" },
      { title: "Mailpit", url: "https://github.com/axllent/mailpit" },
      { title: "MailHog API v2", url: "https://github.com/mailhog/MailHog/blob/master/docs/APIv2.md" }
    ],
    tipsAndTricks: [
      "MailHog API v2: /api/v2/messages - pelna lista, /api/v2/message/{id} - szczegoly.",
      "Regex do wyciagania linkow: /https?:\/\/[^\s]+/. Uwaga na znaki specjalne.",
      "Testuj pelny flow: rejestracja → email → link → aktywacja. Nie testuj tylko pojedynczego kroku.",
      "Czysc MailHog przed kazdym testem: DELETE /api/v1/messages.",
      "Sprawdzaj czy email nie zawiera placeholderow ({{name}}, undefined, null)."
    ],
    commonMistakes: [
      { mistake: "Testowanie tylko ze email wyslany", solution: "Email wyslany ale z pustym body. Sprawdzaj tresc, linki, dane." },
      { mistake: "Brak czyszczenia MailHog przed testem", solution: "Test widzi emaile z poprzedniego runu. DELETE /api/v1/messages przed kazdym testem." },
      { mistake: "Nie testowanie linkow", solution: "Link aktywacyjny prowadzi na 404. Wyciagaj link z emaila i otwieraj go w tescie." }
    ],
  },
};
