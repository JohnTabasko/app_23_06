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
\`\`\``,
    codeExamples: [`class ApiClient { constructor(private r: APIRequestContext, private b: string) {} async get(p: string) { return this.r.get(this.b + p); } async post(p: string, d: any) { return this.r.post(this.b + p, { data: d }); } }`,`const ids: string[] = [];
test.afterEach(async ({ request }) => { for (const id of ids) await request.delete("/api/resource/" + id); ids.length = 0; });`], exercises: [{id:"ex-8-5-1",title:"Struktura",description:"Zorganizuj tests/api/."},{id:"ex-8-5-2",title:"ApiClient",description:"Stwórz klasę bazową."},{id:"ex-8-5-3",title:"Resource class",description:"UsersResource."},{id:"ex-8-5-4",title:"Fixture",description:"Api fixture z auth."},{id:"ex-8-5-5",title:"Cleanup tracker",description:"Track + clean."}], quiz: [{id:"q8-5-1",question:"ApiClient - po co?",options:["Niepotrzebny","Enkapsuluje base URL + auth - DRY","Estetyka","Plugin"],correctAnswer:1},{id:"q8-5-2",question:"Resource class?",options:["Nic","Klasa per zasób z metodami CRUD","Nowy wzorzec","Plugin"],correctAnswer:1},{id:"q8-5-3",question:"Cleanup tracker?",options:["Nic","Zbiera ID i usuwa w afterEach","Plugin","Wzorzec"],correctAnswer:1}],
    references: [{title:"Playwright API Testing",url:"https://playwright.dev/docs/api-testing"}], tipsAndTricks: ["ApiClient to inwestycja - każdy test korzysta.","Cleanup tracker zapobiega zostawaniu danych.","Resource classes ukrywają szczegóły endpointów."], commonMistakes: [{mistake:"Brak organizacji",solution:"Wszystkie testy w jednym pliku."},{mistake:"Brak cleanup",solution:"Dane zostają w systemie."}],
  },
};
