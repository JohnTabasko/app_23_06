import type { Lesson } from "../../../renderer/types";

export const lesson19_2: Lesson = {
  "id": "19.2",
  "moduleId": 19,
  "title": "Mocki, stuby, fakes i spies",
  "duration": "135 min",
  "description": "Dublerzy testowi, izolowanie zależności, mockowanie z umiarem, testowanie efektów ubocznych i granice wiarygodności testów izolowanych.",
  "order": 2,
  "difficulty": "intermediate",
  "tags": [
    "mocks",
    "stubs",
    "fakes",
    "spies",
    "test-doubles",
    "isolation"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz różnice między typami dublerów testowych, potrafisz izolować zależności bez utraty sensu testu oraz wiesz, kiedy mock pomaga, a kiedy czyni test mniej wiarygodnym.",
    "theory": "# Mocki, stuby, fakes i spies\n\n## 1. Po co używać dublerów testowych?\n\nTest jednostkowy powinien koncentrować się na konkretnej jednostce zachowania. Jeżeli funkcja wysyła e-mail, zapisuje do bazy i wywołuje płatność, nie zawsze chcemy uruchamiać wszystkie te zależności. Dubler testowy zastępuje prawdziwy komponent kontrolowaną wersją, dzięki czemu test jest szybszy, deterministyczny i bezpieczny.\n\nJednocześnie każdy dubler oddala test od rzeczywistości. Jeżeli zamockujemy zbyt wiele, możemy udowodnić jedynie, że nasz kod współpracuje z naszym wyobrażeniem zależności. Dlatego mockowanie wymaga umiaru.\n\n## 2. Słownik dublerów\n\n- **Dummy** — obiekt przekazywany tylko dlatego, że sygnatura go wymaga; test go nie używa.\n- **Stub** — zwraca przygotowane odpowiedzi.\n- **Fake** — działająca, uproszczona implementacja, np. repozytorium w pamięci.\n- **Spy** — rejestruje wywołania, aby można było je sprawdzić.\n- **Mock** — obiekt z oczekiwaniami dotyczącymi interakcji.\n\nW codziennym języku zespoły często mówią „mock” na wszystko. Warto jednak znać różnice, bo pomagają dobrać właściwe narzędzie.\n\n## 3. Izolacja a wiarygodność\n\nIzolacja zwiększa szybkość i precyzję, ale zmniejsza realizm. Test z fake repozytorium może świetnie sprawdzać logikę serwisu, lecz nie wykryje błędu w SQL. Test z mockiem klienta płatności nie wykryje zmiany kontraktu API dostawcy. Dlatego testy izolowane muszą współistnieć z integracyjnymi i kontraktowymi.\n\n## 4. Kiedy mockować?\n\nMockowanie jest dobrym wyborem, gdy zależność jest wolna, niedeterministyczna, kosztowna, zewnętrzna albo niebezpieczna. Przykłady: bramka płatnicza, wysyłka SMS, usługa e-mail, losowy generator, zegar systemowy, API partnera.\n\nNie warto mockować wszystkiego automatycznie. Jeżeli zależność jest prostą funkcją domenową, lepiej przetestować ją razem z używającym ją kodem albo napisać osobny test jednostkowy.\n\n## 5. Testowanie interakcji\n\nSpy i mock są przydatne, gdy istotą zachowania jest interakcja: czy wysłano e-mail, czy opublikowano zdarzenie, czy zapisano audyt. Trzeba jednak uważać, aby nie testować przypadkowej kolejności prywatnych wywołań.\n\nPytanie brzmi: czy ta interakcja jest częścią kontraktu zachowania? Jeżeli tak — warto ją sprawdzić. Jeżeli nie — asercja na wywołanie stanie się kruchym szczegółem implementacji.\n\n## 6. Case study: płatność i e-mail\n\nPo udanej płatności system ma zapisać zamówienie jako opłacone i wysłać e-mail. Test jednostkowy serwisu może użyć fake repozytorium i spy dla mailera. Nie uruchamia prawdziwej poczty, ale sprawdza, że domenowe zdarzenie skutkuje komunikacją z mailerem. Osobny test integracyjny powinien sprawdzić, czy adapter mailera poprawnie komunikuje się z dostawcą albo sandboxem.\n\n## 7. Podsumowanie\n\nDublerzy testowi są narzędziami kontroli granic. Pozwalają pisać szybkie testy, ale wymagają świadomości, co tracimy przez izolację. Profesjonalny tester nie pyta „czy mockować?”, lecz „jakie ryzyko chcę odizolować i gdzie sprawdzę prawdziwą integrację?”.\n\n## Pytania kontrolne\n\n1. Czym różni się fake od stubu?\n2. Kiedy spy jest właściwym narzędziem?\n3. Jakie ryzyko niesie nadmierne mockowanie?\n4. Które zależności warto mockować w testach unit?\n5. Gdzie sprawdzić prawdziwy kontrakt z usługą zewnętrzną?\n",
    "codeExamples": [
      "import { expect, it, vi } from 'vitest';\n\ninterface Mailer {\n  sendPaymentConfirmation(email: string, orderId: string): Promise<void>;\n}\n\nclass FakeOrderRepository {\n  private statuses = new Map<string, string>();\n  async markAsPaid(orderId: string) { this.statuses.set(orderId, 'paid'); }\n  async status(orderId: string) { return this.statuses.get(orderId); }\n}\n\nit('marks order as paid and sends confirmation', async () => {\n  const repo = new FakeOrderRepository();\n  const mailer: Mailer = { sendPaymentConfirmation: vi.fn().mockResolvedValue(undefined) };\n\n  await completePayment({ repo, mailer }, { orderId: 'ord-1', email: 'a@example.test' });\n\n  expect(await repo.status('ord-1')).toBe('paid');\n  expect(mailer.sendPaymentConfirmation).toHaveBeenCalledWith('a@example.test', 'ord-1');\n});\n",
      "// Antywzorzec: test kruchej implementacji.\nexpect(repository.beginTransaction).toHaveBeenCalledBefore(repository.save);\n\n// Lepsze pytanie: czy rezultat domenowy jest poprawny?\nexpect(await repository.findOrder(orderId)).toMatchObject({ status: 'paid' });\n"
    ],
    "exercises": [
      {
        "id": "ex-19-2-1",
        "title": "Słownik dublerów",
        "description": "Dla pięciu przykładów wskaż, czy użyć dummy, stub, fake, spy czy mock."
      },
      {
        "id": "ex-19-2-2",
        "title": "Fake repozytorium",
        "description": "Zaimplementuj fake repozytorium w pamięci dla zamówień i użyj go w teście serwisu."
      },
      {
        "id": "ex-19-2-3",
        "title": "Spy mailera",
        "description": "Sprawdź, czy po zdarzeniu domenowym wysłano e-mail, nie uruchamiając prawdziwej poczty."
      },
      {
        "id": "ex-19-2-4",
        "title": "Granice mockowania",
        "description": "Wskaż, które zależności w module płatności mockować, a które testować integracyjnie."
      },
      {
        "id": "ex-19-2-5",
        "title": "Refaktor kruchego testu",
        "description": "Przepisz test sprawdzający prywatną kolejność wywołań na test rezultatu domenowego."
      },
      {
        "id": "ex-19-2-6",
        "title": "Kontrakt po mocku",
        "description": "Zaprojektuj test kontraktowy, który uzupełni test jednostkowy z mockiem klienta API."
      }
    ],
    "quiz": [
      {
        "id": "q19-2-1",
        "question": "Czym jest stub?",
        "options": [
          "Dubler zwracający przygotowane odpowiedzi",
          "Pełna baza produkcyjna",
          "Raport coverage",
          "Test E2E"
        ],
        "correctAnswer": 0,
        "explanation": "Stub kontroluje odpowiedź zależności."
      },
      {
        "id": "q19-2-2",
        "question": "Czym jest fake?",
        "options": [
          "Uproszczoną działającą implementacją",
          "Losowym stringiem",
          "Prawdziwą usługą produkcyjną",
          "Typem CSS"
        ],
        "correctAnswer": 0,
        "explanation": "Fake działa, ale jest uproszczony, np. repozytorium w pamięci."
      },
      {
        "id": "q19-2-3",
        "question": "Kiedy spy jest użyteczny?",
        "options": [
          "Gdy chcemy sprawdzić istotną interakcję",
          "Do pomiaru p95",
          "Do migracji bazy",
          "Do generowania PDF"
        ],
        "correctAnswer": 0,
        "explanation": "Spy rejestruje wywołania zależności."
      },
      {
        "id": "q19-2-4",
        "question": "Jakie ryzyko niesie nadmierne mockowanie?",
        "options": [
          "Testujemy wyobrażenie zależności zamiast realnej integracji",
          "Testy zawsze stają się wolniejsze",
          "Nie da się pisać asercji",
          "TypeScript przestaje działać"
        ],
        "correctAnswer": 0,
        "explanation": "Mock może rozminąć się z prawdziwym kontraktem."
      },
      {
        "id": "q19-2-5",
        "question": "Którą zależność najczęściej warto mockować w unit testach?",
        "options": [
          "Zewnętrzną bramkę płatności",
          "Prostą funkcję sumującą",
          "Stałą matematyczną",
          "Typ TypeScript"
        ],
        "correctAnswer": 0,
        "explanation": "Zależności zewnętrzne są wolne, kosztowne i niedeterministyczne."
      },
      {
        "id": "q19-2-6",
        "question": "Co powinno uzupełniać testy z mockami API?",
        "options": [
          "Testy kontraktowe lub integracyjne",
          "Więcej waitForTimeout",
          "Usunięcie asercji",
          "Wyłącznie screenshoty"
        ],
        "correctAnswer": 0,
        "explanation": "Trzeba gdzieś sprawdzić prawdziwy kontrakt komunikacji."
      },
      {
        "id": "q19-2-7",
        "question": "Co jest lepsze niż asercja na prywatną kolejność wywołań?",
        "options": [
          "Asercja na rezultat domenowy",
          "Brak testu",
          "Losowy sleep",
          "Zmiana nazwy pliku"
        ],
        "correctAnswer": 0,
        "explanation": "Rezultat jest stabilniejszym kontraktem niż szczegóły implementacji."
      },
      {
        "id": "q19-2-8",
        "question": "Jaki jest cel dublera testowego?",
        "options": [
          "Kontrolowana zamiana zależności w teście",
          "Zastąpienie całej strategii testów",
          "Ukrywanie błędów",
          "Usunięcie TypeScriptu"
        ],
        "correctAnswer": 0,
        "explanation": "Dubler pozwala izolować jednostkę i kontrolować warunki testu."
      }
    ],
    "references": [
      {
        "title": "Vitest Guide",
        "url": "https://vitest.dev/guide/",
        "description": "Dokumentacja nowoczesnego runnera testów jednostkowych dla ekosystemu Vite."
      },
      {
        "title": "Jest Documentation",
        "url": "https://jestjs.io/docs/getting-started",
        "description": "Klasyczne narzędzie testowe, którego pojęcia są nadal powszechne w projektach JavaScript/TypeScript."
      },
      {
        "title": "Testing Library Documentation",
        "url": "https://testing-library.com/docs/",
        "description": "Podejście do testowania komponentów przez zachowanie użytkownika, a nie szczegóły implementacji."
      },
      {
        "title": "Martin Fowler - Test Double",
        "url": "https://martinfowler.com/bliki/TestDouble.html",
        "description": "Klasyczny opis dublerów testowych: dummy, fake, stub, spy i mock."
      }
    ],
    "tipsAndTricks": [
      "Mockuj granice systemu, nie każdy wewnętrzny detal.",
      "Fake jest często czytelniejszy niż rozbudowany mock z wieloma oczekiwaniami.",
      "Każdy mock zewnętrznego API powinien mieć parę w postaci testu kontraktowego lub integracyjnego.",
      "Nie asercjonuj interakcji, jeżeli nie jest częścią zachowania biznesowego."
    ],
    "commonMistakes": [
      {
        "mistake": "Mockowanie wszystkiego",
        "solution": "Zostaw prawdziwą logikę tam, gdzie jest szybka i deterministyczna."
      },
      {
        "mistake": "Brak testu prawdziwej integracji",
        "solution": "Dodaj test kontraktowy lub integracyjny dla adaptera."
      },
      {
        "mistake": "Asercje na szczegóły implementacji",
        "solution": "Preferuj asercje na rezultat domenowy."
      },
      {
        "mistake": "Złożone mocki trudniejsze niż kod produkcyjny",
        "solution": "Rozważ fake albo uproszczenie testowanej jednostki."
      }
    ]
  }
};
