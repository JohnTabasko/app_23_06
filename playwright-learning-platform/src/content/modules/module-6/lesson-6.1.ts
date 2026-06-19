import type { Lesson } from '../../../renderer/types';

export const lesson6_1: Lesson = {
  "id": "6.1",
  "moduleId": 6,
  "title": "Page Object Model — fundamenty",
  "duration": "105 min",
  "description": "Enkapsulacja lokatorów, akcje strony, odczyty stanu, granice asercji i czytelność testów.",
  "order": 1,
  "difficulty": "intermediate",
  "tags": [
    "pom",
    "page-object",
    "architecture",
    "playwright"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zastosować temat „Page Object Model — fundamenty” w architekturze testów Playwright, rozumiesz jego zalety, ograniczenia i typowe antywzorce.",
    "theory": "# Page Object Model — fundamenty\n\n## 1. Sens wzorca\n\nPage Object Model powstał jako odpowiedź na powtarzające się, kruche testy UI. Jeśli każdy test sam wyszukuje pola logowania, klika przyciski i zna strukturę DOM, każda zmiana interfejsu wymaga poprawek w wielu miejscach. Page Object centralizuje wiedzę o stronie i wystawia testom czytelne operacje.\n\n## 2. Co powinien ukrywać Page Object?\n\nPOM powinien ukrywać lokatory, techniczne szczegóły interakcji i drobne sekwencje UI. Nie powinien ukrywać intencji testu. Test ma nadal mówić: użytkownik loguje się, dodaje produkt, składa zamówienie, widzi błąd walidacji.\n\n## 3. Akcje, odczyty i oczekiwania\n\nWarto rozdzielać metody akcji (`login`, `submit`, `open`) od metod odczytu (`errorMessage`, `orderStatus`) i od metod oczekiwań (`expectLoginError`). Dzięki temu wiadomo, czy metoda tylko wykonuje operację, czy również weryfikuje rezultat.\n\n## 4. Case study: LoginPage\n\nLogowanie jest dobrym pierwszym Page Objectem: ma pola, przycisk, komunikaty błędów i wynik. Test nie powinien znać selektorów inputów; powinien korzystać z języka domeny.\n\n## 5. Podsumowanie\n\nPOM ma zwiększać utrzymywalność i czytelność. Jeżeli po wprowadzeniu Page Object test jest trudniejszy do zrozumienia, abstrakcja poszła w złym kierunku.\n",
    "codeExamples": [
      "import { expect, type Locator, type Page } from '@playwright/test';\n\nexport class LoginPage {\n  private readonly email: Locator;\n  private readonly password: Locator;\n  private readonly submit: Locator;\n  private readonly error: Locator;\n\n  constructor(private readonly page: Page) {\n    this.email = page.getByLabel('Adres e-mail');\n    this.password = page.getByLabel('Hasło');\n    this.submit = page.getByRole('button', { name: 'Zaloguj' });\n    this.error = page.getByRole('alert');\n  }\n\n  async goto() { await this.page.goto('/login'); }\n  async login(email: string, password: string) {\n    await this.email.fill(email);\n    await this.password.fill(password);\n    await this.submit.click();\n  }\n  async expectLoginError(message: string) {\n    await expect(this.error).toContainText(message);\n  }\n}\n",
      "test('użytkownik bez poprawnego hasła widzi błąd', async ({ page }) => {\n  const loginPage = new LoginPage(page);\n  await loginPage.goto();\n  await loginPage.login('qa@example.test', 'wrong');\n  await loginPage.expectLoginError('Nieprawidłowe dane logowania');\n});\n"
    ],
    "exercises": [
      {
        "id": "ex-6-1-1",
        "title": "Projekt klasy",
        "description": "Zaprojektuj Page Object lub komponent dla tematu „Page Object Model — fundamenty”, wskazując odpowiedzialności publiczne i prywatne."
      },
      {
        "id": "ex-6-1-2",
        "title": "Refaktor testu",
        "description": "Przepisz test używający surowych lokatorów na test korzystający z POM/komponentów."
      },
      {
        "id": "ex-6-1-3",
        "title": "Granice asercji",
        "description": "Zdecyduj, które oczekiwania zostają w teście, a które mogą trafić do metody domenowej."
      },
      {
        "id": "ex-6-1-4",
        "title": "Kompozycja",
        "description": "Wydziel powtarzalny fragment UI do komponentu i użyj go w dwóch stronach."
      },
      {
        "id": "ex-6-1-5",
        "title": "Fixture",
        "description": "Dostarcz Page Object przez fixture Playwright i usuń ręczne `new` z testu."
      },
      {
        "id": "ex-6-1-6",
        "title": "Audyt antywzorców",
        "description": "Wskaż trzy symptomy God Object, tight coupling albo fragile selectors i zaproponuj poprawki."
      }
    ],
    "quiz": [
      {
        "id": "q6-1-1",
        "question": "Po co stosować Page Object Model?",
        "options": [
          "Aby oddzielić intencję testu od szczegółów interfejsu",
          "Aby ukryć wszystkie asercje",
          "Aby pisać więcej klas bez celu",
          "Aby zastąpić test runner"
        ],
        "correctAnswer": 0,
        "explanation": "POM zwiększa utrzymywalność, gdy izoluje selektory i akcje strony."
      },
      {
        "id": "q6-1-2",
        "question": "Co jest objawem God Page Object?",
        "options": [
          "Jedna klasa obsługuje zbyt wiele niezależnych obszarów strony",
          "Ma czytelną nazwę",
          "Używa kompozycji",
          "Ma mało metod"
        ],
        "correctAnswer": 0,
        "explanation": "Zbyt duża klasa staje się trudna w review i refaktorze."
      },
      {
        "id": "q6-1-3",
        "question": "Kiedy komponent jest lepszy niż dziedziczenie?",
        "options": [
          "Gdy ten sam fragment UI występuje na wielu stronach",
          "Gdy chcemy ukryć błąd",
          "Nigdy",
          "Tylko w API"
        ],
        "correctAnswer": 0,
        "explanation": "Kompozycja dobrze modeluje powtarzalne części interfejsu."
      },
      {
        "id": "q6-1-4",
        "question": "Co powinien zawierać BasePage?",
        "options": [
          "Mały zestaw wspólnych, naprawdę uniwersalnych operacji",
          "Całą logikę aplikacji",
          "Wszystkie asercje biznesowe",
          "Każdy selektor z projektu"
        ],
        "correctAnswer": 0,
        "explanation": "BasePage powinien być stabilnym fundamentem, nie workiem na wszystko."
      },
      {
        "id": "q6-1-5",
        "question": "Dlaczego fixtures pasują do POM?",
        "options": [
          "Dostarczają gotowe zależności i upraszczają setup testów",
          "Zastępują lokatory",
          "Usuwają potrzebę Page Objectów",
          "Działają tylko w unit testach"
        ],
        "correctAnswer": 0,
        "explanation": "Fixture może tworzyć i wstrzykiwać Page Objecty oraz dane."
      },
      {
        "id": "q6-1-6",
        "question": "Co jest antywzorcem w metodzie login()?",
        "options": [
          "Ukrywanie wielu niejawnych asercji i przekierowań bez nazwy",
          "Wypełnienie pól i kliknięcie submit",
          "Czytelne parametry",
          "Stabilne lokatory"
        ],
        "correctAnswer": 0,
        "explanation": "Metoda powinna jasno komunikować, czy tylko wykonuje akcję, czy też weryfikuje wynik."
      },
      {
        "id": "q6-1-7",
        "question": "Jak ograniczyć fragile selectors w POM?",
        "options": [
          "Używać getByRole/getByLabel/getByTestId i centralizować lokatory",
          "Używać nth-child wszędzie",
          "Kopiować XPath z DevTools",
          "Nie robić review"
        ],
        "correctAnswer": 0,
        "explanation": "Stabilne lokatory i enkapsulacja zmniejszają koszt zmian UI."
      },
      {
        "id": "q6-1-8",
        "question": "Najważniejsza zasada lekcji „Page Object Model — fundamenty” to:",
        "options": [
          "Abstrakcja ma zwiększać czytelność i utrzymywalność, nie ukrywać sens testu",
          "Im więcej klas, tym lepiej",
          "POM zastępuje strategię testów",
          "Każdy test musi być fluent"
        ],
        "correctAnswer": 0,
        "explanation": "POM jest narzędziem, nie celem samym w sobie."
      }
    ],
    "references": [
      {
        "title": "Playwright Page Object Models",
        "url": "https://playwright.dev/docs/pom",
        "description": "Oficjalny przewodnik po Page Object Model w Playwright."
      },
      {
        "title": "Martin Fowler - Page Object",
        "url": "https://martinfowler.com/bliki/PageObject.html",
        "description": "Klasyczny tekst opisujący sens i granice wzorca Page Object."
      },
      {
        "title": "Playwright Fixtures",
        "url": "https://playwright.dev/docs/test-fixtures",
        "description": "Dokumentacja fixtures i dependency injection w Playwright Test."
      },
      {
        "title": "Clean Code TypeScript",
        "url": "https://github.com/labs42io/clean-code-typescript",
        "description": "Praktyczne zasady czystego kodu w TypeScript, przydatne w architekturze testów."
      }
    ],
    "tipsAndTricks": [
      "Page Object ma ukrywać szczegóły interfejsu, ale nie sens scenariusza biznesowego.",
      "Nie wkładaj do POM każdej asercji — akcje, odczyty i oczekiwania domenowe rozdzielaj świadomie.",
      "Kompozycja komponentów często jest lepsza niż głęboka hierarchia dziedziczenia.",
      "Page Object i fixtures powinny współpracować: fixture dostarcza gotowy kontekst, POM opisuje zachowanie strony."
    ],
    "commonMistakes": [
      {
        "mistake": "God Page Object",
        "solution": "Podziel dużą klasę na stronę, komponenty i wyspecjalizowane helpery domenowe."
      },
      {
        "mistake": "Publiczne lokatory używane bezpośrednio w testach",
        "solution": "Udostępniaj metody lub czytelne gettery opisujące intencję, nie surową strukturę DOM."
      },
      {
        "mistake": "Asercje ukryte w metodach akcji",
        "solution": "Oddziel akcję od weryfikacji albo nazwij metodę jednoznacznie, np. expectLoginError."
      },
      {
        "mistake": "Dziedziczenie BasePage z dziesiątkami metod",
        "solution": "BasePage utrzymuj mały; resztę przenieś do komponentów, usług lub kompozycji."
      }
    ]
  }
};
