import type { Lesson } from '../../../renderer/types';

export const lesson2_1: Lesson = {
  "id": "2.1",
  "moduleId": 2,
  "title": "Browser, Context i Page",
  "duration": "90 min",
  "description": "Zrozum hierarchię Browser → Context → Page oraz zarządzanie instancjami przeglądarki",
  "order": 1,
  "difficulty": "beginner",
  "tags": [
    "playwright",
    "ui",
    "automation"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz temat: Browser, Context i Page, potrafisz zastosować go w stabilnych testach Playwright oraz wiesz, jak unikać typowych pułapek synchronizacji i selektorów.",
    "theory": "# Browser, Context i Page\n\n## 1. Trzy poziomy sterowania przeglądarką\n\nPlaywright opisuje przeglądarkę przez trzy kluczowe obiekty: `Browser`, `BrowserContext` i `Page`. `Browser` reprezentuje uruchomiony silnik przeglądarki. `BrowserContext` jest izolowanym profilem użytkownika: ma własne cookies, localStorage, sessionStorage, uprawnienia i konfigurację. `Page` to konkretna karta, na której wykonujemy działania.\n\nTo rozróżnienie jest fundamentem stabilnych testów. Jeżeli testujesz dwóch użytkowników w jednym procesie, nie twórz dwóch kart w tym samym kontekście, jeśli mają mieć odrębne sesje. Użyj dwóch contextów. Jeśli test ma być niezależny, nie powinien dziedziczyć cookies po poprzednim scenariuszu.\n\n## 2. Browser\n\nBrowser jest kosztowny w uruchomieniu, dlatego test runner zarządza nim za nas. W większości testów korzystasz z fixture `page`, a nie ręcznie tworzysz browser. Ręczne użycie `chromium.launch()` jest przydatne w skryptach narzędziowych, ale w testach Playwright Test zwykle niepotrzebne.\n\n## 3. BrowserContext\n\nContext jest najważniejszym narzędziem izolacji. Pozwala testować wielu użytkowników, różne uprawnienia, geolokalizację, viewport, locale, storageState i tryb offline. Dzięki contextom testy są równoległe i mniej zależne od stanu globalnego.\n\n## 4. Page\n\nPage reprezentuje kartę i jest podstawowym obiektem interakcji: `goto`, lokatory, akcje, eventy, requesty. Page jest miejscem scenariusza, ale nie powinien przechowywać stanu między testami.\n\n## 5. Case study: administrator i klient\n\nTest uprawnień wymaga dwóch użytkowników. Administrator zmienia status zamówienia, klient widzi zmianę. Dwa osobne BrowserContext pozwalają utrzymać dwie sesje równolegle bez mieszania cookies.\n\n## 6. Podsumowanie\n\nBrowser uruchamia silnik, Context izoluje użytkownika, Page wykonuje scenariusz. Zrozumienie tej hierarchii zapobiega wielu problemom z sesją, równoległością i danymi.\n",
    "codeExamples": [
      "import { test, expect } from '@playwright/test';\n\ntest('administrator i klient działają w izolowanych kontekstach', async ({ browser }) => {\n  const adminContext = await browser.newContext({ storageState: 'auth/admin.json' });\n  const customerContext = await browser.newContext({ storageState: 'auth/customer.json' });\n\n  const adminPage = await adminContext.newPage();\n  const customerPage = await customerContext.newPage();\n\n  await adminPage.goto('/admin/orders');\n  await customerPage.goto('/orders');\n\n  await expect(adminPage.getByRole('heading', { name: /admin/i })).toBeVisible();\n  await expect(customerPage.getByRole('heading', { name: /moje zamówienia/i })).toBeVisible();\n\n  await adminContext.close();\n  await customerContext.close();\n});"
    ],
    "exercises": [
      {
        "id": "ex-2-1-1",
        "title": "Minimalny scenariusz",
        "description": "Przygotuj krótki test dla tematu „Browser, Context i Page”, zawierający akcję i asercję rezultatu."
      },
      {
        "id": "ex-2-1-2",
        "title": "Wariant negatywny",
        "description": "Dodaj scenariusz błędu, braku danych, braku uprawnień albo nieprawidłowej interakcji."
      },
      {
        "id": "ex-2-1-3",
        "title": "Stabilizacja",
        "description": "Usuń stały timeout i zastąp go oczekiwaniem na konkretny stan UI, API lub strony."
      },
      {
        "id": "ex-2-1-4",
        "title": "Diagnostyka",
        "description": "Dodaj trace, screenshot na awarii albo test.step opisujący etapy scenariusza."
      },
      {
        "id": "ex-2-1-5",
        "title": "Refaktor lokatorów",
        "description": "Przepisz kruche selektory na lokatory semantyczne lub test id."
      },
      {
        "id": "ex-2-1-6",
        "title": "Code review",
        "description": "Przygotuj checklistę review dla testów wykorzystujących tę technikę."
      }
    ],
    "quiz": [
      {
        "id": "q2-1-1",
        "question": "Jaki jest główny cel zagadnienia „Browser, Context i Page”?",
        "options": [
          "Stabilne i czytelne sterowanie przeglądarką w scenariuszach użytkownika",
          "Pisanie losowych sleepów",
          "Zastąpienie wszystkich testów API",
          "Ignorowanie asercji"
        ],
        "correctAnswer": 0,
        "explanation": "Podstawy Playwright służą budowaniu testów, które odtwarzają zachowanie użytkownika i dają wiarygodną informację."
      },
      {
        "id": "q2-1-2",
        "question": "Który lokator jest zwykle najbardziej zgodny z perspektywą użytkownika?",
        "options": [
          "getByRole z nazwą dostępną",
          "Długi XPath",
          "Losowa klasa CSS",
          "nth-child bez kontekstu"
        ],
        "correctAnswer": 0,
        "explanation": "Role i nazwy dostępne opisują element tak, jak widzą go użytkownicy i technologie wspomagające."
      },
      {
        "id": "q2-1-3",
        "question": "Co jest lepsze niż waitForTimeout?",
        "options": [
          "Oczekiwanie na widoczny tekst, URL, response lub stan elementu",
          "Jeszcze dłuższy timeout",
          "Brak oczekiwania",
          "Odświeżenie strony"
        ],
        "correctAnswer": 0,
        "explanation": "Czekamy na warunek, który potwierdza postęp scenariusza."
      },
      {
        "id": "q2-1-4",
        "question": "Po co używać BrowserContext?",
        "options": [
          "Do izolowania sesji, cookies i storage między użytkownikami/testami",
          "Do zmiany koloru przeglądarki",
          "Do zastąpienia asercji",
          "Do generowania danych SQL"
        ],
        "correctAnswer": 0,
        "explanation": "Context działa jak odseparowany profil przeglądarki."
      },
      {
        "id": "q2-1-5",
        "question": "Czym jest actionability check?",
        "options": [
          "Sprawdzeniem, czy element nadaje się do wykonania akcji",
          "Raportem JUnit",
          "Rodzajem screenshotu",
          "Typem danych testowych"
        ],
        "correctAnswer": 0,
        "explanation": "Playwright przed akcją sprawdza m.in. widoczność, stabilność i możliwość interakcji."
      },
      {
        "id": "q2-1-6",
        "question": "Co powinno nastąpić po akcji użytkownika w teście?",
        "options": [
          "Asercja widocznego lub mierzalnego rezultatu",
          "Koniec testu bez sprawdzenia",
          "Losowy sleep",
          "Zmiana nazwy pliku"
        ],
        "correctAnswer": 0,
        "explanation": "Test ma potwierdzać skutek, nie samo wykonanie akcji."
      },
      {
        "id": "q2-1-7",
        "question": "Kiedy test wizualny jest kruchy?",
        "options": [
          "Gdy obejmuje dynamiczne daty, animacje lub losowe dane bez maskowania",
          "Gdy ma stabilny viewport",
          "Gdy maskuje reklamy",
          "Gdy używa baseline"
        ],
        "correctAnswer": 0,
        "explanation": "Dynamiczne elementy powodują fałszywe regresje wizualne."
      },
      {
        "id": "q2-1-8",
        "question": "Co jest dobrym nawykiem w podstawowych testach Playwright?",
        "options": [
          "Czytelne test.step, stabilne lokatory i diagnostyka awarii",
          "Brak nazw testów",
          "Ukrywanie błędów",
          "Commitowanie raportów"
        ],
        "correctAnswer": 0,
        "explanation": "Te praktyki zwiększają utrzymywalność i skracają diagnozę."
      }
    ],
    "references": [
      {
        "title": "Playwright Pages",
        "url": "https://playwright.dev/docs/pages",
        "description": "Dokumentacja obiektów Page, Browser i BrowserContext."
      },
      {
        "title": "Playwright Locators",
        "url": "https://playwright.dev/docs/locators",
        "description": "Oficjalny przewodnik po lokatorach i strategiach wyszukiwania elementów."
      },
      {
        "title": "Playwright Auto-waiting",
        "url": "https://playwright.dev/docs/actionability",
        "description": "Opis mechanizmu actionability checks i automatycznego oczekiwania."
      },
      {
        "title": "Playwright Screenshots",
        "url": "https://playwright.dev/docs/screenshots",
        "description": "Dokumentacja screenshotów i testów wizualnych."
      }
    ],
    "tipsAndTricks": [
      "Preferuj lokatory opisujące intencję użytkownika: role, label, tekst dostępnościowy i test id.",
      "Nie zapisuj stałych timeoutów jako rozwiązania problemu synchronizacji; czekaj na znaczący stan.",
      "Każda akcja powinna mieć sensowną asercję skutku — kliknięcie bez weryfikacji nie jest testem.",
      "Przy interakcjach złożonych zapisuj diagnostykę: screenshot, trace, aktualny URL i stan kluczowych elementów."
    ],
    "commonMistakes": [
      {
        "mistake": "Używanie kruchych selektorów CSS/XPath bez potrzeby",
        "solution": "Najpierw spróbuj getByRole, getByLabel, getByText lub getByTestId."
      },
      {
        "mistake": "Mylenie obecności elementu w DOM z widocznością i używalnością",
        "solution": "Używaj asercji i akcji Playwright, które uwzględniają actionability."
      },
      {
        "mistake": "Brak izolacji kontekstu przeglądarki",
        "solution": "Dla niezależnych użytkowników używaj osobnych BrowserContext."
      },
      {
        "mistake": "Screenshoty porównujące dynamiczne treści",
        "solution": "Maskuj lub stabilizuj daty, reklamy, animacje i dane losowe."
      }
    ]
  }
};
