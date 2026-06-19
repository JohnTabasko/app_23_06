import type { Lesson } from '../../../renderer/types';

export const lesson4_4: Lesson = {
  "id": "4.4",
  "moduleId": 4,
  "title": "Network Interception i Mocking",
  "duration": "105 min",
  "description": "page.route, mockowanie API, blokowanie zasobów, modyfikowanie requestów i odpowiedzi oraz testowanie błędów sieciowych.",
  "order": 4,
  "difficulty": "intermediate",
  "tags": [
    "playwright",
    "advanced-interactions",
    "ui-testing"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz stosować technikę: Network Interception i Mocking, rozumiesz jej ryzyka i umiesz projektować stabilne testy z diagnostyką oraz izolacją stanu.",
    "theory": "# Network Interception i Mocking\n\n## 1. Sieć jako kontrolowana zależność\n\n`page.route` pozwala przechwycić request i zwrócić własną odpowiedź, zmodyfikować żądanie albo zasymulować błąd. To potężne narzędzie do testowania stanów trudnych do uzyskania w prawdziwym backendzie: 500, timeout, pusta lista, brak uprawnień.\n\n## 2. Mock lokalny dla scenariusza\n\nMock powinien być jawny i ograniczony do testu. Globalne mocki utrudniają zrozumienie, czy test sprawdza aplikację, czy wymyśloną rzeczywistość. Jeżeli mockujesz API, miej osobny test kontraktu prawdziwego API.\n\n## 3. Blokowanie zasobów\n\nBlokowanie obrazów, fontów lub analytics może przyspieszać testy albo symulować awarię zależności. Nie blokuj jednak zasobów, które są częścią testowanego zachowania.\n\n## 4. Podsumowanie\n\nNetwork interception służy kontroli scenariusza i diagnozie, ale wymaga odpowiedzialności. Mock nie jest dowodem, że backend działa.\n",
    "codeExamples": [
      "await page.route('**/api/users', async (route) => {\n  await route.fulfill({\n    status: 200,\n    contentType: 'application/json',\n    body: JSON.stringify([{ id: 'u1', name: 'Anna' }]),\n  });\n});\n\nawait page.goto('/users');\nawait expect(page.getByText('Anna')).toBeVisible();\n",
      "await page.route('**/api/orders', (route) => route.fulfill({ status: 500, body: 'Server error' }));\nawait page.goto('/orders');\nawait expect(page.getByText(/nie udało się pobrać zamówień/i)).toBeVisible();\n"
    ],
    "exercises": [
      {
        "id": "ex-4-4-1",
        "title": "Scenariusz podstawowy",
        "description": "Napisz test wykorzystujący technikę „Network Interception i Mocking” i sprawdzający widoczny rezultat."
      },
      {
        "id": "ex-4-4-2",
        "title": "Scenariusz negatywny",
        "description": "Dodaj wariant błędu: brak uprawnienia, błąd sieci, zamknięty popup, niedostępny frame albo niepoprawny stan."
      },
      {
        "id": "ex-4-4-3",
        "title": "Diagnostyka",
        "description": "Dodaj test.step, screenshot lub attachment pokazujący stan przed i po interakcji."
      },
      {
        "id": "ex-4-4-4",
        "title": "Izolacja",
        "description": "Wyjaśnij, jak odizolujesz kontekst, mock, storageState albo uprawnienia między testami."
      },
      {
        "id": "ex-4-4-5",
        "title": "Refaktor",
        "description": "Przenieś powtarzalny fragment do helpera, ale zostaw w teście czytelną intencję."
      },
      {
        "id": "ex-4-4-6",
        "title": "Review ryzyka",
        "description": "Wypisz ryzyka tej techniki i wskaż, które powinny być pokryte testem API/integration zamiast E2E."
      }
    ],
    "quiz": [
      {
        "id": "q4-4-1",
        "question": "Co jest najważniejsze przy technice „Network Interception i Mocking”?",
        "options": [
          "Kontrolowanie zdarzenia, stanu i asercji rezultatu",
          "Dodanie stałego sleep",
          "Brak cleanupu",
          "Ignorowanie błędów"
        ],
        "correctAnswer": 0,
        "explanation": "Zaawansowane interakcje wymagają jawnej kontroli warunków i skutków."
      },
      {
        "id": "q4-4-2",
        "question": "Dlaczego zdarzenie trzeba często rejestrować przed akcją?",
        "options": [
          "Bo może zajść szybciej, niż test zacznie na nie czekać",
          "Bo Playwright nie obsługuje zdarzeń",
          "Bo to spowalnia test",
          "Nie ma takiej potrzeby"
        ],
        "correctAnswer": 0,
        "explanation": "To klasyczna ochrona przed race condition."
      },
      {
        "id": "q4-4-3",
        "question": "Co jest właściwą asercją po mocku API?",
        "options": [
          "Widoczna reakcja UI lub sprawdzony request/response",
          "Sam fakt wywołania route",
          "Brak expect",
          "Dowolny timeout"
        ],
        "correctAnswer": 0,
        "explanation": "Mock ma wspierać scenariusz, ale nadal weryfikujemy zachowanie systemu."
      },
      {
        "id": "q4-4-4",
        "question": "Po co izolować stan w zaawansowanych interakcjach?",
        "options": [
          "Aby testy równoległe nie wpływały na siebie",
          "Aby ukryć defekty",
          "Aby pominąć asercje",
          "Aby skrócić nazwy"
        ],
        "correctAnswer": 0,
        "explanation": "Izolacja chroni przed zależnością od kolejności i poprzednich testów."
      },
      {
        "id": "q4-4-5",
        "question": "Co jest antywzorcem w auth testach?",
        "options": [
          "Logowanie przez UI w każdym scenariuszu niebędącym testem logowania",
          "storageState w setupie",
          "osobny test logowania",
          "izolowane konta"
        ],
        "correctAnswer": 0,
        "explanation": "Powtarzane logowanie spowalnia suite i zwiększa flaky rate."
      },
      {
        "id": "q4-4-6",
        "question": "Kiedy mock sieciowy jest ryzykowny?",
        "options": [
          "Gdy zastępuje jedyny test prawdziwego kontraktu",
          "Gdy jest lokalny i jawny",
          "Gdy ma asercje",
          "Gdy testuje błąd 500"
        ],
        "correctAnswer": 0,
        "explanation": "Mock nie dowodzi, że realne API nadal spełnia kontrakt."
      },
      {
        "id": "q4-4-7",
        "question": "Co powinno znaleźć się w raporcie awarii takiego testu?",
        "options": [
          "URL, screenshot/trace, stan kontekstu i kluczowe dane",
          "Tylko nazwa testu",
          "Brak logów",
          "Losowy komentarz"
        ],
        "correctAnswer": 0,
        "explanation": "Zaawansowane interakcje bywają trudne w diagnozie bez kontekstu."
      },
      {
        "id": "q4-4-8",
        "question": "Jak wybrać, czy testować technikę przez UI czy niżej?",
        "options": [
          "Na podstawie ryzyka i kosztu utrzymania",
          "Zawsze przez UI",
          "Zawsze przez mock",
          "Losowo"
        ],
        "correctAnswer": 0,
        "explanation": "Poziom testu powinien wynikać z wartości informacji i kosztu."
      }
    ],
    "references": [
      {
        "title": "Playwright Pages",
        "url": "https://playwright.dev/docs/pages",
        "description": "Obsługa wielu stron, popupów i kontekstów."
      },
      {
        "title": "Playwright Frames",
        "url": "https://playwright.dev/docs/frames",
        "description": "Praca z iframe i frame locatorami."
      },
      {
        "title": "Playwright Network",
        "url": "https://playwright.dev/docs/network",
        "description": "Intercepting, mocking i obserwacja ruchu sieciowego."
      },
      {
        "title": "Playwright Authentication",
        "url": "https://playwright.dev/docs/auth",
        "description": "Rekomendowane strategie logowania i storageState."
      }
    ],
    "tipsAndTricks": [
      "Zaawansowane interakcje testuj przez rezultat biznesowy, nie samo użycie API Playwright.",
      "Zdarzenia takie jak popup, download czy response rejestruj przed akcją, która je wywołuje.",
      "Mock sieciowy powinien być jawny i lokalny dla testu; globalne mocki łatwo ukrywają prawdziwe regresje.",
      "Stan uwierzytelnienia, uprawnienia i emulację urządzenia traktuj jak dane testowe: ustawiaj jawnie i izoluj."
    ],
    "commonMistakes": [
      {
        "mistake": "Czekanie na popup po kliknięciu",
        "solution": "Użyj Promise.all lub page.waitForEvent przed akcją wyzwalającą popup."
      },
      {
        "mistake": "Testowanie iframe zwykłym page.locator",
        "solution": "Używaj frameLocator i traktuj ramkę jako osobny kontekst DOM."
      },
      {
        "mistake": "Nadmierne mockowanie API",
        "solution": "Mockuj tylko zależność istotną dla scenariusza i zostaw osobne testy integracyjne kontraktu."
      },
      {
        "mistake": "Logowanie przez UI w każdym teście",
        "solution": "Użyj storageState przygotowanego w setupie i testuj samo logowanie osobno."
      }
    ]
  }
};
