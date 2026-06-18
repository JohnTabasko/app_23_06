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
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **GraphQL Testing** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** GraphQL queries, mutations, variables, fragments, errors, pagination, introspection. Przed napisaniem kodu odpowiedz na trzy pytania:

1. Co ma udowodnić ten test lub konfiguracja?
2. Jaki sygnał diagnostyczny otrzymam, gdy coś się zepsuje?
3. Który fragment powinien być współdzielony jako helper, fixture albo konwencja zespołowa?

### Proponowany workflow

1. **Arrange** – przygotuj dane, konfigurację i stan aplikacji. Nie ukrywaj istotnych założeń w losowych helperach.
2. **Act** – wykonaj jedną główną akcję lub jeden spójny przepływ użytkownika/API.
3. **Assert** – sprawdź efekt na poziomie widocznym dla użytkownika albo kontraktu systemu.
4. **Diagnose** – dodaj trace, screenshot, attachment, log lub nazwany \`test.step\`, aby awaria była zrozumiała bez lokalnego odtwarzania.
5. **Refactor** – po drugim podobnym scenariuszu wydziel helper; po trzecim rozważ fixture lub obiekt domenowy.

### Kryteria dobrej implementacji

- test ma nazwę opisującą zachowanie biznesowe, nie tylko kliknięcia,
- selektory są stabilne i preferują role/test id zamiast CSS zależnego od layoutu,
- asercje weryfikują rezultat, a nie szczegóły implementacyjne,
- dane testowe są izolowane i możliwe do posprzątania,
- błąd w CI daje wystarczająco informacji, żeby rozpocząć diagnozę bez zgadywania,
- konfiguracja jest jawna i możliwa do uruchomienia lokalnie oraz w pipeline.

### Checklist przed code review

- [ ] Czy test można uruchomić samodzielnie?
- [ ] Czy awaria wskazuje przyczynę, a nie tylko timeout?
- [ ] Czy usunięto \`test.only\`, sztuczne timeouty i debugowe logi?
- [ ] Czy przykład obejmuje scenariusz pozytywny oraz przynajmniej jeden negatywny?
- [ ] Czy nazwy helperów mówią językiem domeny, a nie językiem implementacji UI?
`,
    codeExamples: [`const resp = await request.post("/graphql", { data: { query: "query { user(id: 1) { id name email } }" } });
const { data, errors } = await resp.json();
expect(errors).toBeUndefined();
expect(data.user).toHaveProperty("id");`,
      "// Praktyczny szablon: GraphQL Testing\nimport { test, expect } from '@playwright/test';\n\ntest.describe('GraphQL Testing', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'GraphQL Testing', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: GraphQL Testing\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{id:"ex-8-2-1",title:"Query",description:"Napisz query z argumentami."},{id:"ex-8-2-2",title:"Mutation",description:"Utwórz zasób."},{id:"ex-8-2-3",title:"Variables",description:"Użyj zmiennych."},{id:"ex-8-2-4",title:"Fragments",description:"Zdefiniuj fragment."},{id:"ex-8-2-5",title:"Pagination",description:"Cursor-based."},{id:"ex-8-2-6",title:"Errors",description:"Sprawdź errors array."}], quiz: [{id:"q8-2-1",question:"GraphQL vs REST?",options:["To samo","GraphQL: 1 endpoint, klient wybiera pola","REST lepszy","GraphQL nie istnieje"],correctAnswer:1},{id:"q8-2-2",question:"Query vs Mutation?",options:["To samo","Query: read. Mutation: write","Mutation: read","Query: write"],correctAnswer:1},{id:"q8-2-3",question:"GraphQL errors?",options:["404","200 + errors array","500","400"],correctAnswer:1},
      { id: "q8-2-extra-4", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q8-2-extra-5", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: GraphQL Testing?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
      { id: "q8-2-extra-6", question: "Kiedy warto wydzielić helper lub fixture?", options: ["Po każdym pojedynczym kliknięciu", "Gdy powtarza się intencja domenowa lub kosztowna konfiguracja", "Tylko po zakończeniu projektu", "Nigdy, bo testy powinny być długie"], correctAnswer: 1, explanation: "Abstrakcja ma ukrywać powtarzalną intencję, nie zaciemniać prosty scenariusz." },
    ],
    references: [{title:"GraphQL Docs",url:"https://graphql.org/"},{title:"Playwright API",url:"https://playwright.dev/docs/api-testing"}], tipsAndTricks: ["GraphQL errors NIE ustawiają HTTP 4xx - zawsze sprawdzaj errors array.","Zawsze używaj variables, nigdy nie wstawiaj wartości w string.","Fragments redukują duplikację przy wielu query.",
      "Dla tematu 'GraphQL Testing' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{mistake:"Brak sprawdzania errors",solution:"GraphQL zwraca 200 nawet przy błędzie - sprawdzaj errors array."},{mistake:"Wartości w string",solution:"Używaj variables dla dynamicznych wartości."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
