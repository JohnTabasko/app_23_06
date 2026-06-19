import type { Lesson } from "../../../renderer/types";
export const lesson8_3: Lesson = {
  id: "8.3", moduleId: 8, title: "API Contracts i Schema Validation", duration: "90 min",
  description: "OpenAPI, JSON Schema, Ajv, Pact consumer/provider testing, Pact Broker, breaking changes detection, API versioning, contract-first development",
  order: 3, difficulty: "intermediate",
  tags: ["OpenAPI","JSON-Schema","Ajv","contract","Pact","versioning","breaking-changes","Pact-Broker","consumer-driven"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Tworzysz specyfikacje OpenAPI dla REST API
- Walidujesz odpowiedzi API z JSON Schema przez Ajv
- Implementujesz contract testing consumer-driven z Pact
- Publikujesz kontrakty do Pact Broker i weryfikujesz provider
- Automatycznie wykrywasz breaking changes przez openapi-diff
- Wybierasz strategie wersjonowania API dopasowana do projektu`,
    theory: `# 8.3: API Contracts i Schema Validation

## Dlaczego kontrakty API są fundamentem?

API to umowa między frontendem a backendem. Backend obiecuje: "na GET /users/1 dostaniesz {id, name, email}". Frontend na tym polega. Gdy backend zmienia strukturę (np. user_name → username) bez ostrzeżenia, frontend przestaje działać. **Contract testing automatyzuje sprawdzanie czy API dotrzymuje umowy.**

Bez contract testing:
- Backend zmienia pole → frontend łamie się na produkcji
- Nikt nie wie która wersja API z którą wersją frontendu działa
- Debugowanie: "u mnie działa" vs "u mnie nie działa" przez tydzień

## OpenAPI / Swagger - standard opisu API

OpenAPI to format YAML/JSON opisujący wszystkie endpointy, parametry, odpowiedzi. Jeden plik = dokumentacja + generacja kodu + walidacja.

\`\`\`yaml
# openapi.yml
openapi: 3.0.3
info:
  title: Users API
  version: 1.0.0
paths:
  /users/{id}:
    get:
      parameters:
        - name: id
          in: path
          required: true
          schema: { type: integer }
      responses:
        "200":
          description: OK
          content:
            application/json:
              schema:
                type: object
                required: [id, name, email]
                properties:
                  id: { type: integer }
                  name: { type: string }
                  email: { type: string, format: email }
\`\`\`

## JSON Schema + Ajv - walidacja struktury

\`\`\`typescript
import Ajv from "ajv";
const ajv = new Ajv({ allErrors: true });

const userSchema = {
  type: "object",
  required: ["id", "name", "email"],
  properties: {
    id: { type: "number" },
    name: { type: "string", minLength: 1 },
    email: { type: "string", format: "email" },
  },
  additionalProperties: false, // Blokuj nieznane pola!
};

test("walidacja schematu odpowiedzi API", async ({ request }) => {
  const resp = await request.get("/api/users/1");
  expect(resp.status()).toBe(200);
  const body = await resp.json();
  const valid = ajv.validate(userSchema, body);
  if (!valid) {
    console.error("Schema violations:", ajv.errorsText());
  }
  expect(valid).toBe(true);
});
\`\`\`

**Dlaczego additionalProperties: false?** Bez tego backend może dodać nowe pole, które frontend ignoruje, ale zużywa transfer. Z tym - każde nowe pole to fail testu.

## Pact - contract testing consumer-driven

**Dlaczego Pact?** JSON Schema testuje tylko strukturę. Pact testuje też: czy wartości są sensowne, czy nagłówki się zgadzają, czy provider rzeczywiście zwraca to czego consumer oczekuje. To test integracyjny między usługami.

Pact działa w trybie **consumer-driven**:
1. Consumer definiuje oczekiwania (co i jak chce dostać)
2. Pact generuje plik kontraktu (JSON)
3. Provider weryfikuje czy spełnia kontrakt
4. Pact Broker przechowuje historię kontraktów

### Krok 1: Consumer test (frontend / inna usługa)
\`\`\`typescript
// consumer.pact.spec.ts
import { PactV3, MatchersV3 } from "@pact-foundation/pact";
import { UserService } from "./userService";

const provider = new PactV3({
  consumer: "FrontendApp",
  provider: "UserService",
  dir: "./pacts",
});

test("GET /users/:id - consumer expects", async () => {
  // Definiujemy czego consumer oczekuje
  provider
    .given("user with id 1 exists")
    .uponReceiving("a request for user 1")
    .withRequest({ method: "GET", path: "/users/1" })
    .willRespondWith({
      status: 200,
      headers: { "Content-Type": "application/json" },
      body: MatchersV3.like({
        id: MatchersV3.integer(1),
        name: MatchersV3.string("Jan Kowalski"),
        email: MatchersV3.email("jan@example.com"),
      }),
    });

  // Wykonujemy prawdziwe wywołanie przez UserService
  return provider.executeTest(async (mockServer) => {
    const service = new UserService(mockServer.url);
    const user = await service.getUser(1);
    expect(user.name).toBe("Jan Kowalski");
  });
});
\`\`\`

### Krok 2: Provider verification
\`\`\`typescript
// provider.pact.spec.ts
import { Verifier } from "@pact-foundation/pact";

test("provider verifies pact", async () => {
  const output = await new Verifier({
    provider: "UserService",
    providerBaseUrl: "http://localhost:3000",
    pactUrls: ["./pacts/FrontendApp-UserService.json"],
  }).verify();
  expect(output).toBe(""); // Puste = wszystkie testy pass
});
\`\`\`

### Pact Broker - centralne repozytorium
Pact Broker przechowuje wszystkie wersje kontraktów i pokazuje która wersja consumera działa z którą wersją providera.

\`\`\`typescript
// CI pipeline - publikacja do Brokera
await publisher.publishPacts({
  pactFilesOrDirs: ["./pacts/"],
  pactBroker: "https://pact-broker.firma.pl",
  consumerVersion: process.env.GIT_SHA!,
});
\`\`\`

## Breaking Changes - jak wykryć?

| Zmiana | Breaking? | Dlaczego? |
|--------|-----------|----------|
| Usunięcie pola | ❌ Breaking | Frontend oczekuje pola - crash |
| Zmiana typu (string→number) | ❌ Breaking | parseInt("jan") = NaN |
| Zmiana required→optional | ❌ Breaking | Frontend nie sprawdza null |
| Zmiana optional→required | ❌ Breaking | Frontend nie wysyła pola |
| Dodanie nowego pola (optional) | ✅ Bezpieczne | Frontend ignoruje |
| Dodanie nowego endpointu | ✅ Bezpieczne | Nikt nie używa |
| Zmiana nazwy pola | ❌ Breaking | To usunięcie + dodanie |
| Zmiana status code (200→201) | ❌ Breaking | Frontend sprawdza 200 |

### Automatyczne wykrywanie breaking changes
\`\`\`typescript
import { diff } from "openapi-diff";

test("detect breaking changes in OpenAPI", async () => {
  const changes = await diff(
    "openapi-v1.yml",
    "openapi-v2.yml"
  );
  const breaking = changes.filter(c => c.type === "breaking");
  expect(breaking).toHaveLength(0);
});
\`\`\`

## API Versioning Strategies

| Strategia | Przykład | Zalety | Wady |
|-----------|----------|--------|------|
| URI | /api/v1/users | Proste, widoczne | Duplikacja kodu |
| Header | Accept: version=1 | Czyste URI | Mniej widoczne |
| Query | /api/users?version=1 | Proste | Łamie REST |
| Content-Type | application/vnd.api.v1+json | Bardzo REST-owe | Skomplikowane |

## Podsumowanie

Contract testing to inwestycja która zwraca się przy pierwszym breaking change. OpenAPI + JSON Schema + Pact = pełne spektrum: specyfikacja, walidacja struktury, walidacja zachowania. Pact Broker daje widoczność która wersja z którą działa. Nie czekaj aż frontend przestanie działać - testuj kontrakt automatycznie.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **API Contracts i Schema Validation** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **testowania API**, a więc koncentruje się na kontraktach, poprawności odpowiedzi, scenariuszach negatywnych i organizacji testów usług.

Zakres lekcji można streścić następująco: OpenAPI, JSON Schema, Ajv, Pact consumer/provider testing, Pact Broker, breaking changes detection, API versioning, contract-first development.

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

test('kontrakt odpowiedzi pozostaje zgodny z oczekiwaniami konsumenta', async ({ request }) => {
  const response = await request.get('/api/orders/123');
  expect(response.status(), 'API powinno zwracać poprawny status dla istniejącego zasobu').toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('id');
  expect(body).toHaveProperty('status');
  expect(['new', 'paid', 'cancelled']).toContain(body.status);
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
      `// JSON Schema + Ajv validation
import Ajv from "ajv";
const ajv = new Ajv({ allErrors: true });
const schema = { type: "object", required: ["id","name"], properties: { id: {type:"number"}, name: {type:"string"} }, additionalProperties: false };
test("validate", async ({ request }) => {
  const u = await (await request.get("/api/users/1")).json();
  expect(ajv.validate(schema, u)).toBe(true);
});`,
      `// Pact Consumer test
const provider = new PactV3({ consumer: "Frontend", provider: "UserService", dir: "./pacts" });
provider
  .given("user 1 exists")
  .uponReceiving("request for user 1")
  .withRequest({ method: "GET", path: "/users/1" })
  .willRespondWith({ status: 200, body: MatchersV3.like({ id: 1, name: "Jan" }) });
return provider.executeTest(async (ms) => {
  const user = await new UserService(ms.url).getUser(1);
  expect(user.name).toBe("Jan");
});`,
      `// Pact Provider verification
const verifier = new Verifier({
  provider: "UserService",
  providerBaseUrl: "http://localhost:3000",
  pactUrls: ["./pacts/Frontend-UserService.json"],
});
await verifier.verify();`,
      `// Breaking change detection
import { diff } from "openapi-diff";
const changes = await diff("v1.yml", "v2.yml");
expect(changes.filter(c => c.type === "breaking")).toHaveLength(0);`
    ],
    exercises: [
      { id: "ex-8-3-1", title: "OpenAPI spec", description: "Stworz specyfikacje OpenAPI 3.0 dla swojego API. Minimum 3 endpointy z parametrami i odpowiedziami." },
      { id: "ex-8-3-2", title: "JSON Schema", description: "Dodaj walidacje schematu odpowiedzi dla 3 endpointow. Uzyj additionalProperties: false." },
      { id: "ex-8-3-3", title: "Pact Consumer", description: "Zainstaluj @pact-foundation/pact. Napisz consumer test dla 1 endpointu." },
      { id: "ex-8-3-4", title: "Pact Provider", description: "Uruchom provider verification przeciwko prawdziwemu API. Czy przechodzi?" },
      { id: "ex-8-3-5", title: "Breaking changes", description: "Zrob 2 wersje OpenAPI. Uruchom openapi-diff. Ktore zmiany sa breaking?" },
      { id: "ex-8-3-6", title: "Pact Broker", description: "Uruchom lokalnie Pact Broker (Docker). Opublikuj kontrakt. Sprawdz web UI." }
    ],
    quiz: [
      { id: "q8-3-1", question: "Contract testing sprawdza:", options: ["Wydajnosc", "Czy API spelnia umowe miedzy consumer/provider", "UI", "Bezpieczenstwo"], correctAnswer: 1 },
      { id: "q8-3-2", question: "OpenAPI to:", options: ["Baza danych", "Standard opisu REST API (dawniej Swagger)", "Framework", "Plugin"], correctAnswer: 1 },
      { id: "q8-3-3", question: "Pact dziala w trybie:", options: ["Provider-driven", "Consumer-driven", "Bidirectional", "Random"], correctAnswer: 1 },
      { id: "q8-3-4", question: "additionalProperties: false robi:", options: ["Nic", "Blokuje nieznane pola w JSON", "Przyspiesza", "Ignoruje"], correctAnswer: 1 },
      { id: "q8-3-5", question: "Breaking change to NIE:", options: ["Usuniecie pola", "Dodanie opcjonalnego pola", "Zmiana typu", "Zmiana nazwy"], correctAnswer: 1 },
      { id: "q8-3-6", question: "Pact Broker sluzy do:", options: ["Nic", "Centralne repozytorium kontraktow", "Testowania", "Deploy"], correctAnswer: 1 },
      { id: "q8-3-7", question: "Kto definiuje oczekiwania w Pact?", options: ["Provider", "Consumer", "Broker", "Nikt"], correctAnswer: 1 },
      { id: "q8-3-8", question: "openapi-diff sluzy do:", options: ["Nic", "Wykrywania breaking changes miedzy wersjami API", "Testowania", "Generowania kodu"], correctAnswer: 1 }
    ],
    references: [
      { title: "OpenAPI Specification", url: "https://swagger.io/specification/" },
      { title: "JSON Schema", url: "https://json-schema.org/" },
      { title: "Pact Documentation", url: "https://docs.pact.io/" },
      { title: "Pact Broker", url: "https://github.com/pact-foundation/pact_broker" },
      { title: "Ajv Validator", url: "https://ajv.js.org/" }
    ],
    tipsAndTricks: [
      "Contract-first: najpierw OpenAPI spec, potem implementacja - mniej niespodzianek.",
      "Ajv.compile() zamiast ajv.validate() dla wydajności przy wielu walidacjach.",
      "Pact Broker w Docker: docker run -p 9292:9292 pactfoundation/pact-broker.",
      "additionalProperties: false zawsze - backend nie moze dodawac pol bez umowy.",
      "Regularnie porownuj schematy openapi-diff - lap breaking changes przed deployem.",
      "Pact to nie zastepstwo dla E2E - to test integracyjny miedzy uslugami."
    ],
    commonMistakes: [
      { mistake: "Brak walidacji odpowiedzi API", solution: "Backend zmienia strukture - frontend crash na produkcji. Zawsze waliduj JSON Schema." },
      { mistake: "Nieaktualny kontrakt OpenAPI", solution: "Specyfikacja z przed 6 miesiecy. Nikt jej nie ufa. Aktualizuj po kazdej zmianie API." },
      { mistake: "Brak additionalProperties", solution: "Backend dodaje nowe pole - test przechodzi. Z additionalProperties: false - fail. Lepiej fail w CI niz na produkcji." },
      { mistake: "Pact tylko jako alternatywa dla E2E", solution: "Pact testuje kontrakt miedzy uslugami. Nie testuje UI, nie testuje pelnego flowu. To uzupelnienie, nie zastepstwo." }
    ],
  },
};
