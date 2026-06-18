import type { Lesson } from "../../../renderer/types";
export const lesson8_5: Lesson = {
  id: "8.5", moduleId: 8, title: "API Test Organization i Patterns", duration: "90 min",
  description: "API client, Resource classes, fixtures, cleanup tracker, retry, folder structure", order: 5, difficulty: "intermediate",
  tags: ["organization","api-client","patterns","fixtures","cleanup","retry"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Zorganizować testy API w profesjonalnej strukturze folderów
- Stworzyć klasę ApiClient enkapsulującą konfigurację requestów
- Implementować Resource Classes (UsersResource, ProductsResource)
- Zastosować CleanupTracker do automatycznego sprzątania danych`,
    theory: `# 8.5: Organizacja testów API i wzorce

## Struktura folderów dla testów API

\`\`\`
tests/api/
├── users/
│   ├── users.crud.spec.ts      # CRUD: create, read, update, delete
│   └── users.search.spec.ts    # Wyszukiwanie i filtrowanie
├── products/
│   └── products.spec.ts
├── auth/
│   └── auth.spec.ts            # Logowanie, rejestracja, tokeny
├── helpers/
│   ├── api-client.ts           # Wspólny klient API
│   ├── request-builder.ts      # Budowanie requestów
│   └── validators.ts           # Walidatory odpowiedzi
├── fixtures/
│   └── api.fixture.ts          # Fixtures dla testów API
└── schemas/
    └── user.schema.json        # JSON Schema
\`\`\`

## ApiClient - wspólna klasa bazowa

Zamiast powtarzać konfigurację requestów w każdym teście, stwórz **ApiClient** który enkapsuluje:
- Base URL
- Nagłówki (Authorization, Content-Type)
- Metody HTTP (get, post, put, delete)

\`\`\`typescript
class ApiClient {
  private baseUrl: string;
  private token?: string;

  constructor(private request: APIRequestContext, baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  setToken(token: string) { this.token = token; }

  private headers(): Record<string, string> {
    const h: Record<string, string> = { "Content-Type": "application/json" };
    if (this.token) h["Authorization"] = "Bearer " + this.token;
    return h;
  }

  async get(path: string) {
    return this.request.get(this.baseUrl + path, { headers: this.headers() });
  }

  async post(path: string, data: any) {
    return this.request.post(this.baseUrl + path, { data, headers: this.headers() });
  }

  async delete(path: string) {
    return this.request.delete(this.baseUrl + path, { headers: this.headers() });
  }
}
\`\`\`

## Resource Class - klasa per zasób

\`\`\`typescript
class UsersResource {
  constructor(private api: ApiClient) {}
  async getAll() { return (await this.api.get("/users")).json(); }
  async getById(id: number) { return (await this.api.get("/users/" + id)).json(); }
  async create(data: any) { return (await this.api.post("/users", data)).json(); }
  async delete(id: number) { return this.api.delete("/users/" + id); }
}
\`\`\`

## Cleanup Tracker - automatyczne sprzątanie

\`\`\`typescript
class CleanupTracker {
  private ids: { resource: string; id: string }[] = [];
  track(resource: string, id: string) { this.ids.push({ resource, id }); }
  async cleanup(api: ApiClient) {
    for (const { resource, id } of [...this.ids].reverse()) {
      await api.delete("/" + resource + "/" + id).catch(() => {});
    }
    this.ids.length = 0;
  }
}
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **API Test Organization i Patterns** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** API client, Resource classes, fixtures, cleanup tracker, retry, folder structure. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`class ApiClient { constructor(private r: APIRequestContext, private b: string) {} async get(p: string) { return this.r.get(this.b + p); } async post(p: string, d: any) { return this.r.post(this.b + p, { data: d }); } }`,`const ids: string[] = [];
test.afterEach(async ({ request }) => { for (const id of ids) await request.delete("/api/resource/" + id); ids.length = 0; });`,
      "// Praktyczny szablon: API Test Organization i Patterns\nimport { test, expect } from '@playwright/test';\n\ntest.describe('API Test Organization i Patterns', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'API Test Organization i Patterns', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: API Test Organization i Patterns\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{id:"ex-8-5-1",title:"Struktura",description:"Zorganizuj tests/api/."},{id:"ex-8-5-2",title:"ApiClient",description:"Stwórz klasę bazową."},{id:"ex-8-5-3",title:"Resource class",description:"UsersResource."},{id:"ex-8-5-4",title:"Fixture",description:"Api fixture z auth."},{id:"ex-8-5-5",title:"Cleanup tracker",description:"Track + clean."},
      { id: "ex-8-5-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ], quiz: [{id:"q8-5-1",question:"ApiClient - po co?",options:["Niepotrzebny","Enkapsuluje base URL + auth - DRY","Estetyka","Plugin"],correctAnswer:1},{id:"q8-5-2",question:"Resource class?",options:["Nic","Klasa per zasób z metodami CRUD","Nowy wzorzec","Plugin"],correctAnswer:1},{id:"q8-5-3",question:"Cleanup tracker?",options:["Nic","Zbiera ID i usuwa w afterEach","Plugin","Wzorzec"],correctAnswer:1},
      { id: "q8-5-extra-4", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q8-5-extra-5", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: API Test Organization i Patterns?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
      { id: "q8-5-extra-6", question: "Kiedy warto wydzielić helper lub fixture?", options: ["Po każdym pojedynczym kliknięciu", "Gdy powtarza się intencja domenowa lub kosztowna konfiguracja", "Tylko po zakończeniu projektu", "Nigdy, bo testy powinny być długie"], correctAnswer: 1, explanation: "Abstrakcja ma ukrywać powtarzalną intencję, nie zaciemniać prosty scenariusz." },
    ],
    references: [{title:"Playwright API Testing",url:"https://playwright.dev/docs/api-testing"}], tipsAndTricks: ["ApiClient to inwestycja - każdy test korzysta.","Cleanup tracker zapobiega zostawaniu danych.","Resource classes ukrywają szczegóły endpointów.",
      "Dla tematu 'API Test Organization i Patterns' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{mistake:"Brak organizacji",solution:"Wszystkie testy w jednym pliku."},{mistake:"Brak cleanup",solution:"Dane zostają w systemie."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
