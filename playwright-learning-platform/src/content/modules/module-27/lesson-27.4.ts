import type { Lesson } from "../../../renderer/types";

export const lesson27_4: Lesson = {
  "id": "27.4",
  "moduleId": 27,
  "title": "Ryzyka AI: prywatność, halucynacje i governance",
  "duration": "90 min",
  "description": "Bezpieczeństwo danych, redakcja sekretów, deterministyczność, human-in-the-loop i standardy zespołowe",
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz wyjaśnić temat: Ryzyka AI: prywatność, halucynacje i governance, zaprojektować scenariusze pozytywne/negatywne/brzegowe, dobrać poziom testu, przygotować dane i zaplanować diagnostykę awarii.",
    "theory": "# Ryzyka AI: prywatność, halucynacje i governance\n\n## Dlaczego to jest ważne dla Full Stack Testera?\n\nFull stack tester nie sprawdźa wyłącznie interfejsu użytkownika. Musi rozumieć cały przepływ: wymaganie biznesowe, frontend, API, bazę danych, infrastrukturę, pipeline CI/CD oraz sygnały diagnostyczne z systemu. Temat **Ryzyka AI: prywatność, halucynacje i governance** pomaga domknąć lukę między samą automatyzacją a odpowiedzialnością za jakość produktu.\n\n**Zakres lekcji:** Bezpieczeństwo danych, redakcja sekretów, deterministyczność, human-in-the-loop i standardy zespołowe.\n\n## Model myślenia\n\nPrzy każdym zadaniu testowym zadawaj pytania:\n\n1. Jakie ryzyko biznesowe lub techniczne adresuję?\n2. Na którym poziomie testu uzyskam najlepszy stosunek wartości do kosztu utrzymania?\n3. Jakie dane, środowisko i zależności są potrzebne?\n4. Co zobaczę w logach, metrykach lub raporcie, gdy scenariusz się nie powiedzie?\n5. Czy wynik testu jest deterministyczny i możliwy do powtórzenia lokalnie oraz w CI?\n\n## Praktyczna procedura\n\n### 1. Zdefiniuj cel\n\nNie zaczynaj od narzędzia. Najpierw zapisz, co ma być udowodnione. Przykład: „użytkownik bez uprawnień nie może pobrać danych innego tenant-a”, „migracja zachowuje liczbę zamówień”, „p95 endpointu koszyka nie przekracza 300 ms przy 100 RPS”.\n\n### 2. Dobierz poziom testu\n\n- **Unit/component** — szybka informacja zwrotna i logika lokalna.\n- **Integration/API/contract** — zachowanie między komponentami.\n- **E2E** — krytyczne przepływy użytkownika i integracja całego systemu.\n- **Exploratory/manual** — nieznane ryzyka, UX, edge cases i szybkie uczenie się produktu.\n\n### 3. Zaprojektuj dane i środowisko\n\nDane testowe powinny być izolowane, opisane i możliwe do posprzątania. Jeżeli test używa współdzielonego środowiska, dodaj unikalne identyfikatory, timestampy lub namespace per run.\n\n### 4. Dodaj diagnostykę\n\nDobry test nie tylko failuje — dobry test pomaga zrozumieć dlaczego. Stosuj `test.step`, załączniki, correlation ID, trace, screenshoty, logi request/response i raporty maszynowe.\n\n## Antywzorce\n\n- automatyzowanie wszystkiego na poziomie E2E,\n- ukrywanie niestabilności przez `waitForTimeout`,\n- brak scenariuszy negatywnych,\n- zależność od kolejności testów,\n- brak danych do reprodukcji błędu,\n- testy bez jasnego związku z ryzykiem lub wymaganiem.\n\n## Checklist ukończenia lekcji\n\n- [ ] Potrafisz wyjaśnić, po co ten temat istnieje w strategii jakości.\n- [ ] Umiesz wskazać przynajmniej trzy ryzyka typowe dla tego obszaru.\n- [ ] Potrafisz zaprojektować scenariusz pozytywny, negatywny i brzegowy.\n- [ ] Wiesz, jakie artefakty diagnostyczne powinny zostać po uruchomieniu testu.\n- [ ] Umiesz opisać, kiedy nie automatyzować danego przypadku.\n\n## Słowa kluczowe\n\n`ai-governance`, `privacy`, `security`\n",
    "codeExamples": [
      "// Szablon testu z diagnostyką: Ryzyka AI: prywatność, halucynacje i governance\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Ryzyka AI: prywatność, halucynacje i governance', () => {\n  test('weryfikuje zachowanie i zostawia kontekst diagnostyczny', async ({ page, request }, testInfo) => {\n    const runId = `${testInfo.project.name}-${Date.now()}`;\n\n    await test.step('Arrange: przygotuj dane i korelację', async () => {\n      testInfo.annotations.push({ type: 'runId', description: runId });\n      // TODO: utwórz dane przez API/DB/fixture zamiast używać danych współdzielonych.\n    });\n\n    await test.step('Act: wykonaj operację objętą ryzykiem', async () => {\n      // TODO: zastąp przykładową akcję konkretnym przepływem dla lekcji 27.4.\n      await page.goto('/');\n    });\n\n    await test.step('Assert: sprawdź rezultat widoczny dla użytkownika lub kontraktu', async () => {\n      await expect(page.locator('body')).toBeVisible();\n    });\n\n    await testInfo.attach('context.json', {\n      body: JSON.stringify({ lesson: '27.4', title: 'Ryzyka AI: prywatność, halucynacje i governance', runId }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Mini-checklista jako kod: Ryzyka AI: prywatność, halucynacje i governance\ntype QualityCheck = {\n  area: 'data' | 'assertion' | 'diagnostics' | 'environment';\n  name: string;\n  passed: boolean;\n  evidence?: string;\n};\n\nexport function evaluateReadiness(checks: QualityCheck[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    ready: failed.length === 0,\n    failedAreas: [...new Set(failed.map(check => check.area))],\n    summary: failed.length === 0\n      ? 'Scenariusz gotowy do CI'\n      : `Popraw obszary: ${failed.map(check => check.name).join(', ')}`,\n  };\n}\n\n// Przykład użycia w review:\nconst readiness = evaluateReadiness([\n  { area: 'data', name: 'izolowane dane testowe', passed: true },\n  { area: 'diagnostics', name: 'trace lub attachment', passed: true },\n]);\nconsole.log(readiness.summary);"
    ],
    "exercises": [
      {
        "id": "ex-27-4-1",
        "title": "Mapa ryzyk",
        "description": "Wypisz 5 ryzyk dla tematu „Ryzyka AI: prywatność, halucynacje i governance” i przypisz do każdego konkretną technikę testowania."
      },
      {
        "id": "ex-27-4-2",
        "title": "Scenariusz pozytywny i negatywny",
        "description": "Zaprojektuj dwa scenariusze: happy path oraz przypadek błędu/uprawnień/walidacji."
      },
      {
        "id": "ex-27-4-3",
        "title": "Dane i środowisko",
        "description": "Opisz, jak przygotujesz dane testowe, jak je posprzątasz i jak unikniesz konfliktów między testami."
      },
      {
        "id": "ex-27-4-4",
        "title": "Automatyzacja lub decyzja „nie automatyzować”",
        "description": "Wybierz poziom testu i uzasadnij, dlaczego nie używasz wyłącznie E2E."
      },
      {
        "id": "ex-27-4-5",
        "title": "Diagnostyka awarii",
        "description": "Dodaj plan logów, trace, screenshotów, correlation ID albo metryk potrzebnych do analizy błędu."
      },
      {
        "id": "ex-27-4-6",
        "title": "Code review",
        "description": "Przygotuj krótką checklistę review i oceń przykładowy test lub konfigurację."
      }
    ],
    "quiz": [
      {
        "id": "q27-4-1",
        "question": "Co jest pierwszym krokiem w pracy full stack testera?",
        "options": [
          "Wybór biblioteki",
          "Zrozumienie ryzyka i oczekiwanego rezultatu",
          "Dodanie timeoutów",
          "Uruchomienie wszystkich testów E2E"
        ],
        "correctAnswer": 1,
        "explanation": "Narzędzie dobiera się dopiero po zrozumieniu ryzyka i celu testu."
      },
      {
        "id": "q27-4-2",
        "question": "Kiedy test E2E jest dobrym wyborem?",
        "options": [
          "Dla każdej funkcji pomocniczej",
          "Dla krytycznego przepływu, którego nie da się wiarygodnie sprawdźić niżej",
          "Zawsze zamiast unit testów",
          "Tylko lokalnie"
        ],
        "correctAnswer": 1,
        "explanation": "E2E ma wysoki koszt, więc powinien chronić najważniejsze przepływy i integracje."
      },
      {
        "id": "q27-4-3",
        "question": "Jak zwiększyć wartość diagnostyczną testów w temacie „Ryzyka AI: prywatność, halucynacje i governance”?",
        "options": [
          "Ukryć błędy w catch",
          "Dodać kroki, załączniki, correlation ID i jasne asercje",
          "Wydłużyć globalny timeout",
          "Usunąć raporty"
        ],
        "correctAnswer": 1,
        "explanation": "Diagnostyka skraca czas od awarii do znalezienia przyczyny."
      },
      {
        "id": "q27-4-4",
        "question": "Co zwykle powoduje flaky testy?",
        "options": [
          "Izolowane dane",
          "Asercje na stan końcowy",
          "Współdzielony stan, sztuczne timeouty i zależność od kolejności",
          "Czytelne nazwy testów"
        ],
        "correctAnswer": 2,
        "explanation": "Flaky testy najczęściej wynikają z niedeterministycznych danych, środowiska lub oczekiwań."
      },
      {
        "id": "q27-4-5",
        "question": "Co powinien zawierać dobry bug report?",
        "options": [
          "Tylko screenshot",
          "Kroki reprodukcji, wynik oczekiwany, wynik aktualny, środowisko i dowody",
          "Same logi",
          "Komentarz „nie działa”"
        ],
        "correctAnswer": 1,
        "explanation": "Bug report musi umożliwiać reprodukcję i ocenę wpływu problemu."
      },
      {
        "id": "q27-4-6",
        "question": "Dlaczego scenariusze negatywne są ważne?",
        "options": [
          "Bo zastępują dokumentację",
          "Bo weryfikują granice systemu, walidację i obsługę błędów",
          "Bo są zawsze szybsze",
          "Bo nie wymagają danych"
        ],
        "correctAnswer": 1,
        "explanation": "System musi być poprawny nie tylko dla happy path, ale też dla błędów i nadużyć."
      }
    ],
    "references": [
      {
        "title": "Playwright Documentation",
        "url": "https://playwright.dev/docs/intro"
      },
      {
        "title": "ISTQB Glossary",
        "url": "https://glossary.istqb.org/"
      },
      {
        "title": "OWASP Top 10 for LLM Applications",
        "url": "https://owasp.org/www-project-top-10-for-large-language-model-applications/"
      }
    ],
    "tipsAndTricks": [
      "Dla tematu „Ryzyka AI: prywatność, halucynacje i governance” zawsze zapisz, jakie ryzyko testujesz i jakie ryzyko świadomie zostawiasz poza zakresem.",
      "Jeżeli awaria testu nie daje jasnej hipotezy przyczyny, popraw diagnostykę przed dodaniem kolejnego testu.",
      "Dobieraj poziom testu do kosztu utrzymania: szybkie kontrole niżej, krytyczne przepływy wyżej.",
      "W review pytaj nie tylko „czy test przechodzi?”, ale też „czy będzie czytelny za 6 miesięcy?”."
    ],
    "commonMistakes": [
      {
        "mistake": "Automatyzacja bez zrozumienia ryzyka",
        "solution": "Najpierw zapisz cel testu i kryterium sukcesu, dopiero potem wybierz narzędzie."
      },
      {
        "mistake": "Wszystko jako E2E",
        "solution": "Przenieś szybkie i deterministyczne kontrole na poziom unit, integration albo contract."
      },
      {
        "mistake": "Brak izolacji danych",
        "solution": "Stosuj unikalne dane per run, seedowanie, cleanup albo transakcje rollback."
      },
      {
        "mistake": "Słaba diagnostyka",
        "solution": "Dodaj test.step, trace, logi, attachmenty i identyfikatory korelacyjne."
      }
    ]
  },
  "order": 4,
  "tags": [
    "ai-governance",
    "privacy",
    "security"
  ],
  "difficulty": "intermediate"
};
