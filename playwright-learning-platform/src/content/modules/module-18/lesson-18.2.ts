import type { Lesson } from "../../../renderer/types";

export const lesson18_2: Lesson = {
  "id": "18.2",
  "moduleId": 18,
  "title": "Async/await, Promise i obsługa błędów",
  "duration": "135 min",
  "description": "Asynchroniczność w testach, Promise, await, race conditions, timeouty, retry, równoległość i poprawne raportowanie błędów.",
  "order": 2,
  "difficulty": "beginner",
  "tags": [
    "async",
    "await",
    "promise",
    "error-handling",
    "race-condition",
    "timeouts"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz model asynchroniczny JavaScriptu, potrafisz unikać typowych race conditions w testach Playwright oraz projektować czytelną obsługę błędów i retry bez ukrywania defektów.",
    "theory": "# Async/await, Promise i obsługa błędów\n\n## 1. Asynchroniczność jako codzienność testera\n\nTesty aplikacji webowych są z natury asynchroniczne. Strona ładuje dane przez sieć, komponenty renderują się po czasie, animacje kończą się później, backend przetwarza zdarzenia, a kolejki dostarczają komunikaty z opóźnieniem. Tester, który nie rozumie asynchroniczności, będzie pisał testy przypadkowo stabilne: czasem przejdą, czasem nie, a diagnoza będzie przypominała zgadywanie.\n\n`async/await` nie jest jedynie składnią. To sposób wyrażenia kolejności zdarzeń. Gdy piszemy `await expect(locator).toBeVisible()`, mówimy: „poczekaj na warunek, który ma znaczenie biznesowe lub techniczne”. Gdy piszemy `waitForTimeout(3000)`, mówimy: „poczekajmy, może się uda”. Pierwsze podejście jest inżynierskie, drugie hazardowe.\n\n## 2. Promise: obietnica wyniku\n\nPromise reprezentuje operację, która zakończy się w przyszłości sukcesem albo błędem. Większość operacji Playwrighta zwraca Promise: kliknięcia, nawigacje, requesty, odczyty plików, asercje. Brak `await` oznacza, że test może pójść dalej, zanim operacja się zakończy.\n\nKlasyczny błąd:\n\n```typescript\npage.getByRole('button', { name: 'Zapisz' }).click();\nawait expect(page.getByText('Zapisano')).toBeVisible();\n```\n\nKliknięcie nie zostało oczekiwane. Poprawnie:\n\n```typescript\nawait page.getByRole('button', { name: 'Zapisz' }).click();\nawait expect(page.getByText('Zapisano')).toBeVisible();\n```\n\n## 3. Auto-waiting Playwrighta\n\nPlaywright automatycznie czeka na wiele warunków akcji: element ma być widoczny, stabilny, dostępny i możliwy do kliknięcia. To ogromna zaleta, ale nie zwalnia z myślenia. Auto-waiting dotyczy akcji i asercji, nie każdego procesu biznesowego. Jeżeli po kliknięciu backend publikuje zdarzenie do kolejki, test musi wiedzieć, na jaki obserwowalny stan czekać.\n\nNajlepsza praktyka: czekaj na **znaczący stan**, nie na czas. Znaczącym stanem może być URL, tekst, status API, rekord w bazie, zdarzenie w logach albo metryka.\n\n## 4. Race conditions w testach\n\nRace condition występuje, gdy wynik zależy od niekontrolowanej kolejności zdarzeń. W testach często pojawia się przy równoczesnym oczekiwaniu na request i akcji, która ten request wywołuje.\n\nŹle:\n\n```typescript\nawait page.getByRole('button', { name: 'Pobierz' }).click();\nconst response = await page.waitForResponse('**/invoice.pdf');\n```\n\nJeżeli response pojawi się bardzo szybko, test może zacząć czekać za późno. Lepiej:\n\n```typescript\nconst [response] = await Promise.all([\n  page.waitForResponse('**/invoice.pdf'),\n  page.getByRole('button', { name: 'Pobierz' }).click(),\n]);\nexpect(response.status()).toBe(200);\n```\n\n## 5. Równoległość: Promise.all i jej granice\n\n`Promise.all` pozwala uruchomić operacje równolegle, ale wymaga rozsądku. Dobrze sprawdza się przy czekaniu na zdarzenie i akcji, która je wyzwala. Nie powinno się jednak równolegle wykonywać kroków, które logicznie zależą od siebie.\n\nJeżeli najpierw trzeba utworzyć użytkownika, a potem zamówienie dla tego użytkownika, równoległość byłaby błędem. Jeżeli można niezależnie przygotować użytkownika i produkt, równoległość może skrócić test.\n\n## 6. Obsługa błędów\n\nW testach nie należy ukrywać błędów. `try/catch` jest przydatny, gdy chcemy dodać kontekst diagnostyczny, posprzątać zasoby albo zamienić błąd infrastrukturalny w czytelny komunikat. Nie powinien jednak „połykać” awarii.\n\n```typescript\ntry {\n  await checkoutPage.pay();\n} catch (error) {\n  await testInfo.attach('checkout-state', {\n    body: JSON.stringify(await collectCheckoutState(page), null, 2),\n    contentType: 'application/json',\n  });\n  throw error;\n}\n```\n\nNajważniejsze jest ostatnie `throw error`. Bez niego test mógłby zakończyć się sukcesem mimo awarii.\n\n## 7. Retry: lekarstwo czy maskowanie choroby?\n\nRetry jest użyteczne przy problemach infrastrukturalnych: chwilowa niedostępność środowiska, sporadyczny błąd sieci, znany problem zależności zewnętrznej. Nie powinno służyć do maskowania deterministycznego błędu w aplikacji. Jeżeli test przechodzi dopiero za trzecim razem, trzeba zrozumieć dlaczego.\n\nDobra praktyka: retry w CI łącz z trace i raportowaniem flaky testów. Każde ponowienie powinno zostawić informację diagnostyczną.\n\n## 8. Podsumowanie\n\nAsynchroniczność jest jednym z najważniejszych źródeł niestabilności testów. Stabilne testy nie czekają „trochę dłużej”, lecz czekają na właściwe zdarzenia. Full stack tester powinien rozumieć Promise, `await`, auto-waiting, race conditions i sensowną obsługę błędów, ponieważ od tego zależy wiarygodność całego pipeline’u.\n\n## Pytania kontrolne\n\n1. Dlaczego brak `await` może powodować niestabilny test?\n2. Kiedy użyć `Promise.all` w Playwright?\n3. Dlaczego `waitForTimeout` jest antywzorcem?\n4. Jak dodać diagnostykę w `catch`, nie ukrywając błędu?\n5. Kiedy retry jest uzasadnione, a kiedy maskuje problem?\n",
    "codeExamples": [
      "import { test, expect } from '@playwright/test';\n\ntest('pobranie faktury czeka na response wywołany kliknięciem', async ({ page }) => {\n  await page.goto('/invoices/123');\n\n  const [response] = await Promise.all([\n    page.waitForResponse((res) => res.url().includes('/invoice.pdf') && res.status() === 200),\n    page.getByRole('button', { name: 'Pobierz fakturę' }).click(),\n  ]);\n\n  expect(response.headers()['content-type']).toContain('application/pdf');\n});\n",
      "import type { Page, TestInfo } from '@playwright/test';\n\nasync function attachDiagnosticsOnFailure<T>(\n  page: Page,\n  testInfo: TestInfo,\n  action: () => Promise<T>,\n): Promise<T> {\n  try {\n    return await action();\n  } catch (error) {\n    await testInfo.attach('page-url', { body: page.url(), contentType: 'text/plain' });\n    await testInfo.attach('screenshot', { body: await page.screenshot(), contentType: 'image/png' });\n    throw error;\n  }\n}\n"
    ],
    "exercises": [
      {
        "id": "ex-18-2-1",
        "title": "Brakujący await",
        "description": "Znajdź w przykładowym teście trzy miejsca, w których brak await może spowodować race condition."
      },
      {
        "id": "ex-18-2-2",
        "title": "Promise.all",
        "description": "Przepisz test pobierania pliku tak, aby czekanie na download/response rozpoczęło się przed kliknięciem."
      },
      {
        "id": "ex-18-2-3",
        "title": "Zastąp timeout",
        "description": "Usuń waitForTimeout z testu i zastąp go oczekiwaniem na konkretny stan UI lub API."
      },
      {
        "id": "ex-18-2-4",
        "title": "Diagnostyka w catch",
        "description": "Napisz wrapper, który w razie błędu dodaje screenshot i kontekst, a następnie ponownie rzuca błąd."
      },
      {
        "id": "ex-18-2-5",
        "title": "Analiza retry",
        "description": "Opisz trzy sytuacje, w których retry jest uzasadnione, i trzy, w których maskuje defekt."
      },
      {
        "id": "ex-18-2-6",
        "title": "Oczekiwanie na proces async",
        "description": "Zaprojektuj test, który po akcji UI czeka na stan w API albo bazie zamiast na arbitralny czas."
      }
    ],
    "quiz": [
      {
        "id": "q18-2-1",
        "question": "Co oznacza brak await przy operacji Playwrighta?",
        "options": [
          "Operacja zawsze wykona się szybciej",
          "Test może przejść dalej przed zakończeniem operacji",
          "Playwright automatycznie zatrzyma cały test",
          "Nie ma to znaczenia"
        ],
        "correctAnswer": 1,
        "explanation": "Bez await test nie czeka na zakończenie Promise."
      },
      {
        "id": "q18-2-2",
        "question": "Kiedy Promise.all jest szczególnie przydatne?",
        "options": [
          "Gdy czekamy na zdarzenie wywołane akcją",
          "Do dowolnego opóźnienia",
          "Zawsze zamiast await",
          "Tylko w testach unit"
        ],
        "correctAnswer": 0,
        "explanation": "Najpierw rejestrujemy oczekiwanie na zdarzenie, a równolegle wykonujemy akcję."
      },
      {
        "id": "q18-2-3",
        "question": "Dlaczego waitForTimeout jest antywzorcem?",
        "options": [
          "Bo czeka na czas, a nie na znaczący stan systemu",
          "Bo nie działa w Chromium",
          "Bo zawsze kończy test błędem",
          "Bo zastępuje asercje"
        ],
        "correctAnswer": 0,
        "explanation": "Stały czas nie gwarantuje, że system osiągnął właściwy stan."
      },
      {
        "id": "q18-2-4",
        "question": "Co powinien zrobić catch, który dodaje diagnostykę?",
        "options": [
          "Połknąć błąd",
          "Dodać kontekst i ponownie rzucić błąd",
          "Zawsze oznaczyć test jako passed",
          "Usunąć trace"
        ],
        "correctAnswer": 1,
        "explanation": "Diagnostyka ma pomóc zrozumieć awarię, nie ukrywać jej."
      },
      {
        "id": "q18-2-5",
        "question": "Kiedy retry może być uzasadnione?",
        "options": [
          "Przy przejściowym problemie infrastruktury",
          "Przy każdym błędzie asercji",
          "Zamiast naprawy flaky testu",
          "Tylko lokalnie"
        ],
        "correctAnswer": 0,
        "explanation": "Retry pomaga przy przejściowych awariach, ale nie może maskować deterministycznych defektów."
      },
      {
        "id": "q18-2-6",
        "question": "Co jest najlepszym oczekiwaniem po kliknięciu 'Zapisz'?",
        "options": [
          "waitForTimeout(5000)",
          "Oczekiwanie na komunikat, response, URL albo zapisany stan",
          "Brak oczekiwania",
          "Odświeżenie strony"
        ],
        "correctAnswer": 1,
        "explanation": "Czekamy na rezultat, który ma znaczenie dla testowanego zachowania."
      },
      {
        "id": "q18-2-7",
        "question": "Czym jest race condition?",
        "options": [
          "Błędem zależnym od niekontrolowanej kolejności zdarzeń",
          "Rodzajem testu wydajności",
          "Opcją Playwright config",
          "Sposobem pisania CSS"
        ],
        "correctAnswer": 0,
        "explanation": "Race condition pojawia się, gdy kolejność zdarzeń wpływa na wynik testu."
      },
      {
        "id": "q18-2-8",
        "question": "Co oznacza auto-waiting Playwrighta?",
        "options": [
          "Playwright czeka na pewne warunki akcji i asercji",
          "Playwright zna wszystkie procesy backendowe",
          "Nie trzeba pisać asercji",
          "Testy nigdy nie będą flaky"
        ],
        "correctAnswer": 0,
        "explanation": "Auto-waiting pomaga przy UI, ale nie zastępuje oczekiwania na procesy domenowe."
      }
    ],
    "references": [
      {
        "title": "TypeScript Handbook",
        "url": "https://www.typescriptlang.org/docs/",
        "description": "Oficjalny podręcznik języka TypeScript."
      },
      {
        "title": "Node.js Documentation",
        "url": "https://nodejs.org/docs/latest/api/",
        "description": "Dokumentacja runtime’u Node.js i jego standardowych modułów."
      },
      {
        "title": "Git Documentation",
        "url": "https://git-scm.com/doc",
        "description": "Oficjalna dokumentacja systemu kontroli wersji Git."
      },
      {
        "title": "Conventional Commits",
        "url": "https://www.conventionalcommits.org/",
        "description": "Standard opisywania zmian w historii repozytorium."
      }
    ],
    "tipsAndTricks": [
      "Jeżeli masz ochotę użyć waitForTimeout, zapytaj: jaki stan naprawdę chcę zobaczyć?",
      "Czekanie na response rejestruj przed akcją, która ten response wywołuje.",
      "Retry bez trace i analizy flaky testów jest tylko odroczeniem problemu.",
      "Catch w teście powinien wzbogacać błąd, a nie go ukrywać."
    ],
    "commonMistakes": [
      {
        "mistake": "Brak await przy kliknięciu lub asercji",
        "solution": "Każdą operację zwracającą Promise świadomie awaituj albo uruchamiaj w kontrolowanym Promise.all."
      },
      {
        "mistake": "Stałe timeouty",
        "solution": "Czekaj na URL, tekst, status API, rekord w bazie albo zdarzenie domenowe."
      },
      {
        "mistake": "Retry jako maskowanie błędów",
        "solution": "Analizuj każde ponowienie i naprawiaj źródło niestabilności."
      },
      {
        "mistake": "Połykanie błędów w catch",
        "solution": "Po dodaniu diagnostyki zawsze ponownie rzuć błąd."
      }
    ]
  }
};
