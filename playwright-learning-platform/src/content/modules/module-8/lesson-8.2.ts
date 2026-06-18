import type { Lesson } from "../../../renderer/types";
export const lesson8_2: Lesson = {
  id: "8.2", moduleId: 8, title: "GraphQL Testing", duration: "120 min",
  description: "GraphQL queries, mutations, variables, fragments, errors, pagination, introspection", order: 2, difficulty: "intermediate",
  tags: ["GraphQL","query","mutation","variables","fragments","errors","pagination"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Pisać GraphQL queries i mutations z variables
- Rozumieć różnice między GraphQL a REST (status codes, errors, over-fetching)
- Używać fragments do współdzielenia zestawów pól
- Testować paginację cursor-based (Relay-style)
- Obsługiwać GraphQL errors (inne niż HTTP errors!)`,
    theory: `# 8.2: GraphQL Testing

## GraphQL vs REST - kluczowe różnice

| GraphQL | REST |
|---------|------|
| Jeden endpoint /graphql | Wiele endpointów (/users, /products...) |
| Klient wybiera które pola pobrać | Serwer decyduje co zwrócić |
| Brak over-fetchingu (nie pobierasz niepotrzebnych pól) | Możliwy over-fetching |
| Schema jako kontrakt (strongly typed) | OpenAPI/Swagger jako dokumentacja |

**Dlaczego GraphQL?** W REST często pobierasz cały obiekt User (z adresem, zamówieniami, preferencjami) gdy potrzebujesz tylko name i email. GraphQL pozwala zażądać dokładnie tych pól których potrzebujesz - oszczędność transferu i szybsze odpowiedzi.

## Query - pobieranie danych

\`\`\`typescript
test("GraphQL query", async ({ request }) => {
  const resp = await request.post("/graphql", {
    data: {
      query: "query { user(id: 1) { id name email } }",
    },
  });
  expect(resp.status()).toBe(200);
  const { data, errors } = await resp.json();
  // UWAGA: GraphQL NIE używa HTTP status codes dla błędów!
  // Błędy są w errors array, a status to nadal 200
  expect(errors).toBeUndefined();
  expect(data.user).toMatchObject({ id: 1 });
});
\`\`\`

## Mutation - modyfikacja danych

\`\`\`typescript
test("GraphQL mutation", async ({ request }) => {
  const resp = await request.post("/graphql", {
    data: {
      query: \`mutation CreateUser($name: String!, $email: String!) {
        createUser(name: $name, email: $email) { id name }
      }\`,
      variables: { name: "Jan", email: "jan@test.pl" },
    },
  });
  const { data, errors } = await resp.json();
  expect(errors).toBeUndefined();
  expect(data.createUser).toHaveProperty("id");
});
\`\`\`

## Variables - dlaczego są ważne?

Nigdy nie wstawiaj wartości bezpośrednio w string zapytania ("query { user(id: " + id + ") }") - to podatne na błędy i niebezpieczne. Zawsze używaj **variables**:

\`\`\`typescript
const query = \`query GetUser($id: ID!) { user(id: $id) { id name } }\`;
const variables = { id: 1 };
const resp = await request.post("/graphql", { data: { query, variables } });
\`\`\`

## GraphQL errors - inna obsługa niż REST

GraphQL **zawsze zwraca HTTP 200**, nawet gdy wystąpi błąd! Błędy są w polu \`errors\`:

\`\`\`typescript
const { data, errors } = await resp.json();
if (errors) {
  errors.forEach(e => {
    console.log("Message:", e.message);  // treść błędu
    console.log("Path:", e.path);        // które pole zawiodło
    console.log("Locations:", e.locations); // linia w zapytaniu
  });
}
\`\`\``,
    codeExamples: [`const resp = await request.post("/graphql", { data: { query: "query { user(id: 1) { id name email } }" } });
const { data, errors } = await resp.json();
expect(errors).toBeUndefined();
expect(data.user).toHaveProperty("id");`], exercises: [{id:"ex-8-2-1",title:"Query",description:"Napisz query z argumentami."},{id:"ex-8-2-2",title:"Mutation",description:"Utwórz zasób."},{id:"ex-8-2-3",title:"Variables",description:"Użyj zmiennych."},{id:"ex-8-2-4",title:"Fragments",description:"Zdefiniuj fragment."},{id:"ex-8-2-5",title:"Pagination",description:"Cursor-based."},{id:"ex-8-2-6",title:"Errors",description:"Sprawdź errors array."}], quiz: [{id:"q8-2-1",question:"GraphQL vs REST?",options:["To samo","GraphQL: 1 endpoint, klient wybiera pola","REST lepszy","GraphQL nie istnieje"],correctAnswer:1},{id:"q8-2-2",question:"Query vs Mutation?",options:["To samo","Query: read. Mutation: write","Mutation: read","Query: write"],correctAnswer:1},{id:"q8-2-3",question:"GraphQL errors?",options:["404","200 + errors array","500","400"],correctAnswer:1}],
    references: [{title:"GraphQL Docs",url:"https://graphql.org/"},{title:"Playwright API",url:"https://playwright.dev/docs/api-testing"}], tipsAndTricks: ["GraphQL errors NIE ustawiają HTTP 4xx - zawsze sprawdzaj errors array.","Zawsze używaj variables, nigdy nie wstawiaj wartości w string.","Fragments redukują duplikację przy wielu query."], commonMistakes: [{mistake:"Brak sprawdzania errors",solution:"GraphQL zwraca 200 nawet przy błędzie - sprawdzaj errors array."},{mistake:"Wartości w string",solution:"Używaj variables dla dynamicznych wartości."}],
  },
};
