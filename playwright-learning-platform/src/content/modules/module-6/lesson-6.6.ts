import type { Lesson } from '../../../renderer/types';

export const lesson6_6: Lesson = {
  "id": "6.6",
  "moduleId": 6,
  "title": "POM z Fixtures",
  "duration": "105 min",
  "description": "PageObject jako fixture, Application fixture, auto-fixtures, worker-scoped fixtures i migracja z ręcznego new PageObject().",
  "order": 6,
  "difficulty": "intermediate",
  "tags": [
    "pom",
    "page-object",
    "architecture",
    "playwright"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zastosować temat „POM z Fixtures” w architekturze testów Playwright, rozumiesz jego zalety, ograniczenia i typowe antywzorce.",
    "theory": "# POM z Fixtures\n\n## 1. Naturalne połączenie\n\nPlaywright fixtures i POM świetnie się uzupełniają. Fixture przygotowuje zależności, Page Object opisuje zachowanie strony. Dzięki temu test otrzymuje gotowe obiekty przez parametry, zamiast samodzielnie tworzyć je w każdym scenariuszu.\n\n## 2. Page fixtures\n\nNajprostsze podejście to fixture dla konkretnej strony: `loginPage`, `ordersPage`, `checkoutPage`. Test staje się krótszy, a sposób tworzenia obiektów jest centralny.\n\n## 3. Application fixture\n\nW większych projektach można dostarczyć obiekt `app`, który grupuje strony i komponenty. Trzeba uważać, aby nie stworzyć kolejnego God Object. `app.checkout`, `app.orders`, `app.admin` mogą być czytelne, jeśli mają jasne granice.\n\n## 4. Worker-scoped fixtures\n\nDla drogich zasobów, np. kont testowych lub serwera, można użyć worker-scoped fixtures. Muszą być bezpieczne dla równoległości.\n\n## 5. Podsumowanie\n\nPOM z fixtures zmniejsza powtarzalność i porządkuje dependency injection. Warunkiem sukcesu jest prostota i jawny cleanup.\n",
    "codeExamples": [
      "import { test as base } from '@playwright/test';\nimport { LoginPage } from '../pages/LoginPage';\n\ntype Fixtures = { loginPage: LoginPage };\n\nexport const test = base.extend<Fixtures>({\n  loginPage: async ({ page }, use) => {\n    await use(new LoginPage(page));\n  },\n});\n",
      "test('użytkownik widzi błąd logowania', async ({ loginPage }) => {\n  await loginPage.goto();\n  await loginPage.login('qa@example.test', 'wrong');\n  await loginPage.expectLoginError('Nieprawidłowe dane');\n});\n"
    ],
    "exercises": [
      {
        "id": "ex-6-6-1",
        "title": "Projekt klasy",
        "description": "Zaprojektuj Page Object lub komponent dla tematu „POM z Fixtures”, wskazując odpowiedzialności publiczne i prywatne."
      },
      {
        "id": "ex-6-6-2",
        "title": "Refaktor testu",
        "description": "Przepisz test używający surowych lokatorów na test korzystający z POM/komponentów."
      },
      {
        "id": "ex-6-6-3",
        "title": "Granice asercji",
        "description": "Zdecyduj, które oczekiwania zostają w teście, a które mogą trafić do metody domenowej."
      },
      {
        "id": "ex-6-6-4",
        "title": "Kompozycja",
        "description": "Wydziel powtarzalny fragment UI do komponentu i użyj go w dwóch stronach."
      },
      {
        "id": "ex-6-6-5",
        "title": "Fixture",
        "description": "Dostarcz Page Object przez fixture Playwright i usuń ręczne `new` z testu."
      },
      {
        "id": "ex-6-6-6",
        "title": "Audyt antywzorców",
        "description": "Wskaż trzy symptomy God Object, tight coupling albo fragile selectors i zaproponuj poprawki."
      }
    ],
    "quiz": [
      {
        "id": "q6-6-1",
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
        "id": "q6-6-2",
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
        "id": "q6-6-3",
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
        "id": "q6-6-4",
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
        "id": "q6-6-5",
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
        "id": "q6-6-6",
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
        "id": "q6-6-7",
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
        "id": "q6-6-8",
        "question": "Najważniejsza zasada lekcji „POM z Fixtures” to:",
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
