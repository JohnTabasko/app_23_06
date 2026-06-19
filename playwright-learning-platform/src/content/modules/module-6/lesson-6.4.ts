import type { Lesson } from '../../../renderer/types';

export const lesson6_4: Lesson = {
  "id": "6.4",
  "moduleId": 6,
  "title": "Zaawansowane wzorce POM",
  "duration": "105 min",
  "description": "Page Factory, Fluent API, Journey Pattern, Facade, Strategy, Builder i Dependency Injection.",
  "order": 4,
  "difficulty": "intermediate",
  "tags": [
    "pom",
    "page-object",
    "architecture",
    "playwright"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zastosować temat „Zaawansowane wzorce POM” w architekturze testów Playwright, rozumiesz jego zalety, ograniczenia i typowe antywzorce.",
    "theory": "# Zaawansowane wzorce POM\n\n## 1. Wzorce jako odpowiedź na złożoność\n\nGdy projekt rośnie, proste Page Objecty mogą nie wystarczyć. Pojawiają się długie przepływy, wiele ról, konfiguracji i wariantów. Wtedy można sięgnąć po wzorce: Factory, Journey, Facade, Strategy, Builder. Każdy powinien rozwiązywać konkretny problem, nie być ozdobą architektury.\n\n## 2. Journey Pattern\n\nJourney opisuje długi przepływ biznesowy, np. zakup. Ukrywa szczegóły przechodzenia przez kilka stron, ale test nadal powinien jasno mówić, jaki proces sprawdza.\n\n## 3. Facade i Strategy\n\nFacade upraszcza złożony zestaw operacji, np. administracyjnych. Strategy pozwala wymieniać warianty, np. płatność kartą, przelewem i BLIK.\n\n## 4. Builder\n\nBuilder jest szczególnie użyteczny dla danych testowych. Pozwala tworzyć użytkowników, produkty i zamówienia z czytelnymi nadpisaniami.\n\n## 5. Podsumowanie\n\nZaawansowane wzorce mają sens dopiero wtedy, gdy redukują realną złożoność. Nie wprowadzaj ich na zapas.\n",
    "codeExamples": [
      "export class PurchaseJourney {\n  constructor(private readonly pages: { product: ProductPage; cart: CartPage; checkout: CheckoutPage }) {}\n\n  async buyProduct(name: string) {\n    await this.pages.product.open(name);\n    await this.pages.product.addToCart();\n    await this.pages.cart.proceedToCheckout();\n    await this.pages.checkout.payByCard();\n  }\n}\n",
      "class UserBuilder {\n  private user = { role: 'customer', active: true };\n  withRole(role: string) { this.user.role = role; return this; }\n  inactive() { this.user.active = false; return this; }\n  build() { return { ...this.user, email: `qa-${Date.now()}@example.test` }; }\n}\n"
    ],
    "exercises": [
      {
        "id": "ex-6-4-1",
        "title": "Projekt klasy",
        "description": "Zaprojektuj Page Object lub komponent dla tematu „Zaawansowane wzorce POM”, wskazując odpowiedzialności publiczne i prywatne."
      },
      {
        "id": "ex-6-4-2",
        "title": "Refaktor testu",
        "description": "Przepisz test używający surowych lokatorów na test korzystający z POM/komponentów."
      },
      {
        "id": "ex-6-4-3",
        "title": "Granice asercji",
        "description": "Zdecyduj, które oczekiwania zostają w teście, a które mogą trafić do metody domenowej."
      },
      {
        "id": "ex-6-4-4",
        "title": "Kompozycja",
        "description": "Wydziel powtarzalny fragment UI do komponentu i użyj go w dwóch stronach."
      },
      {
        "id": "ex-6-4-5",
        "title": "Fixture",
        "description": "Dostarcz Page Object przez fixture Playwright i usuń ręczne `new` z testu."
      },
      {
        "id": "ex-6-4-6",
        "title": "Audyt antywzorców",
        "description": "Wskaż trzy symptomy God Object, tight coupling albo fragile selectors i zaproponuj poprawki."
      }
    ],
    "quiz": [
      {
        "id": "q6-4-1",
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
        "id": "q6-4-2",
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
        "id": "q6-4-3",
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
        "id": "q6-4-4",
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
        "id": "q6-4-5",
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
        "id": "q6-4-6",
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
        "id": "q6-4-7",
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
        "id": "q6-4-8",
        "question": "Najważniejsza zasada lekcji „Zaawansowane wzorce POM” to:",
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
