import type { Lesson } from "../../../renderer/types";

export const lesson18_1: Lesson = {
  "id": "18.1",
  "moduleId": 18,
  "title": "TypeScript essentials dla automatyzacji",
  "duration": "135 min",
  "description": "Typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji.",
  "order": 1,
  "difficulty": "beginner",
  "tags": [
    "typescript",
    "types",
    "interfaces",
    "generics",
    "test-data",
    "type-safety"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz, jak TypeScript zwiększa bezpieczeństwo i czytelność kodu testowego, potrafisz modelować dane testowe typami oraz świadomie używać interfejsów, union types i generics w automatyzacji.",
    "theory": "# TypeScript essentials dla automatyzacji\n\n## 1. Dlaczego tester automatyzujący potrzebuje TypeScriptu?\n\nTypeScript nie jest ozdobą dodaną do JavaScriptu. W projektach testowych pełni rolę systemu wczesnego ostrzegania. Pozwala wykrywać niezgodności danych, literówki w nazwach pól, nieobsłużone warianty odpowiedzi API i błędne kontrakty helperów zanim test zostanie uruchomiony w przeglądarce lub pipeline CI.\n\nW automatyzacji testów szczególnie często pracujemy z danymi: użytkownikami, zamówieniami, tokenami, odpowiedziami API, konfiguracją środowiska, rolami i stanami procesu. Bez typów te struktury łatwo zamieniają się w luźne obiekty `any`, których poprawność sprawdzamy dopiero w czasie wykonania. TypeScript przenosi część tej kontroli do edytora i kompilatora.\n\nDobrze napisany typ jest formą dokumentacji. Mówi: „ten helper wymaga użytkownika z rolą administratora”, „ten endpoint zwraca jedną z trzech wartości statusu”, „ten builder może przyjąć częściowe dane, ale wynik zawsze jest kompletnym obiektem”.\n\n## 2. Typy podstawowe i modelowanie domeny\n\nW testach rzadko wystarcza `string` i `number`. Jeżeli każde ID, rola i status są zwykłym stringiem, łatwo przekazać `orderId` tam, gdzie oczekiwany był `userId`. Nie zawsze warto przesadzać z zaawansowanym modelowaniem, ale podstawowe rozróżnienia bardzo poprawiają czytelność.\n\nPrzykład domenowy:\n\n```typescript\ntype UserRole = 'admin' | 'manager' | 'customer' | 'guest';\ntype OrderStatus = 'new' | 'paid' | 'shipped' | 'cancelled';\n\ninterface TestUser {\n  id: string;\n  email: string;\n  role: UserRole;\n  active: boolean;\n}\n\ninterface OrderSummary {\n  id: string;\n  status: OrderStatus;\n  totalGross: number;\n  currency: 'PLN' | 'EUR' | 'USD';\n}\n```\n\nTakie typy ograniczają przypadkowość. Jeżeli status zamówienia może mieć tylko cztery wartości, testy i helpery powinny to odzwierciedlać.\n\n## 3. Interfejsy i typy: kiedy których używać?\n\nW praktyce testowej można używać zarówno `interface`, jak i `type`. Interfejs dobrze sprawdza się przy opisie kształtu obiektów, zwłaszcza gdy reprezentują encje domenowe lub odpowiedzi API. `type` jest wygodny dla aliasów, union types, typów warunkowych i kompozycji.\n\nNie warto prowadzić dogmatycznych sporów. Ważniejsze jest, aby zespół miał spójną konwencję. Przykładowo: `interface` dla obiektów domenowych, `type` dla wariantów i aliasów.\n\n## 4. Union types jako ochrona przed nieobsłużonymi wariantami\n\nUnion type, czyli typ sumaryczny, pozwala zapisać skończoną listę możliwych wartości. Jest niezwykle przydatny w testach statusów, ról, trybów środowiska, typów błędów i etapów procesu.\n\n```typescript\ntype PaymentState = 'created' | 'authorized' | 'captured' | 'failed' | 'refunded';\n\nfunction isFinalPaymentState(state: PaymentState): boolean {\n  return state === 'captured' || state === 'failed' || state === 'refunded';\n}\n```\n\nJeżeli później dodamy stan `chargeback`, kompilator pomoże znaleźć miejsca, w których logika wymaga aktualizacji — pod warunkiem, że nie uciekamy do `any`.\n\n## 5. Generics w helperach testowych\n\nGenerics pozwalają pisać helpery, które są elastyczne, ale nadal bezpieczne typowo. W testach API często tworzymy funkcje opakowujące request i zwracające odpowiedź określonego typu.\n\n```typescript\nasync function getJson<T>(response: APIResponse): Promise<T> {\n  expect(response.headers()['content-type']).toContain('application/json');\n  return await response.json() as T;\n}\n\nconst order = await getJson<OrderSummary>(response);\nexpect(order.status).toBe('paid');\n```\n\nTaki helper nie sprawdza jeszcze schematu runtime — do tego potrzebny byłby Zod, Ajv albo walidacja kontraktu — ale porządkuje kod testu i pozwala edytorowi podpowiadać właściwe pola.\n\n## 6. Utility types w danych testowych\n\nTypeScript oferuje typy narzędziowe, które świetnie pasują do builderów danych testowych:\n\n- `Partial<T>` — część pól obiektu;\n- `Required<T>` — wszystkie pola wymagane;\n- `Pick<T, K>` — wybrane pola;\n- `Omit<T, K>` — obiekt bez wskazanych pól;\n- `Record<K, T>` — mapa kluczy do wartości.\n\nPrzykład:\n\n```typescript\ninterface CreateUserRequest {\n  email: string;\n  password: string;\n  role: UserRole;\n  marketingConsent: boolean;\n}\n\nfunction buildUser(overrides: Partial<CreateUserRequest> = {}): CreateUserRequest {\n  return {\n    email: `qa-${Date.now()}@example.test`,\n    password: 'Correct-Horse-Battery-7!',\n    role: 'customer',\n    marketingConsent: false,\n    ...overrides,\n  };\n}\n```\n\nDzięki `Partial` test może nadpisać tylko to, co istotne dla scenariusza.\n\n## 7. Największy wróg: `any`\n\n`any` wyłącza TypeScript tam, gdzie najbardziej go potrzebujemy. Oczywiście czasem pojawia się na granicy z zewnętrznym światem: odpowiedź API, dane z pliku, import JSON. Jednak dobrą praktyką jest jak najszybsze przekształcenie nieznanego wejścia w jawny typ.\n\nLepszą alternatywą bywa `unknown`. Wymusza ono sprawdzenie typu przed użyciem:\n\n```typescript\nfunction parseScore(value: unknown): number {\n  if (typeof value !== 'number') {\n    throw new Error('Score must be a number');\n  }\n  return value;\n}\n```\n\nW testach, które mają dostarczać wiarygodnej informacji, nie warto rezygnować z tej kontroli.\n\n## 8. Case study: typy dla testów API zamówień\n\nZespół testuje endpoint `/api/orders/:id`. Bez typów test zawiera wiele odwołań do pól przez stringi. Po zmianie `total` na `totalGross` część testów nadal się kompiluje, ale pada dopiero w runtime. Po wprowadzeniu interfejsu `OrderSummary` i helpera `getJson<OrderSummary>` edytor natychmiast wskazuje miejsca wymagające aktualizacji. To nie tylko wygoda — to skrócenie pętli informacji zwrotnej.\n\n## 9. Podsumowanie\n\nTypeScript w automatyzacji jest narzędziem porządku. Pomaga utrzymać spójność danych, kontraktów i helperów. Nie zastępuje testów ani walidacji runtime, ale znacząco zmniejsza liczbę błędów przypadkowych. Full stack tester powinien traktować typy jak część strategii jakości kodu testowego.\n\n## Pytania kontrolne\n\n1. Kiedy `unknown` jest bezpieczniejsze niż `any`?\n2. Jak union types pomagają w testowaniu statusów procesu?\n3. Dlaczego `Partial<T>` jest przydatne w builderach danych testowych?\n4. Czego TypeScript nie sprawdza w odpowiedzi API w czasie runtime?\n5. Jak typy mogą poprawić code review testów?\n",
    "codeExamples": [
      "import { expect, type APIResponse } from '@playwright/test';\n\ntype UserRole = 'admin' | 'manager' | 'customer';\ntype OrderStatus = 'new' | 'paid' | 'cancelled';\n\ninterface OrderSummary {\n  id: string;\n  status: OrderStatus;\n  totalGross: number;\n  ownerRole: UserRole;\n}\n\nasync function getJson<T>(response: APIResponse): Promise<T> {\n  expect(response.headers()['content-type']).toContain('application/json');\n  return await response.json() as T;\n}\n\nconst order = await getJson<OrderSummary>(response);\nexpect(order.status).toBe('paid');\n",
      "type Environment = 'local' | 'staging' | 'production';\n\ninterface TestConfig {\n  baseURL: string;\n  retries: number;\n  destructiveTestsEnabled: boolean;\n}\n\nconst configByEnvironment: Record<Environment, TestConfig> = {\n  local: { baseURL: 'http://localhost:3000', retries: 0, destructiveTestsEnabled: true },\n  staging: { baseURL: 'https://staging.example.test', retries: 2, destructiveTestsEnabled: true },\n  production: { baseURL: 'https://example.com', retries: 0, destructiveTestsEnabled: false },\n};\n"
    ],
    "exercises": [
      {
        "id": "ex-18-1-1",
        "title": "Model domeny",
        "description": "Zaprojektuj typy dla użytkownika, zamówienia i płatności w aplikacji e-commerce. Uwzględnij role i statusy jako union types."
      },
      {
        "id": "ex-18-1-2",
        "title": "Builder danych",
        "description": "Napisz funkcję buildUser(overrides), która używa Partial<T> i zawsze zwraca kompletny obiekt użytkownika."
      },
      {
        "id": "ex-18-1-3",
        "title": "Unknown zamiast any",
        "description": "Przepisz funkcję przyjmującą any tak, aby przyjmowała unknown i wykonywała jawne sprawdzenie typu."
      },
      {
        "id": "ex-18-1-4",
        "title": "Typowana odpowiedź API",
        "description": "Napisz helper getJson<T>() i użyj go w teście endpointu zamówień."
      },
      {
        "id": "ex-18-1-5",
        "title": "Utility types",
        "description": "Użyj Pick i Omit do utworzenia typów CreateUserRequest oraz PublicUserProfile."
      },
      {
        "id": "ex-18-1-6",
        "title": "Code review typów",
        "description": "Przejrzyj przykładowy helper testowy i wskaż miejsca, w których any ukrywa ryzyko."
      }
    ],
    "quiz": [
      {
        "id": "q18-1-1",
        "question": "Jaka jest główna korzyść z TypeScriptu w automatyzacji?",
        "options": [
          "Szybsze kliknięcia w UI",
          "Wcześniejsze wykrywanie niespójności danych i kontraktów",
          "Brak potrzeby testów",
          "Automatyczna naprawa flaky testów"
        ],
        "correctAnswer": 1,
        "explanation": "TypeScript wykrywa wiele problemów już podczas pisania i kompilacji kodu."
      },
      {
        "id": "q18-1-2",
        "question": "Kiedy warto użyć union type?",
        "options": [
          "Dla skończonej listy statusów lub ról",
          "Dla dowolnego JSON-a bez struktury",
          "Tylko w CSS",
          "Nigdy w testach"
        ],
        "correctAnswer": 0,
        "explanation": "Union types dobrze modelują ograniczony zbiór możliwych wartości."
      },
      {
        "id": "q18-1-3",
        "question": "Dlaczego any jest ryzykowne?",
        "options": [
          "Bo wyłącza kontrolę typów",
          "Bo zawsze spowalnia testy",
          "Bo nie działa w Playwright",
          "Bo służy tylko do stringów"
        ],
        "correctAnswer": 0,
        "explanation": "any pozwala na dowolne operacje, więc błędy wychodzą dopiero w runtime."
      },
      {
        "id": "q18-1-4",
        "question": "Do czego służy Partial<T>?",
        "options": [
          "Do oznaczenia wszystkich pól jako opcjonalnych",
          "Do usunięcia wszystkich pól",
          "Do zmiany typu na string",
          "Do walidacji runtime"
        ],
        "correctAnswer": 0,
        "explanation": "Partial<T> jest przydatne np. w builderach danych testowych z nadpisaniami."
      },
      {
        "id": "q18-1-5",
        "question": "Czego TypeScript nie gwarantuje samodzielnie?",
        "options": [
          "Poprawności danych przychodzących z API w runtime",
          "Podpowiedzi pól w edytorze",
          "Spójności union type",
          "Błędów kompilacji przy złym typie"
        ],
        "correctAnswer": 0,
        "explanation": "Dane z zewnątrz wymagają walidacji runtime, np. schematem."
      },
      {
        "id": "q18-1-6",
        "question": "Co jest dobrą praktyką przy danych z pliku lub API?",
        "options": [
          "Od razu traktować je jako any",
          "Przyjąć unknown i jawnie zwalidować lub zmapować do typu",
          "Ignorować typy",
          "Zawsze parsować jako string"
        ],
        "correctAnswer": 1,
        "explanation": "Granice systemu wymagają walidacji, bo TypeScript nie widzi runtime’u."
      },
      {
        "id": "q18-1-7",
        "question": "Co najlepiej opisuje typ jako dokumentację?",
        "options": [
          "Typ mówi, jakiego kształtu danych oczekuje kod",
          "Typ zastępuje wszystkie komentarze",
          "Typ jest widoczny tylko w przeglądarce",
          "Typ nie ma znaczenia dla review"
        ],
        "correctAnswer": 0,
        "explanation": "Typy opisują kontrakty funkcji, helperów i danych testowych."
      },
      {
        "id": "q18-1-8",
        "question": "Kiedy generics są przydatne?",
        "options": [
          "Gdy helper ma działać dla wielu typów, zachowując informację typową",
          "Tylko przy CSS",
          "Wyłącznie w testach manualnych",
          "Nigdy w API"
        ],
        "correctAnswer": 0,
        "explanation": "Generics pozwalają pisać elastyczne i typowane funkcje pomocnicze."
      }
    ],
    "references": [
      {
        "title": "TypeScript Handbook",
        "url": "https://www.typescriptlang.org/docs/",
        "description": "Oficjalny podręcznik języka TypeScript."
      },
      {
        "title": "Node.js Documentation",
        "url": "https://nodejs.org/docs/latest/api/",
        "description": "Dokumentacja runtime’u Node.js i jego standardowych modułów."
      },
      {
        "title": "Git Documentation",
        "url": "https://git-scm.com/doc",
        "description": "Oficjalna dokumentacja systemu kontroli wersji Git."
      },
      {
        "title": "Conventional Commits",
        "url": "https://www.conventionalcommits.org/",
        "description": "Standard opisywania zmian w historii repozytorium."
      }
    ],
    "tipsAndTricks": [
      "Typuj dane domenowe, nie tylko parametry funkcji. To ułatwia rozmowę o wymaganiach.",
      "Unikaj any w helperach współdzielonych — tam błąd rozprzestrzenia się na cały projekt.",
      "Union type dla statusów procesu często ujawnia nieobsłużone przypadki podczas review.",
      "TypeScript nie zastępuje walidacji odpowiedzi API; łącz typy z kontraktami lub schematami runtime."
    ],
    "commonMistakes": [
      {
        "mistake": "Używanie any dla wygody",
        "solution": "Zastąp any typem domenowym, generic albo unknown z walidacją."
      },
      {
        "mistake": "Zbyt ogólne stringi dla statusów",
        "solution": "Użyj union type, np. 'new' | 'paid' | 'cancelled'."
      },
      {
        "mistake": "Brak typów w builderach danych",
        "solution": "Builder powinien przyjmować Partial<T> i zwracać kompletny T."
      },
      {
        "mistake": "Wiara, że typ gwarantuje poprawność JSON-a z API",
        "solution": "Waliduj dane zewnętrzne schematem lub jawnie sprawdzaj kształt odpowiedzi."
      }
    ]
  }
};
