import type { Lesson } from "../../../renderer/types";
export const lesson8_1: Lesson = {
  id: "8.1", moduleId: 8, title: "REST API Testing Complete", duration: "120 min",
  description: "HTTP methods, CRUD, status codes, auth, pagination, JSON Schema, rate limiting, error handling", order: 1, difficulty: "intermediate",
  tags: ["REST","API","CRUD","status-codes","pagination","JSON-Schema","rate-limiting"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Używać wszystkich metod HTTP (GET, POST, PUT, PATCH, DELETE) z poprawną semantyką
- Implementować pełny przepływ CRUD z walidacją statusów
- Testować paginację API (pobieranie wszystkich stron)
- Walidować odpowiedzi JSON Schema (struktura i typy danych)
- Obsługiwać błędy API (4xx, 5xx) i rate limiting (429)`,
    theory: `# 8.1: REST API Testing Complete

## Semantyka HTTP - dlaczego metody mają znaczenie?

REST API opiera się na metodach HTTP, z których każda ma **określoną semantykę**. Używanie właściwej metody to nie tylko konwencja - to klucz do zrozumienia intencji requestu:
- **GET** - tylko pobiera dane, nie modyfikuje stanu (bezpieczna, idempotentna)
- **POST** - tworzy nowy zasób (nieidempotentna - każde wywołanie tworzy nowy)
- **PUT** - zastępuje cały zasób (idempotentna - wielokrotne wywołanie daje ten sam efekt)
- **PATCH** - aktualizuje część zasobu (nieidempotentna)
- **DELETE** - usuwa zasób (idempotentna)

## request fixture - wbudowane API Playwrighta

Playwright ma wbudowaną fixture \`request\`, która **nie potrzebuje zewnętrznych bibliotek** (axios, fetch). Działa w tym samym kontekście co testy UI, co pozwala łączyć testy API i UI.

\`\`\`typescript
import { test, expect } from "@playwright/test";

test("pobranie użytkowników", async ({ request }) => {
  // request fixture jest automatycznie dostępna
  const resp = await request.get("https://api.example.com/users");
  // Sprawdź status - response.ok() zwraca true dla 200-299
  expect(resp.ok()).toBeTruthy();
  // Sparsuj JSON
  const users = await resp.json();
  expect(users.length).toBeGreaterThan(0);
});
\`\`\`

## Pełny CRUD - Create, Read, Update, Delete

\`\`\`typescript
test("pełny przepływ CRUD", async ({ request }) => {
  // CREATE - POST tworzy zasób, oczekujemy 201 Created
  const createResp = await request.post("/api/users", {
    data: { name: "Jan Kowalski", email: "jan@test.pl" },
  });
  expect(createResp.status()).toBe(201);
  const user = await createResp.json();
  const userId = user.id;

  // READ - GET pobiera zasób, 200 OK
  const readResp = await request.get("/api/users/" + userId);
  expect(readResp.status()).toBe(200);

  // UPDATE - PUT zastępuje cały zasób
  const updateResp = await request.put("/api/users/" + userId, {
    data: { name: "Jan K.", email: "jan@test.pl" },
  });
  expect(updateResp.status()).toBe(200);

  // DELETE - usuwa zasób, 204 No Content
  const deleteResp = await request.delete("/api/users/" + userId);
  expect(deleteResp.status()).toBe(204);

  // VERIFY - sprawdź czy zasób faktycznie usunięty
  const verifyResp = await request.get("/api/users/" + userId);
  expect(verifyResp.status()).toBe(404);
});
\`\`\`

## Status codes - ściąga

| Kod | Znaczenie | Kiedy występuje |
|-----|-----------|----------------|
| 200 | OK | Poprawne GET/PUT/PATCH |
| 201 | Created | Poprawne POST |
| 204 | No Content | Poprawne DELETE (brak body) |
| 400 | Bad Request | Nieprawidłowe dane wejściowe |
| 401 | Unauthorized | Brak autoryzacji |
| 403 | Forbidden | Brak uprawnień mimo autoryzacji |
| 404 | Not Found | Zasób nie istnieje |
| 422 | Unprocessable | Walidacja biznesowa nie przeszła |
| 429 | Too Many Requests | Rate limiting |
| 500 | Internal Server Error | Błąd serwera |

## Paginacja - pobieranie wszystkich stron

\`\`\`typescript
async function getAllPages(request, url) {
  const items = [];
  let page = 1, hasMore = true;
  while (hasMore) {
    const resp = await request.get(url + "?page=" + page + "&limit=50");
    const data = await resp.json();
    items.push(...data.items);
    hasMore = data.items.length === 50; // zakładamy że 50 = pełna strona
    page++;
  }
  return items;
}
\`\`\`

## JSON Schema validation z Ajv

\`\`\`typescript
import Ajv from "ajv";
const ajv = new Ajv();
const userSchema = {
  type: "object",
  required: ["id", "name", "email"],
  properties: {
    id: { type: "number" },
    name: { type: "string", minLength: 1 },
    email: { type: "string", format: "email" },
  },
};
test("walidacja schematu JSON", async ({ request }) => {
  const resp = await request.get("/api/users/1");
  const user = await resp.json();
  expect(ajv.validate(userSchema, user)).toBeTruthy();
});
\`\`\``,
    codeExamples: [`const resp = await request.get("/api/users/1");
expect(resp.status()).toBe(200);
expect(resp.ok()).toBeTruthy();
const user = await resp.json();
expect(user).toMatchObject({ id: 1 });`,`// CRUD: Create → Read → Update → Delete → Verify
const create = await request.post("/api/users", { data: { name: "Test" } });
expect(create.status()).toBe(201);
const id = (await create.json()).id;
await request.delete("/api/users/" + id);
const verify = await request.get("/api/users/" + id);
expect(verify.status()).toBe(404); // potwierdzenie usunięcia`], exercises: [{id:"ex-8-1-1",title:"GET endpoint",description:"Testuj pobieranie danych."},{id:"ex-8-1-2",title:"POST create",description:"Tworzenie zasobu."},{id:"ex-8-1-3",title:"CRUD flow",description:"Pełny przepływ."},{id:"ex-8-1-4",title:"Auth",description:"Bearer token."},{id:"ex-8-1-5",title:"Pagination",description:"Pobierz wszystkie strony."},{id:"ex-8-1-6",title:"JSON Schema",description:"Waliduj strukturę."},{id:"ex-8-1-7",title:"Rate limiting",description:"Testuj 429."}], quiz: [{id:"q8-1-1",question:"PUT vs PATCH?",options:["To samo","PUT zastępuje całość, PATCH aktualizuje część","Nie istnieje","PUT wolniejsze"],correctAnswer:1},{id:"q8-1-2",question:"Status 201?",options:["OK","Created - zasób utworzony","No Content","Bad Request"],correctAnswer:1},{id:"q8-1-3",question:"Idempotentność?",options:["Nic","Wielokrotne wywołanie daje ten sam efekt","Nowy termin","Brak"],correctAnswer:1},{id:"q8-1-4",question:"Bearer token?",options:["Nic","Token w nagłówku Authorization: Bearer xxx","Nowy typ","Cookie"],correctAnswer:1},{id:"q8-1-5",question:"401 vs 403?",options:["To samo","401: brak auth, 403: brak uprawnień","403: brak auth","401: timeout"],correctAnswer:1}],
    references: [{title:"Playwright API Testing",url:"https://playwright.dev/docs/api-testing"},{title:"JSON Schema",url:"https://json-schema.org/"}], tipsAndTricks: ["response.ok() to szybki skrót dla 200-299.","Zawsze sprawdzaj czy DELETE faktycznie usunął zasób (GET → 404).","JSON Schema walidacja w CI zapobiega regresji API."], commonMistakes: [{mistake:"Brak weryfikacji DELETE",solution:"Po DELETE zawsze sprawdź GET czy zasób zniknął."},{mistake:"Niewłaściwe metody HTTP",solution:"POST do tworzenia, PUT do zastępowania, PATCH do aktualizacji częściowej."}],
  },
};
