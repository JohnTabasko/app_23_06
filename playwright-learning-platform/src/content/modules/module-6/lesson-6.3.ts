import type { Lesson } from '../../../renderer/types';

export const lesson6_3: Lesson = {
  "id": "6.3",
  "moduleId": 6,
  "title": "Wzorzec komponentu",
  "duration": "105 min",
  "description": "Reusable komponenty UI: modal, tabela, header, paginacja i kompozycja ponad dziedziczenie.",
  "order": 3,
  "difficulty": "intermediate",
  "tags": [
    "pom",
    "page-object",
    "architecture",
    "playwright"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zastosować temat „Wzorzec komponentu” w architekturze testów Playwright, rozumiesz jego zalety, ograniczenia i typowe antywzorce.",
    "theory": "# Wzorzec komponentu\n\n## 1. Powtarzalne fragmenty UI\n\nWiele aplikacji ma komponenty występujące na wielu stronach: modal, tabela, menu, paginacja, header, toast. Umieszczanie ich metod w każdej stronie prowadzi do duplikacji. Komponent testowy opisuje fragment UI w konkretnym zakresie.\n\n## 2. Kompozycja\n\nStrona może składać się z komponentów. `OrdersPage` może mieć `table`, `filters`, `pagination`. Dzięki temu Page Object strony nie rośnie bez końca.\n\n## 3. Granice komponentu\n\nKomponent powinien znać swój root locator. Wszystkie lokatory wewnętrzne powinny być wyszukiwane względem root. To pozwala użyć kilku instancji tego samego komponentu na stronie.\n\n## 4. Podsumowanie\n\nKomponenty są naturalnym sposobem modelowania nowoczesnych interfejsów. Kompozycja zmniejsza rozmiar klas i poprawia ponowne użycie.\n",
    "codeExamples": [
      "export class ModalComponent {\n  constructor(private readonly root: Locator) {}\n\n  async confirm() { await this.root.getByRole('button', { name: 'Potwierdź' }).click(); }\n  async cancel() { await this.root.getByRole('button', { name: 'Anuluj' }).click(); }\n  async expectVisible() { await expect(this.root).toBeVisible(); }\n}\n",
      "export class OrdersPage {\n  readonly deleteModal: ModalComponent;\n  constructor(private readonly page: Page) {\n    this.deleteModal = new ModalComponent(page.getByRole('dialog', { name: 'Usuń zamówienie' }));\n  }\n}\n"
    ],
    "exercises": [
      {
        "id": "ex-6-3-1",
        "title": "Projekt klasy",
        "description": "Zaprojektuj Page Object lub komponent dla tematu „Wzorzec komponentu”, wskazując odpowiedzialności publiczne i prywatne."
      },
      {
        "id": "ex-6-3-2",
        "title": "Refaktor testu",
        "description": "Przepisz test używający surowych lokatorów na test korzystający z POM/komponentów."
      },
      {
        "id": "ex-6-3-3",
        "title": "Granice asercji",
        "description": "Zdecyduj, które oczekiwania zostają w teście, a które mogą trafić do metody domenowej."
      },
      {
        "id": "ex-6-3-4",
        "title": "Kompozycja",
        "description": "Wydziel powtarzalny fragment UI do komponentu i użyj go w dwóch stronach."
      },
      {
        "id": "ex-6-3-5",
        "title": "Fixture",
        "description": "Dostarcz Page Object przez fixture Playwright i usuń ręczne `new` z testu."
      },
      {
        "id": "ex-6-3-6",
        "title": "Audyt antywzorców",
        "description": "Wskaż trzy symptomy God Object, tight coupling albo fragile selectors i zaproponuj poprawki."
      }
    ],
    "quiz": [
      {
        "id": "q6-3-1",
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
        "id": "q6-3-2",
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
        "id": "q6-3-3",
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
        "id": "q6-3-4",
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
        "id": "q6-3-5",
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
        "id": "q6-3-6",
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
        "id": "q6-3-7",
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
        "id": "q6-3-8",
        "question": "Najważniejsza zasada lekcji „Wzorzec komponentu” to:",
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
