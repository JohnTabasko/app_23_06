import type { Lesson } from "../../../renderer/types";
export const lesson7_2: Lesson = {
  id: "7.2", moduleId: 7, title: "Data Builders i Factories", duration: "90 min",
  description: "Factory Pattern, Builder Pattern z fluent interface, nested builders, Object Mother", order: 2, difficulty: "intermediate",
  tags: ["builder","factory","fluent","nested","Object-Mother"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Zaimplementować Factory Pattern z wariantami (admin, user, guest)
- Zbudować Builder Pattern z płynnym interfejsem i walidacją
- Tworzyć zagnieżdżone buildery dla złożonych obiektów
- Stosować Object Mother Pattern dla typowych scenariuszy
- Łączyć Buildera z Faker.js dla realistycznych danych
- Wybrać odpowiedni wzorzec (Factory vs Builder) dla scenariusza`,
    theory: `# 7.2: Data Builders i Factories

## Factory Pattern - fabryka obiektów

Factory to **metoda statyczna**, która tworzy gotowy obiekt z sensownymi wartościami domyślnymi. Idealna gdy potrzebujesz szybko stworzyć obiekt z predefiniowanymi wariantami.

**Kiedy użyć?** Obiekt ma kilka pól, potrzebujesz wariantów (admin/user/guest), chcesz type-safety.

\`\`\`typescript
class UserFactory {
  static create(overrides?: Partial<User>): User {
    return {
      name: "Test User",
      email: "test" + Date.now() + "@test.pl", // timestamp = unikalność
      role: "user",
      ...overrides, // nadpisz tylko to czego potrzebujesz
    };
  }
  static admin(o?: Partial<User>) { return UserFactory.create({ role: "admin", ...o }); }
  static guest(o?: Partial<User>) { return UserFactory.create({ role: "guest", ...o }); }
}
const admin = UserFactory.admin({ name: "Jan Kowalski" });
\`\`\`

## Builder Pattern - konstruktor krok po kroku

Builder używa **płynnego interfejsu** (fluent interface): każda metoda zwraca \`this\`, co pozwala łańcuchować wywołania. Idealny gdy obiekt ma wiele opcjonalnych pól.

**Kiedy użyć?** Obiekt ma 5+ opcjonalnych pól, różne testy potrzebują różnych kombinacji.

\`\`\`typescript
class UserBuilder {
  private data: Partial<User> = {};
  withName(n: string): this { this.data.name = n; return this; }
  withEmail(e: string): this { this.data.email = e; return this; }
  asAdmin(): this { this.data.role = "admin"; return this; }
  build(): User {
    return { name: this.data.name || "Test", email: this.data.email || "t@t.pl", role: this.data.role || "user" };
  }
}
const user = new UserBuilder().withName("Jan").asAdmin().build();
\`\`\`

## Builder z walidacją

\`\`\`typescript
class UserBuilder {
  private required = new Set<string>();
  withEmail(e: string): this { this.data.email = e; this.required.add("email"); return this; }
  build(): User {
    if (!this.required.has("email")) throw new Error("Email jest wymagany!");
    return { ...this.data } as User;
  }
}
\`\`\`

## Nested Builder (Address w User)

\`\`\`typescript
class AddressBuilder {
  private data: any = {};
  withStreet(s: string): this { this.data.street = s; return this; }
  withCity(c: string): this { this.data.city = c; return this; }
  build() { return { ...this.data }; }
}
class UserBuilder {
  private addr = new AddressBuilder();
  address(fn: (b: AddressBuilder) => void): this { fn(this.addr); return this; }
  build(): User { return { name: "Test", address: this.addr.build() }; }
}
const u = new UserBuilder().address(a => a.withCity("Warszawa")).build();
\`\`\`

## Object Mother Pattern

\`\`\`typescript
const Users = {
  admin: (o?: Partial<User>) => UserFactory.admin(o),
  regular: (o?: Partial<User>) => UserFactory.create(o),
  locked: (o?: Partial<User>) => UserFactory.create({ status: "locked", ...o }),
};
const admin = Users.admin({ name: "Jan" }); // od razu widać intencję
\`\`\`

## Porównanie Factory vs Builder

| Cecha | Factory | Builder |
|-------|---------|---------|
| Sposób | Metoda statyczna | Instancja + fluent |
| Czytelność 3 pola | ✅ Dobra | ⚠️ Przesadzona |
| Czytelność 10 pól | ❌ Słaba | ✅ Doskonała |
| Walidacja | Brak | ✅ Możliwa |

**Zasada kciuka**: Factory dla prostych obiektów, Builder dla złożonych.`,
    codeExamples: [`class UserFactory { static create(o?: Partial<User>): User { return { name: "Test", email: "t"+Date.now()+"@t.pl", role: "user", ...o }; } static admin(o?: Partial<User>) { return UserFactory.create({ role: "admin", ...o }); } }`,`class UserBuilder { private d: any = {}; withName(n: string): this { this.d.name = n; return this; } build(): User { return { ...this.d } as User; } }`], exercises: [{id:"ex-7-2-1",title:"UserFactory",description:"Zaimplementuj z create(), admin(), guest()."},{id:"ex-7-2-2",title:"UserBuilder",description:"Zbuduj z fluent interface."},{id:"ex-7-2-3",title:"Nested Builder",description:"AddressBuilder w UserBuilder."},{id:"ex-7-2-4",title:"Object Mother",description:"Stwórz Users.admin, Users.regular."},{id:"ex-7-2-5",title:"Builder+Faker",description:"withRandomName()."}], quiz: [{id:"q7-2-1",question:"Factory vs Builder?",options:["To samo","Factory: statyczna. Builder: fluent","Builder szybszy","Factory nie istnieje"],correctAnswer:1},{id:"q7-2-2",question:"Kiedy Builder?",options:["Nigdy","Gdy obiekt ma wiele opcjonalnych pól","Zawsze","Tylko API"],correctAnswer:1},{id:"q7-2-3",question:"Object Mother?",options:["Nic","Predefiniowane fabryki dla scenariuszy","Język","Plugin"],correctAnswer:1},{id:"q7-2-4",question:"Nested builder?",options:["Nie istnieje","Builder w builderze","Płaski","Wzorzec"],correctAnswer:1}],
    references: [{title:"Builder Pattern",url:"https://refactoring.guru/design-patterns/builder"}], tipsAndTricks: ["Factory = szybkość. Builder = elastyczność.","Object Mother czyta się jak dokumentację.","Walidacja w build() zapobiega błędom."], commonMistakes: [{mistake:"Over-engineering",solution:"Nie Builder dla 2 pól."},{mistake:"Brak walidacji",solution:"Dodaj sprawdzenie required."}],
  },
};
