import type { Lesson } from "../../../renderer/types";
export const lesson7_5: Lesson = {
  id: "7.5", moduleId: 7, title: "Organizacja i utrzymanie danych testowych", duration: "75 min",
  description: "Struktura folderów, nazewnictwo, dane wrażliwe, JSON Schema validation, refaktoryzacja", order: 5, difficulty: "intermediate",
  tags: ["organization","maintenance","versioning","security","validation"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Zorganizować dane testowe w profesjonalnej strukturze folderów
- Stosować konwencje nazewnictwa dla plików, klas i skryptów
- Bezpiecznie zarządzać danymi wrażliwymi (.env, .gitignore)
- Walidować strukturę danych przez JSON Schema
- Identyfikować momenty kiedy dane wymagają refaktoryzacji`,
    theory: `# 7.5: Organizacja i utrzymanie danych testowych

## Dlaczego organizacja ma znaczenie?

W małym projekcie 2-3 pliki z danymi to żaden problem. Ale przy 50+ testach, 10+ encjach i 3 środowiskach (dev/staging/prod) chaos danych testowych spowalnia pracę całego zespołu. **Dobra organizacja to inwestycja która zwraca się przy każdym nowym teście.**

## Struktura folderów

\`\`\`
test-data/
├── fixtures/              # Statyczne dane (JSON)
│   ├── users.json
│   └── products.json
├── factories/             # Factory/Builder klasy
│   ├── UserFactory.ts
│   └── ProductFactory.ts
├── seed/                  # Skrypty seedujące bazę
│   └── seed-test.sql
├── mocks/                 # Odpowiedzi API (mock)
├── environments/          # Dane per środowisko
│   ├── dev.example.json   # szablon (committowany)
│   └── dev.json           # rzeczywisty (w .gitignore)
└── schemas/               # Walidacja struktury
    └── user.schema.json
\`\`\`

## Konwencje nazewnictwa

| Element | Konwencja | Przykład |
|---------|-----------|----------|
| Plik JSON | kebab-case, rzeczownik | users.json |
| Factory | PascalCase + Factory | UserFactory |
| Builder | PascalCase + Builder | UserBuilder |
| Seed SQL | seed-{env}.sql | seed-test.sql |

## Dane wrażliwe - bezpieczeństwo

**Nigdy nie committuj haseł, tokenów ani kluczy API!**

\`\`\`typescript
// .env (w .gitignore!) - NIE committować
TEST_USER_EMAIL=admin@test.pl
TEST_USER_PASSWORD=Admin123!

// W kodzie - bezpieczne
const email = process.env.TEST_USER_EMAIL!;
const password = process.env.TEST_USER_PASSWORD!;
\`\`\`

## Walidacja danych testowych

\`\`\`typescript
import Ajv from "ajv";
import schema from "../schemas/user.schema.json";
const ajv = new Ajv();

// Sprawdź czy dane testowe są zgodne ze schematem
test("walidacja danych testowych", () => {
  const user = UserFactory.create();
  expect(ajv.validate(schema, user)).toBeTruthy();
});
\`\`\`

## Kiedy refaktorować dane?

- 🔄 Ten sam zestaw danych w 3+ testach → wyodrębnij do factory/fixture
- 🔄 Plik JSON > 100 linii → podziel na mniejsze
- 🔄 Dużo ręcznego czyszczenia → zautomatyzuj cleanup
- 🔄 Dane nieaktualne → regularny przegląd co sprint`,
    codeExamples: [`// Struktura test-data/
import { UserFactory } from "../test-data/factories/UserFactory";
import users from "../test-data/fixtures/users.json";`,`// Walidacja JSON Schema
import Ajv from "ajv";
const ajv = new Ajv();
const valid = ajv.validate(schema, data);
expect(valid).toBeTruthy();`], exercises: [{id:"ex-7-5-1",title:"Struktura",description:"Zorganizuj test-data/."},{id:"ex-7-5-2",title:"Konwencje",description:"Nazewnictwo."},{id:"ex-7-5-3",title:"Dane wrażliwe",description:".env + .gitignore."},{id:"ex-7-5-4",title:"Walidacja",description:"JSON Schema."},{id:"ex-7-5-5",title:"Refaktoryzacja",description:"Kiedy?"}], quiz: [{id:"q7-5-1",question:"Dlaczego organizacja?",options:["Niepotrzebna","Przy 50+ testach brak organizacji to chaos","Estetyka","Plugin"],correctAnswer:1},{id:"q7-5-2",question:"Dane wrażliwe?",options:["Commitować",".env + .gitignore + process.env","Publicznie","Kod"],correctAnswer:1},{id:"q7-5-3",question:"JSON Schema?",options:["Nic","Walidacja struktury JSON","Format","Plugin"],correctAnswer:1},{id:"q7-5-4",question:"Kiedy refaktorować?",options:["Nigdy","3+ powtórzenia tego samego zestawu danych","Zawsze","Koniec"],correctAnswer:1}],
    references: [{title:"JSON Schema",url:"https://json-schema.org/"}], tipsAndTricks: ["test-data/ struktura to inwestycja - nowi devs szybciej znajdują dane.","JSON Schema walidacja w CI zapobiega błędom.",".env.example committuj, .env nie."], commonMistakes: [{mistake:"Wszystko w jednym pliku",solution:"Podziel według domeny."},{mistake:"Commitowanie sekretów",solution:"Zawsze .env w .gitignore."}],
  },
};
