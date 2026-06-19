import type { Lesson } from "../../../renderer/types";

export const lesson17_2: Lesson = {
  "id": "17.2",
  "moduleId": 17,
  "title": "Rodzaje testów i piramida testów",
  "duration": "120 min",
  "description": "Unit, integration, contract, API, E2E, smoke, sanity, regression i acceptance testing oraz ich miejsce w strategii jakości.",
  "order": 2,
  "difficulty": "beginner",
  "tags": [
    "test-pyramid",
    "unit-testing",
    "integration-testing",
    "contract-testing",
    "e2e",
    "regression"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz odróżnić najważniejsze rodzaje testów, dobrać właściwy poziom testu do ryzyka oraz wyjaśnić, dlaczego piramida testów jest modelem ekonomii informacji, a nie sztywnym przepisem.",
    "theory": "# Rodzaje testów i piramida testów\n\n## 1. Wprowadzenie: po co klasyfikować testy?\n\nKlasyfikacje testów bywają mylące, jeżeli traktuje się je jak katalog definicji do zapamiętania. Ich prawdziwa wartość polega na czymś innym: pomagają dobrać właściwy sposób sprawdzenia do rodzaju ryzyka. Inaczej testuje się funkcję obliczającą rabat, inaczej kontrakt API, inaczej przepływ płatności, a jeszcze inaczej odporność systemu na awarię zewnętrznej bramki.\n\nFull stack tester powinien rozumieć testy jako warstwy informacji zwrotnej. Każda warstwa ma inną szybkość, koszt utrzymania, dokładność diagnostyczną i poziom realizmu. Test jednostkowy jest szybki i precyzyjny, ale nie mówi, czy cały system działa. Test end-to-end jest realistyczny, ale wolniejszy, droższy i trudniejszy w diagnozie. Dobra strategia nie wybiera jednego poziomu — komponuje je rozsądnie.\n\n## 2. Piramida testów jako model kosztu\n\nPiramida testów sugeruje, że najwięcej powinno być testów niskiego poziomu, mniej testów integracyjnych i stosunkowo niewiele testów E2E. Nie chodzi o magiczne proporcje, lecz o ekonomię. Im wyżej w piramidzie, tym test jest bliższy doświadczeniu użytkownika, ale zwykle wolniejszy, bardziej zależny od środowiska i mniej precyzyjny diagnostycznie.\n\nKlasyczna interpretacja:\n\n- **testy jednostkowe** — szybkie, tanie, precyzyjne; sprawdzają małe fragmenty logiki;\n- **testy integracyjne** — sprawdzają współpracę kilku komponentów, np. serwisu z bazą;\n- **testy kontraktowe** — chronią zgodność między konsumentem i dostawcą API;\n- **testy API** — weryfikują zachowanie usług bez interfejsu użytkownika;\n- **testy E2E** — sprawdzają krytyczne przepływy przez cały system;\n- **testy eksploracyjne** — wykrywają nieznane ryzyka, których nie przewidziano w automatyzacji.\n\nPiramida nie jest dogmatem. W systemach silnie integracyjnych większy nacisk może paść na kontrakty i API. W aplikacji z bardzo złożonym UI większą rolę odegrają testy komponentów i dostępności. Zasada pozostaje jednak ta sama: nie rozwiązuj testem E2E problemu, który można taniej i pewniej wykryć niżej.\n\n## 3. Testy jednostkowe\n\nTest jednostkowy sprawdza niewielką jednostkę zachowania: funkcję, klasę, regułę walidacji, parser, kalkulator ceny. Jego siłą jest szybkość i precyzja. Jeżeli test jednostkowy się nie powiedzie, zwykle wiadomo, gdzie szukać przyczyny.\n\nPrzykładem dobrego kandydata na test jednostkowy jest obliczanie rabatu. Nie ma potrzeby uruchamiać przeglądarki, logować użytkownika i przechodzić przez koszyk tylko po to, aby sprawdzić regułę: „dla zamówień powyżej 500 zł zastosuj 10% rabatu”. Taka reguła powinna być chroniona nisko.\n\n## 4. Testy integracyjne\n\nTest integracyjny sprawdza współpracę elementów: serwisu z repozytorium, endpointu z bazą danych, procesu z kolejką. Jego celem nie jest symulowanie całego świata, ale wykrywanie błędów na granicach komponentów. Błędy integracji są częste: inny format danych, inna transakcja, brak migracji, niepoprawna konfiguracja, zły timeout.\n\n## 5. Testy kontraktowe i API\n\nTesty kontraktowe chronią uzgodnienie między usługami. Konsument API mówi: „potrzebuję pola `status` i `totalPrice` w takim formacie”. Dostawca weryfikuje, czy nadal spełnia tę umowę. Dzięki temu wiele problemów można wykryć przed wdrożeniem, bez uruchamiania pełnego środowiska E2E.\n\nTesty API są natomiast szersze: sprawdzają statusy, body, nagłówki, autoryzację, walidację błędów, idempotencję i kontrakty. Są zwykle szybsze i stabilniejsze niż E2E, dlatego powinny przejmować dużą część odpowiedzialności za logikę backendową.\n\n## 6. Testy E2E\n\nTest E2E powinien chronić przepływy, których awaria byłaby istotna dla użytkownika lub biznesu: rejestrację, zakup, płatność, eksport danych, odzyskanie hasła. Nie powinien jednak duplikować setek wariantów, które można sprawdzić niżej. Dobrze zaprojektowany zestaw E2E jest krótki, stabilny i reprezentuje najważniejsze ścieżki użytkownika.\n\n## 7. Smoke, sanity, regression i acceptance\n\nTe nazwy opisują raczej cel uruchomienia niż poziom techniczny.\n\n- **Smoke tests** odpowiadają na pytanie: czy system w ogóle nadaje się do dalszego testowania?\n- **Sanity tests** sprawdzają wąski zakres po konkretnej zmianie lub poprawce.\n- **Regression tests** chronią przed powrotem starych błędów.\n- **Acceptance tests** potwierdzają spełnienie kryteriów akceptacji biznesowej.\n\nTen sam test może być jednocześnie testem API i częścią regresji. Dlatego warto rozdzielać dwa wymiary: poziom techniczny testu oraz cel jego uruchomienia.\n\n## 8. Case study: checkout w sklepie internetowym\n\nDla przepływu checkout strategia mogłaby wyglądać tak:\n\n- testy jednostkowe: ceny, rabaty, podatki, walidacja kuponu;\n- testy integracyjne: zapis zamówienia, transakcje, rezerwacja magazynu;\n- testy kontraktowe: komunikacja z usługą płatności i faktur;\n- testy API: autoryzacja, statusy błędów, idempotencja płatności;\n- testy E2E: jeden lub dwa krytyczne przepływy zakupu;\n- testy eksploracyjne: nietypowe kupony, cofanie przeglądarki, odświeżenie po płatności;\n- monitoring: błędy płatności, porzucone koszyki, czas odpowiedzi.\n\nTaki rozkład daje dużo większe zaufanie niż kilkadziesiąt testów E2E klikających warianty formularza.\n\n## 9. Podsumowanie\n\nRodzaje testów są narzędziami myślenia. Pomagają świadomie rozłożyć odpowiedzialność między poziomy i uniknąć dwóch skrajności: braku kontroli oraz nadmiaru kosztownej automatyzacji. Full stack tester powinien umieć uzasadnić, dlaczego dany test znajduje się właśnie na tym poziomie, a nie wyżej lub niżej.\n\n## Pytania kontrolne\n\n1. Które ryzyka najlepiej sprawdzać testami jednostkowymi?\n2. Dlaczego test E2E jest kosztowny diagnostycznie?\n3. Czym różni się poziom testu od celu uruchomienia testu?\n4. Kiedy test kontraktowy może zastąpić część testów E2E?\n5. Jak zaprojektować smoke suite dla aplikacji SaaS?\n",
    "codeExamples": [
      "// Przykład: ta sama funkcjonalność na różnych poziomach testów.\n\n// 1. Unit: reguła rabatu\nexport function calculateDiscount(total: number): number {\n  return total >= 500 ? total * 0.1 : 0;\n}\n\n// 2. API: endpoint koszyka\n// await request.post('/api/cart/apply-coupon', { data: { code: 'PROMO10' } });\n\n// 3. E2E: użytkownik widzi obniżoną cenę w checkout\n// await expect(page.getByTestId('order-total')).toContainText('450,00 zł');\n",
      "type TestDecision = {\n  risk: string;\n  preferredLevel: 'unit' | 'integration' | 'contract' | 'api' | 'e2e' | 'exploratory';\n  reason: string;\n};\n\nconst checkoutDecisions: TestDecision[] = [\n  {\n    risk: 'Błędne naliczenie podatku',\n    preferredLevel: 'unit',\n    reason: 'Reguła obliczeniowa jest deterministyczna i tania do sprawdzenia bez UI.',\n  },\n  {\n    risk: 'Brak możliwości złożenia zamówienia przez użytkownika',\n    preferredLevel: 'e2e',\n    reason: 'To krytyczny przepływ biznesowy obejmujący wiele warstw systemu.',\n  },\n];\n"
    ],
    "exercises": [
      {
        "id": "ex-17-2-1",
        "title": "Rozkład testów dla funkcji",
        "description": "Wybierz funkcję, np. reset hasła, i rozpisz testy na poziomach unit, integration, API, E2E i exploratory."
      },
      {
        "id": "ex-17-2-2",
        "title": "Smoke suite",
        "description": "Zaprojektuj zestaw pięciu testów smoke dla aplikacji e-commerce. Uzasadnij, dlaczego każdy z nich jest krytyczny."
      },
      {
        "id": "ex-17-2-3",
        "title": "Redukcja E2E",
        "description": "Weź listę dziesięciu testów E2E i zaproponuj, które można przenieść na niższy poziom."
      },
      {
        "id": "ex-17-2-4",
        "title": "Cel kontra poziom",
        "description": "Dla pięciu przykładów określ osobno poziom techniczny testu i cel jego uruchomienia."
      },
      {
        "id": "ex-17-2-5",
        "title": "Kontrakt zamiast E2E",
        "description": "Opisz sytuację, w której test kontraktowy daje lepszą informację niż test przez UI."
      },
      {
        "id": "ex-17-2-6",
        "title": "Strategia regresji",
        "description": "Zaprojektuj podział regresji na testy przed mergem, nocne i przed wydaniem."
      }
    ],
    "quiz": [
      {
        "id": "q17-2-1",
        "question": "Co najlepiej opisuje piramidę testów?",
        "options": [
          "Sztywny nakaz liczby testów",
          "Model ekonomii informacji i kosztu utrzymania testów",
          "Lista narzędzi testowych",
          "Zasada, że E2E są zawsze najważniejsze"
        ],
        "correctAnswer": 1,
        "explanation": "Piramida pomaga rozkładać testy tak, aby szybkie i precyzyjne kontrole były możliwie nisko."
      },
      {
        "id": "q17-2-2",
        "question": "Który przypadek najlepiej pasuje do testu jednostkowego?",
        "options": [
          "Pełny zakup z płatnością",
          "Obliczenie rabatu dla wartości koszyka",
          "Sprawdzenie działania wszystkich mikroserwisów",
          "Test dostępności całej aplikacji"
        ],
        "correctAnswer": 1,
        "explanation": "Reguły obliczeniowe są zwykle idealnymi kandydatami na testy jednostkowe."
      },
      {
        "id": "q17-2-3",
        "question": "Czym różni się smoke test od testu E2E?",
        "options": [
          "Smoke opisuje cel szybkiej kontroli, E2E poziom techniczny testu",
          "To dokładnie to samo",
          "Smoke zawsze musi być manualny",
          "E2E nigdy nie może być smoke testem"
        ],
        "correctAnswer": 0,
        "explanation": "Smoke suite może zawierać testy E2E, API lub inne — nazwa opisuje cel uruchomienia."
      },
      {
        "id": "q17-2-4",
        "question": "Dlaczego nie warto wszystkiego testować przez UI?",
        "options": [
          "Bo UI nigdy nie ma błędów",
          "Bo testy UI są zwykle wolniejsze, droższe i mniej precyzyjne diagnostycznie",
          "Bo Playwright nie obsługuje UI",
          "Bo użytkownicy nie korzystają z UI"
        ],
        "correctAnswer": 1,
        "explanation": "Testy przez UI są potrzebne, lecz powinny chronić przede wszystkim krytyczne przepływy."
      },
      {
        "id": "q17-2-5",
        "question": "Jaki problem rozwiązują testy kontraktowe?",
        "options": [
          "Sprawdzają wygląd przycisków",
          "Chronią zgodność oczekiwań między konsumentem i dostawcą API",
          "Zastępują monitoring",
          "Służą tylko do testowania baz danych"
        ],
        "correctAnswer": 1,
        "explanation": "Testy kontraktowe wykrywają niezgodności interfejsów usług przed pełną integracją."
      },
      {
        "id": "q17-2-6",
        "question": "Kiedy sanity test jest użyteczny?",
        "options": [
          "Po konkretnej poprawce, aby szybko sprawdzić wąski obszar",
          "Tylko raz w roku",
          "Wyłącznie dla testów wydajnościowych",
          "Jako pełna regresja całego systemu"
        ],
        "correctAnswer": 0,
        "explanation": "Sanity test daje szybką informację, czy konkretna zmiana zachowuje się rozsądnie."
      },
      {
        "id": "q17-2-7",
        "question": "Co jest główną zaletą testów integracyjnych?",
        "options": [
          "Nie wymagają żadnego środowiska",
          "Wykrywają błędy na granicach komponentów",
          "Zawsze są szybsze od unit testów",
          "Nie potrzebują danych"
        ],
        "correctAnswer": 1,
        "explanation": "Integracja często psuje się na granicach: formaty, konfiguracja, transakcje, zależności."
      },
      {
        "id": "q17-2-8",
        "question": "Jak wybrać poziom testu?",
        "options": [
          "Zawsze najwyższy możliwy",
          "Najtańszy poziom, który daje wiarygodną informację o ryzyku",
          "Losowo",
          "Tylko zgodnie z preferencją testera"
        ],
        "correctAnswer": 1,
        "explanation": "Dobór poziomu testu jest decyzją ekonomiczną i diagnostyczną."
      }
    ],
    "references": [
      {
        "title": "ISTQB Glossary",
        "url": "https://glossary.istqb.org/",
        "description": "Słownik pojęć testowych przydatny do ujednolicania terminologii w zespole."
      },
      {
        "title": "Agile Testing Quadrants",
        "url": "https://lisacrispin.com/agile-testing-quadrants/",
        "description": "Klasyczny model rozmowy o różnych rodzajach testów w zespołach zwinnych."
      },
      {
        "title": "Google Testing Blog",
        "url": "https://testing.googleblog.com/",
        "description": "Praktyczne artykuły o strategii testów, utrzymywalności i kosztach jakości."
      }
    ],
    "tipsAndTricks": [
      "Jeżeli test E2E sprawdza tylko regułę obliczeniową, prawdopodobnie znajduje się za wysoko.",
      "Smoke suite powinna być krótka, stabilna i bezwzględnie związana z gotowością systemu do dalszych testów.",
      "Testy kontraktowe są szczególnie cenne tam, gdzie wiele zespołów rozwija usługi niezależnie.",
      "Przegląd regresji powinien obejmować usuwanie testów, które nie dostarczają już istotnej informacji."
    ],
    "commonMistakes": [
      {
        "mistake": "Mylenie celu testu z poziomem testu",
        "solution": "Oddziel nazwy typu smoke/regression od poziomów unit/API/E2E."
      },
      {
        "mistake": "Nadmierna liczba E2E",
        "solution": "Przenieś walidacje reguł, kontraktów i statusów na niższe poziomy."
      },
      {
        "mistake": "Brak testów negatywnych w API",
        "solution": "Sprawdzaj autoryzację, walidację wejścia i błędne stany, nie tylko happy path."
      },
      {
        "mistake": "Regresja jako niekontrolowany worek testów",
        "solution": "Podziel regresję według ryzyka, częstotliwości i czasu wykonania."
      }
    ]
  }
};
