import type { Lesson } from "../../../renderer/types";
export const lesson7_3: Lesson = {
  id: "7.3", moduleId: 7, title: "Dynamiczne generowanie danych testowych", duration: "90 min",
  description: "Faker.js: person, address, commerce, finance, date, seed, localization, custom generators, bulk", order: 3, difficulty: "intermediate",
  tags: ["faker","dynamic","seed","localization","custom-generators","bulk"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Generować realistyczne dane testowe z Faker.js (person, address, commerce, finance, date)
- Używać faker.seed() dla powtarzalnych, deterministycznych testów
- Stosować lokalizację (fakerPL) dla polskich danych
- Tworzyć własne generatory (NIP, PESEL, ISBN)
- Generować dane hurtowo (bulk generation)`,
    theory: `# 7.3: Dynamiczne generowanie danych testowych

## Faker.js - co to jest i po co?

Faker.js to biblioteka generująca **realistyczne, losowe dane** - imiona, adresy, emaile, numery telefonów, nazwy produktów. Zamiast wymyślać "Test User 123", dostajesz "Anna Kowalska" z prawdziwie wyglądającym adresem.

**Dlaczego warto?** Testy z realistycznymi danymi lepiej symulują prawdziwe użycie aplikacji. Dodatkowo Faker zapewnia **różnorodność** - każde uruchomienie generuje inne dane, co pomaga wychwycić edge case'y.

## Podstawowe kategorie

\`\`\`typescript
import { faker } from "@faker-js/faker";

// Person - dane osobowe
faker.person.fullName();      // "Anna Kowalska"
faker.person.firstName();     // "Jan"
faker.person.jobTitle();      // "Software Engineer"

// Contact - dane kontaktowe
faker.internet.email();       // "anna.k@example.com"
faker.phone.number();         // "+48 123 456 789"

// Address - adresy
faker.location.streetAddress(); // "ul. Marszałkowska 1"
faker.location.city();          // "Warszawa"
faker.location.zipCode();       // "00-001"

// Commerce - dane produktowe
faker.commerce.productName();   // "Laptop Pro"
faker.commerce.price();         // "999.99"

// Finance - dane finansowe
faker.finance.creditCardNumber(); // "4242424242424242"
faker.finance.amount();           // "500.00"

// Date - daty
faker.date.past();                // losowa data w przeszłości
faker.date.future();              // losowa data w przyszłości
\`\`\`

## Seed - klucz do powtarzalności

**Najważniejsza zasada Faker.js**: zawsze ustawiaj \`faker.seed()\`. Bez seeda każde uruchomienie testu generuje inne dane, co prowadzi do **flaky testów** - raz przechodzą, raz nie.

\`\`\`typescript
faker.seed(123);
const name1 = faker.person.fullName(); // zawsze "Anna Kowalska"
faker.seed(123);
const name2 = faker.person.fullName(); // === name1 — ta sama wartość!
\`\`\`

## Localization - dane po polsku

\`\`\`typescript
import { fakerPL } from "@faker-js/faker/locale/pl";
fakerPL.person.fullName();  // "Anna Kowalska" z polskimi znakami
fakerPL.location.city();    // "Warszawa" (polskie miasta)
\`\`\`

## Custom generators - własne generatory

\`\`\`typescript
// Generator polskiego NIP
function generateNIP(): string {
  const weights = [6, 5, 7, 2, 3, 4, 5, 6, 7];
  const digits = Array.from({length: 9}, () => Math.floor(Math.random() * 10));
  const sum = weights.reduce((s, w, i) => s + digits[i] * w, 0);
  digits.push(sum % 11 % 10); // cyfra kontrolna
  return digits.join("");
}
\`\`\`

## Bulk generation - generowanie wielu obiektów

\`\`\`typescript
// Wygeneruj 100 realistycznych użytkowników
const users = Array.from({ length: 100 }, () => ({
  id: faker.string.uuid(),
  name: faker.person.fullName(),
  email: faker.internet.email(),
}));
\`\`\``,
    codeExamples: [`import { faker } from "@faker-js/faker";
faker.seed(42);
const user = { name: faker.person.fullName(), email: faker.internet.email(), address: faker.location.streetAddress() };`,`function generateNIP(): string { const w=[6,5,7,2,3,4,5,6,7]; const d=Array.from({length:9},()=>Math.floor(Math.random()*10)); return d.concat([w.reduce((s,wi,i)=>s+d[i]*wi,0)%11%10]).join(""); }`], exercises: [{id:"ex-7-3-1",title:"Person data",description:"Wygeneruj 10 realistycznych profili."},{id:"ex-7-3-2",title:"Commerce data",description:"Wygeneruj 20 produktów z nazwami i cenami."},{id:"ex-7-3-3",title:"Seed",description:"Użyj faker.seed(123) dla powtarzalności."},{id:"ex-7-3-4",title:"Localization",description:"Użyj fakerPL dla polskich danych."},{id:"ex-7-3-5",title:"Custom generator",description:"Stwórz generator NIP."},{id:"ex-7-3-6",title:"Bulk",description:"Wygeneruj 100 użytkowników."}], quiz: [{id:"q7-3-1",question:"Po co Faker.js?",options:["Nic","Generuje realistyczne dane testowe","Nowy framework","Plugin"],correctAnswer:1},{id:"q7-3-2",question:"seed()?",options:["Nic","Ustawia ziarno - dane są powtarzalne","Losuje","Resetuje"],correctAnswer:1},{id:"q7-3-3",question:"Polskie dane?",options:["Nie da się","fakerPL - locale pl","Tylko EN","Plugin"],correctAnswer:1},{id:"q7-3-4",question:"Custom generator?",options:["Nie da się","Funkcja używająca faker + własna logika","Plugin","Zewnętrznie"],correctAnswer:1}],
    references: [{title:"Faker.js Docs",url:"https://fakerjs.dev/"}], tipsAndTricks: ["faker.seed() to must-have - bez niego testy są flaky.","fakerPL dla polskich adresów i imion.","Bulk generation: Array.from() + faker."], commonMistakes: [{mistake:"Brak seed()",solution:"Testy failują losowo."},{mistake:"Niepotrzebna losowość",solution:"Nie każde pole musi być losowe."}],
  },
};
