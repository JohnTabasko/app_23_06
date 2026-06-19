import type { Lesson } from '../../../renderer/types';

export const lesson3_1: Lesson = {
  "id": "3.1",
  "moduleId": 3,
  "title": "Web-First Assertions",
  "duration": "120 min",
  "description": "Asercje Playwright dla UI: visibility, text, value, attributes, CSS, count, URL i automatyczne oczekiwanie na stan.",
  "order": 1,
  "difficulty": "beginner",
  "tags": [
    "assertions",
    "web-first",
    "expect",
    "visibility",
    "text",
    "ui-testing"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz używać web-first assertions Playwrighta do stabilnej weryfikacji UI, rozumiesz mechanizm retry i wiesz, jak dobierać asercje do oczekiwanego zachowania użytkownika.",
    "theory": "# Web-First Assertions\n\n## 1. Asercja jako oczekiwanie na zachowanie\n\nW aplikacji webowej stan rzadko zmienia się natychmiast. Po kliknięciu przycisku pojawia się request, render, aktualizacja store, animacja albo przekierowanie. Web-first assertions Playwrighta zostały zaprojektowane właśnie dla takiego świata: nie sprawdzają warunku tylko raz, lecz ponawiają go do czasu spełnienia albo timeoutu.\n\nTo zasadnicza różnica między `expect(await locator.textContent()).toBe(...)` a `await expect(locator).toHaveText(...)`. Pierwsze podejście odczytuje stan w jednej chwili. Drugie czeka, aż UI osiągnie oczekiwany rezultat.\n\n## 2. Widoczność, ukrycie i obecność\n\n`toBeVisible` oznacza, że element jest widoczny dla użytkownika. `toBeHidden` potwierdza ukrycie lub brak elementu. Nie myl obecności w DOM z widocznością — element może istnieć, ale być zasłonięty, ukryty lub niedostępny.\n\n## 3. Tekst, wartość i atrybuty\n\n`toHaveText`, `toContainText`, `toHaveValue`, `toHaveAttribute` pozwalają sprawdzać istotny stan UI. Warto wybierać asercję zgodną z intencją. Jeśli dokładny tekst jest częścią kontraktu, użyj `toHaveText`. Jeśli interesuje Cię fragment komunikatu, użyj `toContainText`.\n\n## 4. Count i listy\n\n`toHaveCount` jest przydatne dla list, wyników wyszukiwania, wierszy tabeli i elementów powtarzalnych. Pamiętaj jednak, że liczba elementów musi wynikać z kontrolowanych danych testowych. W przeciwnym razie test będzie zależny od środowiska.\n\n## 5. URL i tytuł\n\n`toHaveURL` i `toHaveTitle` pomagają przy nawigacji, ale rzadko powinny być jedynymi asercjami. Użytkownika interesuje również zawartość strony.\n\n## 6. Podsumowanie\n\nWeb-first assertions są jednym z głównych powodów stabilności Playwrighta. Używaj ich jako podstawowego mechanizmu synchronizacji i weryfikacji UI.\n",
    "codeExamples": [
      "await page.getByRole('button', { name: 'Zapisz' }).click();\n\nawait expect(page.getByText('Zapisano zmiany')).toBeVisible();\nawait expect(page.getByTestId('status')).toHaveText('Aktywny');\nawait expect(page).toHaveURL(/\\/settings/);\n",
      "// Antywzorzec: jednorazowy odczyt dynamicznego tekstu.\nexpect(await page.getByTestId('status').textContent()).toBe('Aktywny');\n\n// Lepsze: asercja retry-aware.\nawait expect(page.getByTestId('status')).toHaveText('Aktywny');\n"
    ],
    "exercises": [
      {
        "id": "ex-3-1-1",
        "title": "Asercja rezultatu",
        "description": "Dla tematu „Web-First Assertions” napisz test z asercją sprawdzającą realny efekt użytkownika lub kontraktu."
      },
      {
        "id": "ex-3-1-2",
        "title": "Scenariusz negatywny",
        "description": "Dodaj asercję dla błędu: brak elementu, niepoprawny status, walidacja albo wyjątek."
      },
      {
        "id": "ex-3-1-3",
        "title": "Refaktor asercji",
        "description": "Przepisz test z ogólnym expect(true).toBeTruthy() na konkretne oczekiwanie domenowe."
      },
      {
        "id": "ex-3-1-4",
        "title": "Diagnostyka komunikatu",
        "description": "Dodaj opis asercji lub helper tak, aby porażka testu była zrozumiała w raporcie."
      },
      {
        "id": "ex-3-1-5",
        "title": "Granice matcherów",
        "description": "Wskaż, kiedy użyć gotowego matchera, a kiedy napisać custom assertion."
      },
      {
        "id": "ex-3-1-6",
        "title": "Review asercji",
        "description": "Przygotuj checklistę review dla asercji w testach UI/API."
      }
    ],
    "quiz": [
      {
        "id": "q3-1-1",
        "question": "Jaka jest rola asercji w teście?",
        "options": [
          "Potwierdzenie oczekiwanego zachowania systemu",
          "Wydłużenie testu",
          "Zastąpienie danych testowych",
          "Ukrycie błędów"
        ],
        "correctAnswer": 0,
        "explanation": "Asercja jest miejscem, w którym test zamienia obserwację w ocenę poprawności."
      },
      {
        "id": "q3-1-2",
        "question": "Co oznacza web-first assertion?",
        "options": [
          "Asercja, która automatycznie ponawia sprawdzenie przez określony czas",
          "Asercja wyłącznie dla CSS",
          "Brak oczekiwania",
          "Dowolny screenshot"
        ],
        "correctAnswer": 0,
        "explanation": "Playwright czeka, aż warunek UI zostanie spełniony lub upłynie timeout."
      },
      {
        "id": "q3-1-3",
        "question": "Dlaczego expect(locator).toBeVisible() jest lepsze niż ręczne sprawdzanie DOM?",
        "options": [
          "Uwzględnia widoczność i oczekuje na stan",
          "Zawsze ignoruje timeout",
          "Nie wymaga lokatora",
          "Działa tylko w API"
        ],
        "correctAnswer": 0,
        "explanation": "Asercje locatorów są dostosowane do dynamicznego UI."
      },
      {
        "id": "q3-1-4",
        "question": "Co powinien sprawdzać test API poza statusem?",
        "options": [
          "Body, headers, kontrakt, błędy i semantykę odpowiedzi",
          "Kolor przycisku",
          "Tylko URL strony",
          "Nic"
        ],
        "correctAnswer": 0,
        "explanation": "Status HTTP jest tylko częścią kontraktu API."
      },
      {
        "id": "q3-1-5",
        "question": "Kiedy warto stworzyć custom matcher?",
        "options": [
          "Gdy powtarzalna asercja domenowa zyska na czytelnej nazwie",
          "Dla jednej przypadkowej linijki",
          "Aby ukryć dowolne błędy",
          "Zawsze zamiast gotowych matcherów"
        ],
        "correctAnswer": 0,
        "explanation": "Custom matcher powinien wyrażać intencję domenową i poprawiać diagnostykę."
      },
      {
        "id": "q3-1-6",
        "question": "Co jest antywzorcem asercji?",
        "options": [
          "expect(true).toBeTruthy() po wykonaniu akcji",
          "toHaveText dla komunikatu sukcesu",
          "toHaveStatus dla API",
          "toHaveCount dla listy"
        ],
        "correctAnswer": 0,
        "explanation": "Taka asercja nie sprawdza zachowania systemu."
      },
      {
        "id": "q3-1-7",
        "question": "Co daje opis asercji lub komunikat diagnostyczny?",
        "options": [
          "Szybszą analizę porażki w raporcie",
          "Ukrycie stack trace",
          "Brak potrzeby testów",
          "Zmianę danych"
        ],
        "correctAnswer": 0,
        "explanation": "Czytelny komunikat skraca czas diagnozy."
      },
      {
        "id": "q3-1-8",
        "question": "Najważniejsza zasada lekcji „Web-First Assertions” to:",
        "options": [
          "Asercja ma być konkretna, czytelna i powiązana z ryzykiem",
          "Asercje są opcjonalne",
          "Wystarczy kliknięcie",
          "Każdy helper jest dobry"
        ],
        "correctAnswer": 0,
        "explanation": "Wartość testu wynika z jakości oczekiwań."
      }
    ],
    "references": [
      {
        "title": "Playwright Assertions",
        "url": "https://playwright.dev/docs/test-assertions",
        "description": "Oficjalny opis asercji Playwright i mechanizmu web-first assertions."
      },
      {
        "title": "Playwright API Testing",
        "url": "https://playwright.dev/docs/api-testing",
        "description": "Dokumentacja testowania API w Playwright Test."
      },
      {
        "title": "Jest Expect",
        "url": "https://jestjs.io/docs/expect",
        "description": "Opis matcherów expect, przydatny również dla rozumienia wielu asercji w ekosystemie JS."
      },
      {
        "title": "Vitest Expect API",
        "url": "https://vitest.dev/api/expect.html",
        "description": "Matcher API w Vitest, użyteczne przy custom assertions i testach niższych poziomów."
      }
    ],
    "tipsAndTricks": [
      "Asercja powinna opisywać oczekiwany rezultat, a nie tylko potwierdzać, że kod się wykonał.",
      "Web-first assertions są retry-aware — używaj ich zamiast ręcznego pollingu UI.",
      "W API sprawdzaj status, body, nagłówki i scenariusze negatywne; sam status 200 rzadko wystarcza.",
      "Helper lub custom matcher ma zwiększać czytelność intencji, a nie ukrywać istotne szczegóły testu."
    ],
    "commonMistakes": [
      {
        "mistake": "Asercja zbyt ogólna",
        "solution": "Sprawdzaj konkretny, istotny rezultat: tekst, status, pole JSON, count, URL lub stan elementu."
      },
      {
        "mistake": "Ręczne oczekiwanie przed expect",
        "solution": "Używaj web-first assertions, które same czekają na spełnienie warunku."
      },
      {
        "mistake": "Test API sprawdzający tylko 200 OK",
        "solution": "Dodaj walidację body, headers, kontraktu i błędów."
      },
      {
        "mistake": "Helpery ukrywające asercje o niejasnym znaczeniu",
        "solution": "Nazwij helper językiem domeny i nie chowaj w nim zbyt wielu niezależnych oczekiwań."
      }
    ]
  }
};
