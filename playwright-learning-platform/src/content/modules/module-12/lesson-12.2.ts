import type { Lesson } from "../../../renderer/types";

export const lesson12_2: Lesson = {
  "id": "12.2",
  "moduleId": 12,
  "title": "Zaawansowane wzorce POM",
  "duration": "105 min",
  "description": "Composition, Decorator, Strategy, Repository, Journey i świadomy dobór wzorca do problemu.",
  "order": 2,
  "difficulty": "advanced",
  "tags": [
    "best-practices",
    "patterns",
    "quality",
    "maintainability"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zastosować temat „Zaawansowane wzorce POM” w sposób świadomy: rozpoznajesz korzyści, ograniczenia, antywzorce i wpływ na utrzymywalność testów.",
    "theory": "# Zaawansowane wzorce POM\n\n## 1. Wzorzec ma rozwiązywać problem\n\nZaawansowane wzorce są użyteczne, gdy projekt urósł i proste Page Objecty nie wystarczają. Nie należy jednak wprowadzać wzorca tylko dlatego, że brzmi profesjonalnie. Każdy wzorzec powinien odpowiadać na konkretny ból: duplikację, złożony przepływ, wiele wariantów albo trudne zależności.\n\n## 2. Composition\n\nKompozycja jest często lepsza niż dziedziczenie. Strona może zawierać header, sidebar, tabelę i modal jako komponenty. Każdy komponent ma własną odpowiedzialność.\n\n## 3. Strategy i Journey\n\nStrategy pozwala wymieniać warianty zachowania, np. metody płatności. Journey opisuje długi proces biznesowy, np. zakup, ale powinien być używany oszczędnie, aby nie ukryć całego testu.\n\n## 4. Repository\n\nRepository w testach może ukrywać szczegóły dostępu do danych, np. DB/API. Używaj go wtedy, gdy test potrzebuje stanu, a nie chce znać technicznej ścieżki odczytu.\n\n## 5. Podsumowanie\n\nZaawansowane wzorce są narzędziami kontroli złożoności. Ich miarą sukcesu jest prostszy test i łatwiejszy refaktor.\n",
    "codeExamples": [
      "class CheckoutPage {\n  constructor(\n    readonly summary: OrderSummaryComponent,\n    readonly payment: PaymentComponent,\n  ) {}\n}\n",
      "interface PaymentStrategy { pay(): Promise<void>; }\nclass CardPayment implements PaymentStrategy { async pay() { /* ... */ } }\nclass BlikPayment implements PaymentStrategy { async pay() { /* ... */ } }\n"
    ],
    "exercises": [
      {
        "id": "ex-12-2-1",
        "title": "Audyt praktyki",
        "description": "Dla obszaru „Zaawansowane wzorce POM” przeanalizuj istniejący test i wskaż trzy usprawnienia."
      },
      {
        "id": "ex-12-2-2",
        "title": "Refaktor kontrolowany",
        "description": "Wykonaj mały refaktor testu, zachowując ten sam zakres asercji i poprawiając czytelność."
      },
      {
        "id": "ex-12-2-3",
        "title": "Standard zespołowy",
        "description": "Napisz krótki standard lub checklistę dotyczącą tej praktyki."
      },
      {
        "id": "ex-12-2-4",
        "title": "Antywzorzec",
        "description": "Opisz przykład antywzorca, jego krótkoterminową wygodę i długoterminowy koszt."
      },
      {
        "id": "ex-12-2-5",
        "title": "Metryka utrzymywalności",
        "description": "Zaproponuj metrykę lub obserwację, która pokaże, czy praktyka działa."
      },
      {
        "id": "ex-12-2-6",
        "title": "Code review",
        "description": "Przygotuj komentarz review, który jest konkretny, uprzejmy i prowadzi do lepszego rozwiązania."
      }
    ],
    "quiz": [
      {
        "id": "q12-2-1",
        "question": "Po co zespołowi dobre praktyki testowe?",
        "options": [
          "Aby zmniejszać koszt utrzymania i zwiększać wiarygodność testów",
          "Aby tworzyć więcej dokumentów",
          "Aby ukrywać błędy",
          "Aby zastąpić myślenie"
        ],
        "correctAnswer": 0,
        "explanation": "Dobre praktyki mają wspierać decyzje i utrzymywalność."
      },
      {
        "id": "q12-2-2",
        "question": "Czym jest antywzorzec?",
        "options": [
          "Rozwiązaniem pozornie wygodnym, które długoterminowo zwiększa koszt lub ryzyko",
          "Każdym wzorcem projektowym",
          "Każdym testem E2E",
          "Synonimem refaktoru"
        ],
        "correctAnswer": 0,
        "explanation": "Antywzorzec często działa na początku, ale szkodzi przy skali."
      },
      {
        "id": "q12-2-3",
        "question": "Co jest celem code review testów?",
        "options": [
          "Poprawa jakości informacji, stabilności i utrzymywalności",
          "Szukanie winnych",
          "Formatowanie dla sportu",
          "Zastąpienie CI"
        ],
        "correctAnswer": 0,
        "explanation": "Review testów powinno oceniać wartość, koszt i diagnostykę."
      },
      {
        "id": "q12-2-4",
        "question": "Kiedy refaktoryzować testy?",
        "options": [
          "Gdy duplikacja, kruchość lub brak czytelności zwiększa koszt zmian",
          "Nigdy",
          "Tylko gdy wszystkie testy są czerwone",
          "Bez uruchamiania suite"
        ],
        "correctAnswer": 0,
        "explanation": "Refaktor powinien odpowiadać na konkretny problem utrzymaniowy."
      },
      {
        "id": "q12-2-5",
        "question": "Co oznacza test independence?",
        "options": [
          "Test sam przygotowuje i sprząta potrzebny stan",
          "Test wymaga poprzedniego testu",
          "Test nie ma danych",
          "Test nie ma asercji"
        ],
        "correctAnswer": 0,
        "explanation": "Niezależność umożliwia równoległość i powtarzalność."
      },
      {
        "id": "q12-2-6",
        "question": "Co jest dobrą cechą standardu zespołowego?",
        "options": [
          "Jest krótki, praktyczny i egzekwowalny w review/CI",
          "Jest długi i nieczytany",
          "Nie ma właściciela",
          "Jest sprzeczny z praktyką"
        ],
        "correctAnswer": 0,
        "explanation": "Standard musi pomagać zespołowi w codziennej pracy."
      },
      {
        "id": "q12-2-7",
        "question": "Dlaczego ADR jest przydatny?",
        "options": [
          "Zapisuje kontekst, decyzję i konsekwencje ważnego wyboru",
          "Zastępuje testy",
          "Ukrywa dług techniczny",
          "Jest tylko dla managerów"
        ],
        "correctAnswer": 0,
        "explanation": "ADR zachowuje pamięć decyzji architektonicznej."
      },
      {
        "id": "q12-2-8",
        "question": "Najważniejsza zasada lekcji „Zaawansowane wzorce POM” to:",
        "options": [
          "Praktyki mają służyć jakości i utrzymaniu, nie być dekoracją procesu",
          "Najważniejsza jest liczba wzorców",
          "Każdy test ma być maksymalnie abstrakcyjny",
          "Standardy są zbędne"
        ],
        "correctAnswer": 0,
        "explanation": "Profesjonalizm polega na świadomym doborze praktyk do kontekstu."
      }
    ],
    "references": [
      {
        "title": "Playwright Best Practices",
        "url": "https://playwright.dev/docs/best-practices",
        "description": "Oficjalne dobre praktyki Playwright."
      },
      {
        "title": "Martin Fowler - Test Pyramid",
        "url": "https://martinfowler.com/articles/practical-test-pyramid.html",
        "description": "Praktyczne omówienie piramidy testów."
      },
      {
        "title": "Conventional Commits",
        "url": "https://www.conventionalcommits.org/",
        "description": "Standard opisywania commitów."
      },
      {
        "title": "Architecture Decision Records",
        "url": "https://adr.github.io/",
        "description": "Materiały o dokumentowaniu decyzji architektonicznych."
      }
    ],
    "tipsAndTricks": [
      "Dobra praktyka jest dobra tylko wtedy, gdy rozwiązuje realny problem w Twoim kontekście.",
      "Standardy zespołowe powinny zmniejszać tarcie, nie tworzyć rytuały bez wartości.",
      "Refaktoryzuj testy tak samo świadomie jak kod aplikacji: małymi krokami i z zachowaniem sensu asercji.",
      "Antywzorzec rozpoznasz po tym, że lokalnie daje wygodę, a zespołowo zwiększa koszt utrzymania."
    ],
    "commonMistakes": [
      {
        "mistake": "Ślepe kopiowanie wzorców",
        "solution": "Najpierw nazwij problem: duplikacja, złożoność, brak diagnostyki, sprzężenie albo koszt CI."
      },
      {
        "mistake": "Brak standardów review testów",
        "solution": "Ustal checklistę obejmującą ryzyko, dane, lokatory, asercje, diagnostykę i poziom testu."
      },
      {
        "mistake": "Refaktor bez testu zabezpieczającego",
        "solution": "Zmieniaj architekturę testów małymi krokami i uruchamiaj suite po każdej zmianie."
      },
      {
        "mistake": "Ignorowanie antywzorców, bo testy są zielone",
        "solution": "Zielony wynik nie oznacza utrzymywalności; oceniaj też koszt zmian i flaky rate."
      }
    ]
  }
};
