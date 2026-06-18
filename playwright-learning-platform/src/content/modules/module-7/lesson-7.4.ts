import type { Lesson } from "../../../renderer/types";
export const lesson7_4: Lesson = {
  id: "7.4", moduleId: 7, title: "Database i API Test Data", duration: "90 min",
  description: "Database seeding, transaction rollback, API-based setup, cleanup tracker, in-memory DB", order: 4, difficulty: "intermediate",
  tags: ["database","API","seed","transaction","cleanup"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Seedować bazę danych przed testami (SQL INSERT)
- Używać transakcji (BEGIN/ROLLBACK) dla automatycznej izolacji
- Tworzyć dane testowe przez API (POST) i sprzątać przez DELETE
- Implementować cleanup tracker dla automatycznego usuwania danych
- Wybrać między bazą w pamięci a rzeczywistą bazą`,
    theory: `# 7.4: Database i API Test Data

## Dlaczego dane z bazy i API?

Gdy testujesz aplikację, często potrzebujesz danych które już istnieją w systemie - użytkownicy, produkty, zamówienia. Zamiast tworzyć je ręcznie przez UI (wolne i zawodne), możesz:
1. **Bezpośrednio wstawić dane do bazy** (szybkie, ale wymaga dostępu)
2. **Utworzyć dane przez API** (wolniejsze, ale testuje też backend)

## Database seeding - wstawianie danych do bazy

\`\`\`typescript
import { Client } from "pg";
const client = new Client({ connectionString: process.env.DATABASE_URL });

test.beforeAll(async () => {
  await client.connect();
  // Wstaw dane testowe przed wszystkimi testami
  await client.query("INSERT INTO users (name, email, role) VALUES ('Jan', 'jan@test.pl', 'admin')");
});
\`\`\`

## Transaction rollback - najlepsza strategia izolacji

**Dlaczego?** Zamiast ręcznie usuwać dane po każdym teście, otwierasz transakcję przed testem i wycofujesz ją (ROLLBACK) po teście. Baza wraca do stanu sprzed testu **automatycznie**, nawet jeśli test failnie.

\`\`\`typescript
// BEGIN przed testem - wszystkie zmiany są tymczasowe
test.beforeEach(async () => { await client.query("BEGIN"); });
// ROLLBACK po teście - cofa wszystkie zmiany
test.afterEach(async () => { await client.query("ROLLBACK"); });

test("test ze zmianami w DB", async () => {
  await client.query("INSERT INTO users (name) VALUES ('Test')");
  // Test może INSERT/UPDATE/DELETE - wszystko zostanie cofnięte!
});
\`\`\`

## API-based data setup - dane przez endpointy

\`\`\`typescript
test("dane przez API", async ({ request }) => {
  // CREATE - utwórz dane testowe
  const resp = await request.post("/api/users", { data: { name: "Jan" } });
  expect(resp.status()).toBe(201);
  const user = await resp.json();
  // ... test używa user.id ...
  // CLEANUP - usuń po teście
  await request.delete("/api/users/" + user.id);
});
\`\`\`

## Cleanup tracker - automatyczne sprzątanie

\`\`\`typescript
const createdIds: string[] = []; // tracker utworzonych zasobów

test.afterEach(async ({ request }) => {
  // Usuń wszystkie zasoby utworzone w tym teście
  for (const id of createdIds) {
    await request.delete("/api/users/" + id).catch(() => {});
  }
  createdIds.length = 0;
});
\`\`\`

## In-memory database - najszybsza opcja

\`\`\`typescript
import Database from "better-sqlite3";
const db = new Database(":memory:"); // baza w pamięci - zero cleanup!
// Po zakończeniu testów baza znika - nic nie zostaje na dysku
\`\`\``,
    codeExamples: [`test.beforeEach(async () => await client.query("BEGIN"));
test.afterEach(async () => await client.query("ROLLBACK"));
// Wszystkie zmiany w DB są automatycznie cofane po teście!`,`const ids: string[] = [];
test.afterEach(async ({ request }) => {
  for (const id of ids) await request.delete("/api/users/" + id);
  ids.length = 0;
});`], exercises: [{id:"ex-7-4-1",title:"Transaction rollback",description:"Zaimplementuj BEGIN/ROLLBACK."},{id:"ex-7-4-2",title:"API setup",description:"Twórz dane przez POST."},{id:"ex-7-4-3",title:"Cleanup tracker",description:"Zbieraj ID i usuwaj."},{id:"ex-7-4-4",title:"In-memory DB",description:"SQLite :memory:."},{id:"ex-7-4-5",title:"Seed script",description:"Stwórz skrypt seedujący."}], quiz: [{id:"q7-4-1",question:"Transaction rollback?",options:["Nic","BEGIN→test→ROLLBACK - automatyczna izolacja","Nowy","Plugin"],correctAnswer:1},{id:"q7-4-2",question:"API-based setup?",options:["Nic","Tworzenie danych przez REST zamiast SQL","Plugin","Wzorzec"],correctAnswer:1},{id:"q7-4-3",question:"In-memory DB?",options:["Nigdy","SQLite :memory: - zero cleanup, szybkie","Zawsze","DEV"],correctAnswer:1},{id:"q7-4-4",question:"Cleanup tracker?",options:["Nic","Zbiera ID i usuwa w afterEach","Plugin","Wzorzec"],correctAnswer:1}],
    references: [{title:"Prisma Docs",url:"https://www.prisma.io/"},{title:"Testcontainers",url:"https://testcontainers.com/"}], tipsAndTricks: ["Transaction rollback to najlepsza izolacja - zero cleanup.","Cleanup tracker: zbieraj ID, usuwaj w afterEach.","In-memory DB najszybsza, ale nie testuje rzeczywistej bazy."], commonMistakes: [{mistake:"Brak cleanup",solution:"Testy zostawiają dane."},{mistake:"Seed całej bazy per test",solution:"Wolne - użyj transakcji."}],
  },
};
