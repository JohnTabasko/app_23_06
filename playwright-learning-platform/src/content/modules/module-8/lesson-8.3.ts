import type { Lesson } from "../../../renderer/types";
export const lesson8_3: Lesson = {
  id: "8.3", moduleId: 8, title: "API Contracts i Schema Validation", duration: "90 min",
  description: "OpenAPI, JSON Schema, Ajv, Pact consumer/provider testing, Pact Broker, breaking changes detection, API versioning, contract-first development",
  order: 3, difficulty: "intermediate",
  tags: ["OpenAPI","JSON-Schema","Ajv","contract","Pact","versioning","breaking-changes","Pact-Broker","consumer-driven"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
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

Contract testing to inwestycja która zwraca się przy pierwszym breaking change. OpenAPI + JSON Schema + Pact = pełne spektrum: specyfikacja, walidacja struktury, walidacja zachowania. Pact Broker daje widoczność która wersja z którą działa. Nie czekaj aż frontend przestanie działać - testuj kontrakt automatycznie.`,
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
      "Ajv.compile() zamiast ajv.validate() dla wydajnosci przy wielu walidacjach.",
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
