import type { Lesson } from '../../../renderer/types';

export const lesson1_3: Lesson = {
  id: '1.3',
  moduleId: 1,
  title: 'Struktura projektu Playwright',
  duration: '90 min',
  description: 'Poznaj profesjonalną organizację projektu testowego, konwencje nazewnictwa i najlepsze praktyki',
  order: 3,
  difficulty: 'beginner',
  tags: ['struktura', 'organizacja', 'page-object', 'naming', 'monorepo', 'git'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Zorganizować projekt testowy zgodnie z najlepszymi praktykami
- Stosować konwencje nazewnictwa
- Wybrać strategię organizacji testów
- Zarządzać danymi testowymi i konfiguracjami
- Przygotować projekt do współpracy zespołowej`,

    theory: `# 1.3: Struktura projektu Playwright

## Recommended folder structure

\`\`\`
project/
├── playwright.config.ts       # Główna konfiguracja
├── package.json
├── tsconfig.json
├── .gitignore
├── .env.example               # Szablon (bez sekretów!)
├── README.md
│
├── tests/                     # 🧪 Wszystkie testy
│   ├── e2e/                   # Testy end-to-end
│   │   ├── checkout/
│   │   │   └── checkout.spec.ts
│   │   ├── login/
│   │   │   └── login.spec.ts
│   │   └── products/
│   │       └── products.spec.ts
│   ├── api/                   # Testy API
│   │   └── users.api.spec.ts
│   ├── visual/                # Testy wizualne
│   │   └── homepage.visual.spec.ts
│   ├── smoke/                 # Testy dymne (krytyczne ścieżki)
│   │   └── critical-path.spec.ts
│   └── integration/           # Testy integracyjne
│       └── payment-flow.spec.ts
│
├── pages/                     # 📄 Page Object Models
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   └── CheckoutPage.ts
│
├── components/                # 🧩 Reusable UI components
│   ├── Header.component.ts
│   ├── Footer.component.ts
│   └── Modal.component.ts
│
├── fixtures/                  # 🔧 Custom fixtures
│   ├── auth.fixture.ts
│   ├── api.fixture.ts
│   └── test-data.fixture.ts
│
├── utils/                     # 🛠️ Helpers
│   ├── date.helper.ts
│   ├── random.helper.ts
│   └── api.helper.ts
│
├── test-data/                 # 📦 Test data
│   ├── users.json
│   ├── products.csv
│   └── mock-responses/
│
├── mocks/                     # 🎭 API mocks
│   └── handlers/
│       ├── auth.mock.ts
│       └── products.mock.ts
│
├── config/                    # ⚙️ Konfiguracje
│   ├── playwright.config.dev.ts
│   ├── playwright.config.staging.ts
│   └── playwright.config.prod.ts
│
├── auth/                      # 🔑 Authentication states
│   └── storage-state.json
│
└── .github/                   # 🔄 CI/CD
    └── workflows/
        └── playwright.yml
\`\`\`

## Naming conventions

| Element | Konwencja | Przykład |
|---------|-----------|----------|
| Pliki testowe | kebab-case + \`.spec.ts\` | \`login.spec.ts\` |
| Page Objects | PascalCase + \`Page.ts\` | \`LoginPage.ts\` |
| Komponenty | PascalCase + \`.component.ts\` | \`Header.component.ts\` |
| Fixtures | kebab-case + \`.fixture.ts\` | \`auth.fixture.ts\` |
| Helpers | kebab-case + \`.helper.ts\` | \`date.helper.ts\` |
| Klasy | PascalCase | \`LoginPage\` |
| Metody | camelCase | \`loginAsUser()\` |
| Stałe | UPPER_SNAKE_CASE | \`DEFAULT_TIMEOUT\` |
| Interfejsy | PascalCase (bez prefixu) | \`UserData\` |

## Organization strategies

### 1. By feature (rekomendowane)
\`\`\`
tests/e2e/
├── authentication/     # Wszystko związane z logowaniem
├── products/          # Wszystko związane z produktami
├── checkout/          # Wszystko związane z zamówieniami
└── user-profile/      # Wszystko związane z profilem
\`\`\`

### 2. By type
\`\`\`
tests/
├── ui/               # Testy interfejsu
├── api/              # Testy API
└── visual/           # Testy wizualne
\`\`\`

### 3. Hybrid (najlepsze z obu)
\`\`\`
tests/
├── e2e/feature-a/
├── e2e/feature-b/
├── api/
└── visual/
\`\`\`

## Test organization z tagami

\`\`\`typescript
test.describe('Authentication @auth @critical', () => {
  test('login with valid credentials @smoke', async ({ page }) => {
    // ...
  });

  test('login with invalid password @regression', async ({ page }) => {
    // ...
  });
  
  test.skip('oauth login @future', async ({ page }) => {
    // WIP - zostanie dodany później
  });
});
\`\`\`

Uruchamianie po tagach:
\`\`\`bash
npx playwright test --grep "@smoke"
npx playwright test --grep "@critical"
\`\`\`

## .gitignore dla Playwright

\`\`\`gitignore
node_modułes/
dist/
.env
.env.*
!.env.example

# Playwright artifacts
playwright-report/
test-results/
screenshots/
videos/
traces/
downloads/

# Auth states (chyba że testowe dane)
auth/storage-state.json

# IDE
.vscode/settings.json
.idea/
\`\`\`

## package.json scripts

\`\`\`json
{
  "scripts": {
    "test": "npx playwright test",
    "test:smoke": "npx playwright test --grep @smoke",
    "test:regression": "npx playwright test --grep @regression",
    "test:chromium": "npx playwright test --project=chromium",
    "test:headed": "npx playwright test --headed",
    "test:debug": "npx playwright test --debug",
    "test:ui": "npx playwright test --ui",
    "test:api": "npx playwright test tests/api/",
    "codegen": "npx playwright codegen",
    "report": "npx playwright show-report",
    "lint": "eslint tests/ pages/ utils/",
    "format": "prettier --write '**/*.ts'",
    "clean": "rm -rf playwright-report test-results"
  }
}
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Struktura projektu Playwright** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Poznaj profesjonalną organizację projektu testowego, konwencje nazewnictwa i najlepsze praktyki.

### Definicja i podstawy teoretyczne

W sensie inżynierskim omawiane zagadnienie jest sposobem ograniczania niepewności. Test nie jest jedynie skryptem, który „klika” albo „wysyła żądanie”; jest sformalizowaną hipotezą o zachowaniu systemu. Gdy hipoteza zostaje spełniona, zyskujemy uzasadnione zaufanie. Gdy zostaje obalona, otrzymujemy sygnał diagnostyczny, który powinien prowadzić do przyczyny problemu.

Dlatego każde rozwiązanie testowe powinno zawierać trzy warstwy:

1. **Warstwę intencji** – jasno sformułowane ryzyko lub wymaganie, które chcemy sprawdzić.
2. **Warstwę wykonania** – kod, dane i środowisko potrzebne do przeprowadzenia sprawdzenia.
3. **Warstwę obserwacji** – asercje, logi, raporty, zrzuty ekranu, ślady wykonania i metryki pozwalające zrozumieć wynik.

Dopiero połączenie tych trzech warstw tworzy test wartościowy. Sam kod bez intencji jest trudny w utrzymaniu; sama intencja bez obserwowalności nie pomaga w diagnozie; obserwowalność bez poprawnego scenariusza generuje szum.

### Stopniowanie złożoności

Na początku wystarcza proste sprawdzenie szczęśliwej ścieżki. Następnie należy dodać przypadki brzegowe, scenariusze negatywne i kontrolę zachowania w warunkach niepełnej dostępności zależności. W dojrzałym projekcie dochodzi jeszcze wymiar utrzymaniowy: koszt uruchomienia, stabilność w CI, czytelność raportu i zgodność z przyjętą strategią testów.

Dobry tester nie pyta wyłącznie: „czy potrafię to zautomatyzować?”. Pyta raczej: „na którym poziomie testu uzyskam najwięcej informacji przy najmniejszym koszcie utrzymania?”. Czasem odpowiedzią będzie test jednostkowy, czasem kontraktowy, czasem eksploracja manualna, a czasem pełny scenariusz end-to-end.

### Praktyczny przykład

Poniższy przykład pokazuje styl, do którego warto dążyć: nazwy opisują intencję, kroki porządkują narrację, a asercje weryfikują rezultat istotny z punktu widzenia użytkownika lub kontraktu systemu.

\`\`\`typescript
import { test, expect } from '@playwright/test';

test('Struktura projektu Playwright: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
  await test.step('Przygotowanie danych i kontekstu', async () => {
    testInfo.annotations.push({ type: 'risk', description: 'opis ryzyka biznesowego' });
  });

  await test.step('Wykonanie działania użytkownika', async () => {
    await page.goto('/');
  });

  await test.step('Weryfikacja rezultatu', async () => {
    await expect(page.getByRole('main')).toBeVisible();
  });
});
\`\`\`

Zwróć uwagę, że przykład nie próbuje ukryć znaczenia testu w przypadkowych helperach. Najpierw widzimy cel, potem działanie, a na końcu kryterium oceny. Taka struktura ułatwia code review i pozwala nowej osobie w zespole zrozumieć sens testu bez długiego śledzenia implementacji.

### Studium przypadku

Wyobraź sobie zespół rozwijający platformę sprzedażową. Po wdrożeniu nowej wersji aplikacji klienci zgłaszają, że część zamówień znika z widoku historii, choć płatność została pobrana. Zespół ma test end-to-end sprawdzający złożenie zamówienia, ale test kończy się na komunikacie „Dziękujemy za zakup”. Nie weryfikuje zapisu w bazie, zdarzenia wysłanego do kolejki ani spójności odpowiedzi API.

W takiej sytuacji test daje fałszywe poczucie bezpieczeństwa. Profesjonalne podejście polegałoby na rozbiciu ryzyka na kilka warstw: kontrakt API, integralność danych, zdarzenie domenowe, widoczność w interfejsie i obserwowalność przepływu. Dzięki temu awaria nie jest tajemniczym „flakiem”, lecz konkretną niezgodnością na jednym z poziomów systemu.

### Najlepsze praktyki

- Formułuj nazwy testów językiem domeny, nie językiem implementacji.
- Zaczynaj od ryzyka, a dopiero potem wybieraj narzędzie.
- Utrzymuj testy niezależne od kolejności wykonania i współdzielonego stanu.
- Zastępuj stałe opóźnienia oczekiwaniem na znaczący stan systemu.
- Dodawaj diagnostykę proporcjonalną do kosztu awarii: trace, logi, identyfikatory korelacyjne, załączniki i metryki.
- Uzgadniaj konwencje w zespole: nazewnictwo, strukturę katalogów, sposób przygotowania danych i kryteria review.

### Typowe pułapki

Najczęstszą pułapką jest utożsamienie automatyzacji z jakością. Automatyczny test może być szybki, elegancki i całkowicie bezużyteczny, jeżeli sprawdza niewłaściwe ryzyko. Drugą pułapką jest nadmierna abstrakcja: helpery i obiekty stron powinny upraszczać lekturę, a nie tworzyć labirynt zależności. Trzecią jest brak obserwowalności — test, który tylko informuje, że „coś nie działa”, nie jest narzędziem inżynierskim, lecz alarmem bez mapy.

### Powiązania z innymi zagadnieniami

Ten temat łączy się bezpośrednio z projektowaniem przypadków testowych, zarządzaniem danymi, architekturą frameworka, CI/CD oraz diagnostyką. W zależności od kontekstu może wymagać znajomości TypeScriptu, HTTP, SQL, kontenerów, kontraktów API albo narzędzi obserwowalności. Full stack tester nie musi być ekspertem od wszystkiego naraz, ale powinien rozumieć, gdzie przebiega granica odpowiedzialności każdego poziomu systemu.

### Podsumowanie

Kluczowa myśl tej lekcji jest prosta: wartościowy test to kontrolowany eksperyment. Ma cel, warunki, działanie, obserwację i wniosek. Jeżeli którykolwiek z tych elementów jest niejasny, test będzie trudny w utrzymaniu i mało pomocny przy awarii.

### Pytania kontrolne

1. Jakie ryzyko biznesowe lub techniczne jest najważniejsze w tym zagadnieniu?
2. Czy wybrany poziom testu jest najtańszym poziomem, który daje wiarygodną informację?
3. Jakie dane testowe są potrzebne i jak zostaną posprzątane?
4. Co zobaczy osoba analizująca awarię w CI?
5. Jak ten temat łączy się z API, bazą danych, infrastrukturą albo obserwowalnością?
`,

    codeExamples: [
      `// BasePage.ts - wzorzec Page Object Model
import { Page, Locator } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Wspólne metody dla wszystkich stron
  async navigate(path: string): Promise<void> {
    await this.page.goto(path);
    await this.page.waitForLoadState('networkidle');
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ 
      path: \`screenshots/\${name}-\${Date.now()}.png\`,
      fullPage: true 
    });
  }

  // Wspólny header/footer
  get header(): Locator {
    return this.page.locator('header');
  }

  get footer(): Locator {
    return this.page.locator('footer');
  }
}`,
      `// LoginPage.ts - dziedziczy BasePage
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Selektóry jako właściwości klasy
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    // Używamy data-testid (najlepsza praktyka!)
    this.emailInput = page.getByTestId('email-input');
    this.passwordInput = page.getByTestId('password-input');
    this.submitButton = page.getByTestId('login-submit');
    this.errorMessage = page.getByTestId('login-error');
  }

  async goto(): Promise<void> {
    await super.navigate('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }

  async expectLoginError(message: string): Promise<void> {
    await this.errorMessage.waitFor({ state: 'visible' });
    await expect(this.errorMessage).toContainText(message);
  }
}`,
      `// Przykład testu używającego Page Objects
import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { ProductsPage } from '@pages/ProductsPage';

test.describe('User Authentication @auth', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('successful login with valid credentials @smoke', async ({ page }) => {
    await loginPage.login('user@example.com', 'Password123');
    
    const productsPage = new ProductsPage(page);
    await expect(productsPage.title).toBeVisible();
  });

  test('failed login with invalid password', async () => {
    await loginPage.login('user@example.com', 'wrong');
    await loginPage.expectLoginError('Invalid credentials');
  });
});`,
    ],

    exercises: [
      {
        id: 'ex-1.3-1',
        title: 'Stwórz kompletną strukturę projektu',
        description: 'Utwórz wszystkie foldery i pliki zgodnie z rekomendowaną strukturą powyżej.',
        startingCode: `# Stwórz strukturę:
mkdir -p tests/{e2e,api,visual,smoke,integration}
mkdir -p pages components fixtures utils test-data mocks config auth
touch pages/BasePage.ts pages/LoginPage.ts`,
      },
      {
        id: 'ex-1.3-2',
        title: 'Zorganizuj 5 testów w logiczną hierarchię',
        description: 'Przenieś płasko zapisane testy do struktury feature-based z odpowiednimi folderami.',
      },
      {
        id: 'ex-1.3-3',
        title: 'Stwórz BasePage i LoginPage',
        description: 'Zaimplementuj wzorzec Page Object Model - stwórz klasę bazową i klasę logowania.',
        startingCode: `// BasePage.ts - zacznij tutaj
import { Page } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}
  // TODO: dodaj wspólne metody
}`,
      },
      {
        id: 'ex-1.3-4',
        title: 'Skonfiguruj .gitignore dla Playwright',
        description: 'Stwórz kompletny plik .gitignore który wykluczy node_modułes, artifacty testów i sekrety.',
      },
      {
        id: 'ex-1.3-5',
        title: 'Napisz package.json scripts dla różnych scenariuszy',
        description: 'Dodaj skrypty do uruchamiania testów z tagami, dla konkretnych przeglądarek, debugowania i generowania raportów.',
      },
    ],

    quiz: [
      {
        id: 'q1.3-1',
        question: 'Jaka jest różnica między folderem pages/ a components/?',
        options: [
          'Nie ma różnicy',
          'pages/ zawiera pełne strony (Page Object Models), components/ zawiera reusable UI components (header, footer, modal)',
          'components/ jest dla testów jednostkowych',
          'pages/ jest przestarzałe',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.3-2',
        question: 'Jaką konwencję nazewnictwa powinny mieć pliki testowe?',
        options: [
          'CamelCase: LoginTest.ts',
          'kebab-case: login.spec.ts',
          'PascalCase: Login.Spec.ts',
          'Dowolna konwencja',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.3-3',
        question: 'Co powinno być w .gitignore dla projektu Playwright?',
        options: [
          'Tylko node_modułes',
          'node_modułes, .env, playwright-report, test-results, screenshots, videos, traces, downloads',
          'Tylko .env',
          'Wszystko poza testami',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.3-4',
        question: 'Co to jest BasePage pattern?',
        options: [
          'Wzorzec gdzie wszystkie testy są na jednej stronie',
          'Klasa bazowa Page Object zawierająca wspólne metody dla wszystkich stron (nawigacja, screenshoty, header/footer)',
          'Nazwa pliku konfiguracyjnego',
          'Test który uruchamia się jako pierwszy',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.3-5',
        question: 'Jaka jest różnica między e2e/ a integration/?',
        options: [
          'To to samo',
          'e2e testuje cały przepływ użytkownika od początku do końca, integration testuje interakcję między konkretnymi komponentami/systemami',
          'e2e jest szybsze',
          'integration nie używa przeglądarki',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.3-6',
        question: 'Gdzie powinny być przechowywane authentication states?',
        options: [
          'W folderze tests/',
          'W folderze auth/ jako pliki JSON ze stanem cookies i localStorage',
          'W node_modułes',
          'W pliku .env',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.3-7',
        question: 'Co to są test tags (\`@smoke\`, \`@regression\`) i do czego służą?',
        options: [
          'Komentarze w kodzie',
          'Służą do kategoryzacji i filtrowania testów podczas uruchamiania (np. \`--grep @smoke\`)',
          'Nazwy plików testowych',
          'Zmienne środowiskowe',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.3-8',
        question: 'Gdzie powinny być trzymane API mocks?',
        options: [
          'W folderze tests/',
          'W folderze mocks/ z podfolderami dla różnych handlerów',
          'Bezpośrednio w testach',
          'W package.json',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.3-9',
        question: 'Jak zorganizować testy dla wielu środowisk (dev, staging, prod)?',
        options: [
          'Wszystko w jednym pliku konfiguracyjnym',
          'Używając osobnych plików konfiguracyjnych (playwright.config.dev.ts, playwright.config.staging.ts, playwright.config.prod.ts)',
          'W kodzie testów (if-else)',
          'Nie da się - trzeba mieć osobne projekty',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.3-10',
        question: 'Jaką konwencję stosuje się dla nazw klas Page Object?',
        options: [
          'CamelCase: loginPage',
          'PascalCase z sufiksem "Page": LoginPage',
          'Kebab-case: login-page',
          'Dowolną',
        ],
        correctAnswer: 1,
      },
    ],

    references: [
      {
        title: 'Page Object Models Guide',
        url: 'https://playwright.dev/docs/pom',
        description: 'Oficjalny przewodnik Playwright o Page Object Models',
      },
      {
        title: 'Playwright Test Organization',
        url: 'https://playwright.dev/docs/test-advanced',
        description: 'Zaawansowana organizacja testów',
      },
    ],

    tipsAndTricks: [
      '💡 Używaj \`data-testid\` zamiast klas CSS do selektorów - są odporne na zmiany stylowania.',
      '💡 Trzymaj BasePage lekkim - tylko metody używane przez większość stron.',
      '💡 W dużych projektach rozważ podział pages/ na podfoldery według funkcji.',
      '💡 Używaj \`test.describe\` do grupowania powiązanych testów - łatwiej je znaleźć i uruchomić.',
      '💡 Tagi testowe to tania i potężna funkcja - używaj ich od początku projektu.',
    ],

    commonMistakes: [
      {
        mistake: 'Wszystkie testy w jednym płaskim folderze',
        solution: 'Używaj struktury feature-based z podfolderami. Przy 50+ testach płaska struktura jest nieczytelna.',
      },
      {
        mistake: 'Mieszanie różnych typów testów (e2e, api, visual) w jednym folderze',
        solution: 'Rozdziel typy testów - mogą mieć różne konfigurację, timeouty i częstotliwość uruchamiania.',
      },
      {
        mistake: 'Brak BasePage - powielanie tego samego kodu w każdym Page Object',
        solution: 'Wydziel wspólne metody (nawigacja, screenshoty, wait-y) do klasy bazowej.',
      },
    ],
  },
};