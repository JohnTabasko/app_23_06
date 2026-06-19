import type { Lesson } from "../../../renderer/types";
export const lesson16_3: Lesson = {
  id: "16.3", moduleId: 16, title: "Testowanie WebSocket i SSE", duration: "75 min",
  description: "WebSocket testing, SSE (Server-Sent Events), CDP monitoring, reconnection testing, multi-user scenarios, real-time communication, page.evaluate WebSocket",
  order: 3, difficulty: "advanced",
  tags: ["WebSocket", "SSE", "real-time", "CDP", "reconnection", "multi-user", "chat", "notifications"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Testujesz WebSocket: polaczenie, wysylanie/odbieranie wiadomosci
- Monitorujesz WebSocket ramki przez Chrome DevTools Protocol (CDP)
- Testujesz SSE (Server-Sent Events): notyfikacje, event stream
- Testujesz reconnection: rozlaczenie → automatyczne ponowne polaczenie
- Testujesz scenariusze multi-user z wieloma page
- Rozumiesz ograniczenia Playwright dla WebSocket i jak je omijac`,
    theory: `# 16.3: Testowanie WebSocket i SSE

## Dlaczego testować komunikację czasu rzeczywistego?

Aplikacje real-time są wszędzie: chat, notyfikacje, live dashboardy, collaborative editing, gry online, tickery giełdowe. **Tradycyjne testy HTTP nie pokrywają komunikacji dwukierunkowej.** WebSocket i Server-Sent Events (SSE) wymagają osobnego podejścia.

**Co może pójść źle:**
- WebSocket nie łączy się (zły URL, brak autoryzacji)
- Wiadomości nie docierają (kolejka, timeout)
- Reconnection nie działa (utrata połaczenia)
- Kolejność wiadomości jest niepoprawna
- Rate limiting nie działa
- Multi-user: czy user A widzi wiadomości usera B?

## WebSocket Testing przez page.route()

Playwright nie ma natywnego WebSocket API, ale możesz nasłuchiwać zdarzeń:

\`\`\`typescript
test("WebSocket - chat message send/receive", async ({ page }) => {
  const wsMessages: string[] = [];

  // Nasluchuj WebSocket (przez window)
  await page.evaluate(() => {
    const ws = new WebSocket("ws://localhost:3001/ws");
    ws.onmessage = (event) => {
      (window as any).__wsMessages.push(event.data);
    };
    (window as any).__wsMessages = [];
  });

  // Wyslij wiadomosc
  await page.fill("#chat-input", "Hello!");
  await page.click("#send");

  // Sprawdz czy wiadomosc dotarla
  await expect(async () => {
    const msgs = await page.evaluate(() => (window as any).__wsMessages);
    expect(msgs).toContain("Hello!");
  }).toPass({ timeout: 5000 });
});
\`\`\`

## Monitorowanie WebSocket przez CDP

\`\`\`typescript
test("WebSocket - monitor przez CDP", async ({ page }) => {
  const client = await page.context().newCDPSession(page);
  const frames: any[] = [];

  // Nasluchuj wszystkich WebSocket ramek
  await client.send("Network.enable");
  client.on("Network.webSocketFrameSent", (frame) => {
    frames.push({ direction: "sent", data: frame.response.payloadData });
  });
  client.on("Network.webSocketFrameReceived", (frame) => {
    frames.push({ direction: "received", data: frame.response.payloadData });
  });

  await page.goto("/chat");
  await page.fill("#message", "CDP test");
  await page.click("#send");

  // Sprawdz czy ramka zostala wyslana
  const sent = frames.find(f => f.direction === "sent");
  expect(sent).toBeDefined();
  expect(sent.data).toContain("CDP test");
});
\`\`\`

## SSE (Server-Sent Events) Testing

\`\`\`typescript
test("SSE - notifications received", async ({ page }) => {
  const events: string[] = [];

  // Nasluchuj SSE
  await page.evaluate(() => {
    const evtSource = new EventSource("/api/events");

    evtSource.onmessage = (event) => {
      (window as any).__sseEvents.push(event.data);
    };
    (window as any).__sseEvents = [];
  });

  // Wyzwol zdarzenie (np. przez REST API)
  await page.request.post("/api/notify", {
    data: { userId: 1, message: "Nowa wiadomosc" },
  });

  // Sprawdz czy SSE dostarczyl zdarzenie
  await expect(async () => {
    const evts = await page.evaluate(() => (window as any).__sseEvents);
    expect(evts.length).toBeGreaterThan(0);
  }).toPass({ timeout: 5000 });
});
\`\`\`

## Testowanie reconnection

\`\`\`typescript
test("WebSocket - reconnection", async ({ page }) => {
  // Polacz
  await page.evaluate(() => {
    (window as any).__ws = new WebSocket("ws://localhost:3001/ws");
    (window as any).__reconnectCount = 0;
    (window as any).__ws.onclose = () => {
      setTimeout(() => {
        (window as any).__ws = new WebSocket("ws://localhost:3001/ws");
        (window as any).__reconnectCount++;
      }, 100);
    };
  });

  // Zamknij polaczenie
  await page.evaluate(() => (window as any).__ws.close());

  // Sprawdz czy nastapila rekonekcja
  await expect(async () => {
    const count = await page.evaluate(() => (window as any).__reconnectCount);
    expect(count).toBe(1);
  }).toPass({ timeout: 2000 });
});
\`\`\`

## Testowanie wielu użytkowników (multi-user)

\`\`\`typescript
test("WebSocket - multi user chat", async ({ browser }) => {
  const alice = await browser.newPage();
  const bob = await browser.newPage();

  // Alice loguje sie i wchodzi na chat
  await alice.goto("/login");
  await alice.fill("#email", "alice@test.pl");
  await alice.fill("#password", "pass");
  await alice.click("button[type=submit]");
  await alice.goto("/chat");

  // Bob loguje sie
  await bob.goto("/login");
  await bob.fill("#email", "bob@test.pl");
  await bob.fill("#password", "pass");
  await bob.click("button[type=submit]");
  await bob.goto("/chat");

  // Alice wysyla wiadomosc
  await alice.fill("#chat-input", "Czesc Bob!");
  await alice.click("#send");

  // Bob powinien zobaczyc wiadomosc Alice
  await expect(bob.locator(".message")).toContainText("Czesc Bob!");
});
\`\`\`

## Podsumowanie

WebSocket i SSE to kluczowe technologie w nowoczesnych aplikacjach. Testuj je przez page.evaluate() do tworzenia połaczeń i nasłuchiwania, CDP do monitorowania ramek, wielu stron (browser.newPage()) do testow multi-user. Pamiętaj o reconnection, kolejności wiadomości i izolacji między użytkownikami.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Testowanie WebSocket i SSE** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **projektów praktycznych i tematów zaawansowanych**, a więc koncentruje się na łączeniu wiedzy w realistycznych projektach oraz obsłudze integracji zewnętrznych.

Zakres lekcji można streścić następująco: WebSocket testing, SSE (Server-Sent Events), CDP monitoring, reconnection testing, multi-user scenarios, real-time communication, page.evaluate WebSocket.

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

test('Testowanie WebSocket i SSE: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// WebSocket przez page.evaluate
await page.evaluate(() => {
  const ws = new WebSocket("ws://localhost:3001/ws");
  ws.onmessage = (e) => (window as any).__msgs.push(e.data);
  (window as any).__msgs = [];
});`,
      `// CDP WebSocket monitoring
const client = await page.context().newCDPSession(page);
await client.send("Network.enable");
client.on("Network.webSocketFrameReceived", (f) => {
  console.log("WS frame:", f.response.payloadData);
});`,
      `// Multi-user WebSocket
const alice = await browser.newPage();
const bob = await browser.newPage();
await alice.fill("#chat", "Hello Bob!");
await alice.click("#send");
await expect(bob.locator(".message")).toContainText("Hello Bob!");`,
      `// SSE testing
await page.evaluate(() => {
  const src = new EventSource("/api/events");
  src.onmessage = (e) => (window as any).__events.push(e.data);
});`
    ],
    exercises: [
      { id: "ex-16-3-1", title: "WebSocket send/receive", description: "Stworz test WebSocket: polacz, wyslij wiadomosc, sprawdź czy dotarla." },
      { id: "ex-16-3-2", title: "CDP monitoring", description: "Monitoruj WS ramki przez CDP. Zapisz wszystkie sent/received frames." },
      { id: "ex-16-3-3", title: "SSE testing", description: "Przetestuj SSE: wyzwol zdarzenie przez REST, sprawdź czy SSE dostarczyl." },
      { id: "ex-16-3-4", title: "Reconnection", description: "Przetestuj reconnect: zamknij WS, sprawdź czy automatycznie sie polaczyl." },
      { id: "ex-16-3-5", title: "Multi-user chat", description: "Przetestuj chat z 2 użytkownikami na 2 stronach. Czy wiadomosci docieraja?" }
    ],
    quiz: [
      { id: "q16-3-1", question: "WebSocket to:", options: ["HTTP request", "Polaczenie dwukierunkowe", "Baza danych", "Plik"], correctAnswer: 1 },
      { id: "q16-3-2", question: "SSE oznacza:", options: ["Nic", "Server-Sent Events", "Simple Server", "None"], correctAnswer: 1 },
      { id: "q16-3-3", question: "CDP sluzy do:", options: ["Nic", "Monitorowania WebSocket ramek", "Testowania", "Logowania"], correctAnswer: 1 },
      { id: "q16-3-4", question: "Jak testowac multi-user?", options: ["Nic", "browser.newPage() dla kazdego użytkownika", "Jeden page", "Nie da sie"], correctAnswer: 1 },
      { id: "q16-3-5", question: "Co testowac w WebSocket?", options: ["Nic", "Polaczenie, wiadomosci, reconnection", "Tylko laczenie", "Tylko rozlaczanie"], correctAnswer: 1 },
      { id: "q16-3-6", question: "toPass() sluzy do:", options: ["Nic", "Czekania az warunek spelniony (retry)", "Szybszych testow", "Mniej kodu"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright CDP", url: "https://playwright.dev/docs/api/class-cdpsession" },
      { title: "WebSocket API", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSocket" },
      { title: "EventSource (SSE)", url: "https://developer.mozilla.org/en-US/docs/Web/API/EventSource" }
    ],
    tipsAndTricks: [
      "CDP to najpewniejszy sposob monitorowania WebSocket w Playwright.",
      "Dla multi-user testow używaj browser.newPage() - kazda strona ma osobny kontekst.",
      "toPass() z timeoutem - czekaj na asynchroniczne wiadomosci bez waitForTimeout.",
      "page.evaluate() tworzy WS/SSE w kontekscie przeglądarki - tak jak robi to prawdziwy kod.",
      "Testuj reconnect zawsze - to najczestszy bug w aplikacjach real-time."
    ],
    commonMistakes: [
      { mistake: "Testowanie WebSocket jak HTTP", solution: "WebSocket jest dwukierunkowy i trwaly. Nie dziala jak REST. Uzywaj CDP/evaluate." },
      { mistake: "Brak testow reconnection", solution: "99% bugow WebSocket to reconnect. Testuj rozlaczenie i automatyczne ponowne polaczenie." },
      { mistake: "Jeden page dla multi-user", solution: "Wspoldzielony stan. Uzywaj browser.newPage() dla kazdego użytkownika." }
    ],
  },
};
