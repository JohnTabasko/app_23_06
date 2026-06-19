import type { Lesson } from "../../../renderer/types";

export const lesson17_3: Lesson = {
  "id": "17.3",
  "moduleId": 17,
  "title": "Techniki projektowania testów",
  "duration": "135 min",
  "description": "Klasy równoważności, wartości brzegowe, tablice decyzyjne, przejścia stanów, pairwise testing i projektowanie danych testowych.",
  "order": 3,
  "difficulty": "beginner",
  "tags": [
    "test-design",
    "equivalence-partitioning",
    "boundary-value-analysis",
    "decision-table",
    "state-transition",
    "pairwise"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz projektować przypadki testowe metodycznie, ograniczać liczbę testów bez utraty pokrycia ryzyk oraz dobierać technikę projektowania do charakteru funkcjonalności.",
    "theory": "# Techniki projektowania testów\n\n## 1. Wprowadzenie: mniej testów, więcej informacji\n\nPoczątkujący tester często próbuje testować przez wyliczenie przykładów: wpiszę taką wartość, potem inną, potem jeszcze jedną. To naturalny początek, ale w większym systemie szybko prowadzi do chaosu. Liczba możliwych danych, stanów i kombinacji rośnie zbyt szybko. Potrzebujemy technik, które pozwalają wybierać przypadki reprezentatywne.\n\nTechniki projektowania testów są narzędziami redukcji nieskończoności. Nie gwarantują wykrycia każdego błędu, ale pomagają pokryć najważniejsze klasy ryzyka w sposób świadomy, uzasadniony i komunikowalny.\n\n## 2. Klasy równoważności\n\nKlasa równoważności to zbiór danych, które z punktu widzenia testowanej reguły powinny być traktowane tak samo. Jeżeli pole wieku akceptuje wartości od 18 do 99, to wartości 20, 35 i 70 należą do tej samej poprawnej klasy. Nie musimy testować każdej z nich, aby uzyskać podstawowe zaufanie do reguły.\n\nDla tego pola możemy wyróżnić klasy:\n\n- poniżej minimum: `wiek < 18`;\n- poprawny zakres: `18 <= wiek <= 99`;\n- powyżej maksimum: `wiek > 99`;\n- brak wartości;\n- wartość nienumeryczna, jeżeli formularz lub API może ją otrzymać.\n\nW praktyce klasy równoważności pomagają redukować liczbę przypadków i jednocześnie unikać losowego wyboru danych.\n\n## 3. Analiza wartości brzegowych\n\nWartości brzegowe są szczególnie podatne na błędy. Programiści często mylą `>` z `>=`, źle obsługują puste kolekcje, pierwszy element, ostatni element, maksymalną długość tekstu albo przełom dat. Dlatego dla zakresu 18–99 warto sprawdzić: 17, 18, 19, 98, 99, 100.\n\nTechnika wartości brzegowych jest jedną z najbardziej praktycznych w codziennej pracy testera. Sprawdza się w formularzach, API, walidacjach, limitach biznesowych, paginacji, rabatach i datach.\n\n## 4. Tablice decyzyjne\n\nTablica decyzyjna porządkuje reguły, które zależą od kilku warunków. Zamiast opisywać je w długim tekście, tworzymy tabelę warunków i oczekiwanych rezultatów.\n\nPrzykład dla darmowej dostawy:\n\n| Wartość koszyka >= 200 zł | Klient Premium | Kod promocyjny FreeShip | Darmowa dostawa |\n|---|---|---|---|\n| tak | nie | nie | tak |\n| nie | tak | nie | tak |\n| nie | nie | tak | tak |\n| nie | nie | nie | nie |\n\nTaka tabela ujawnia luki w wymaganiach. Jeżeli produkt owner nie potrafi wypełnić komórki, znaleźliśmy problem przed implementacją.\n\n## 5. Przejścia stanów\n\nNiektóre systemy są przede wszystkim maszynami stanów. Zamówienie może być nowe, opłacone, wysłane, anulowane, zwrócone. Błędy często pojawiają się nie w samym stanie, lecz w nielegalnym przejściu: anulowanie wysłanego zamówienia, ponowna płatność zamówienia opłaconego albo zwrot przed wysyłką.\n\nTestowanie przejść stanów wymaga dwóch elementów: listy stanów oraz listy dozwolonych i zabronionych przejść. Dobre testy obejmują oba rodzaje: potwierdzają ścieżki prawidłowe i pilnują, aby system odrzucał przejścia niedozwolone.\n\n## 6. Pairwise testing\n\nJeżeli mamy wiele parametrów, pełna kombinatoryka szybko staje się nierealna. Dla pięciu pól po cztery wartości każde otrzymujemy 1024 kombinacje. Pairwise testing opiera się na obserwacji, że wiele błędów wynika z interakcji par parametrów. Zamiast sprawdzać wszystko, dobieramy zestaw przypadków tak, aby każda para wartości wystąpiła przynajmniej raz.\n\nNie jest to technika idealna dla ryzyk krytycznych, ale jest bardzo użyteczna przy konfiguracjach, filtrach, ustawieniach konta, wariantach przeglądarek i macierzach urządzeń.\n\n## 7. Case study: walidacja rejestracji\n\nFormularz rejestracji ma pola: e-mail, hasło, wiek, kraj i zgody marketingowe. Naiwne podejście prowadzi do dziesiątek przypadków bez jasnego uzasadnienia. Metodyczne podejście wygląda inaczej:\n\n- e-mail: poprawny, bez `@`, domena nieistniejąca, pusty;\n- hasło: za krótkie, minimalna długość, maksymalna długość, brak znaku specjalnego;\n- wiek: 17, 18, 99, 100;\n- kraj: obsługiwany, nieobsługiwany;\n- zgody: wymagane zaakceptowane lub niezaakceptowane.\n\nNastępnie reguły zależne od kilku pól zapisujemy jako tablicę decyzyjną, a warianty konfiguracji możemy ograniczyć techniką pairwise.\n\n## 8. Podsumowanie\n\nProjektowanie testów to sztuka wyboru. Dobry tester nie próbuje sprawdzić wszystkiego; próbuje sprawdzić to, co reprezentuje największe ryzyko i największą wartość informacyjną. Techniki takie jak klasy równoważności, wartości brzegowe, tablice decyzyjne, przejścia stanów i pairwise pozwalają prowadzić tę selekcję w sposób profesjonalny.\n\n## Pytania kontrolne\n\n1. Jakie klasy równoważności można wyróżnić dla pola „liczba produktów w koszyku”?\n2. Dlaczego wartości brzegowe są częstym źródłem błędów?\n3. Kiedy tablica decyzyjna jest czytelniejsza niż opis tekstowy?\n4. Jakie nielegalne przejścia stanów mogą wystąpić w procesie zamówienia?\n5. Jakie ograniczenia ma pairwise testing?\n",
    "codeExamples": [
      "// Przykład: generowanie przypadków dla wartości brzegowych.\nfunction boundaryValues(min: number, max: number): number[] {\n  return [min - 1, min, min + 1, max - 1, max, max + 1];\n}\n\nconst ageCases = boundaryValues(18, 99);\nconsole.log(ageCases); // [17, 18, 19, 98, 99, 100]\n",
      "// Przykład: tablica decyzyjna jako dane testowe.\ntype ShippingRuleCase = {\n  cartTotal: number;\n  premium: boolean;\n  freeShippingCode: boolean;\n  expectedFreeShipping: boolean;\n};\n\nconst cases: ShippingRuleCase[] = [\n  { cartTotal: 250, premium: false, freeShippingCode: false, expectedFreeShipping: true },\n  { cartTotal: 100, premium: true, freeShippingCode: false, expectedFreeShipping: true },\n  { cartTotal: 100, premium: false, freeShippingCode: true, expectedFreeShipping: true },\n  { cartTotal: 100, premium: false, freeShippingCode: false, expectedFreeShipping: false },\n];\n"
    ],
    "exercises": [
      {
        "id": "ex-17-3-1",
        "title": "Klasy równoważności",
        "description": "Wyznacz klasy równoważności dla pola hasła z wymaganiami: 12–64 znaki, wielka litera, cyfra, znak specjalny."
      },
      {
        "id": "ex-17-3-2",
        "title": "Wartości brzegowe",
        "description": "Zaprojektuj przypadki brzegowe dla paginacji przy parametrach page i pageSize."
      },
      {
        "id": "ex-17-3-3",
        "title": "Tablica decyzyjna",
        "description": "Utwórz tablicę decyzyjną dla rabatu zależnego od wartości koszyka, typu klienta i kodu promocyjnego."
      },
      {
        "id": "ex-17-3-4",
        "title": "Przejścia stanów",
        "description": "Narysuj stany zamówienia i wskaż co najmniej trzy przejścia niedozwolone."
      },
      {
        "id": "ex-17-3-5",
        "title": "Pairwise",
        "description": "Dla formularza z czterema polami po trzy wartości zaproponuj zredukowany zestaw przypadków pairwise."
      },
      {
        "id": "ex-17-3-6",
        "title": "Uzasadnienie wyboru",
        "description": "Wybierz technikę projektowania dla funkcji resetu hasła i uzasadnij decyzję."
      }
    ],
    "quiz": [
      {
        "id": "q17-3-1",
        "question": "Czym jest klasa równoważności?",
        "options": [
          "Zbiorem danych traktowanych przez system tak samo",
          "Listą wszystkich testów E2E",
          "Raportem z błędów",
          "Rodzajem mocka"
        ],
        "correctAnswer": 0,
        "explanation": "Klasa równoważności pozwala wybrać reprezentatywne dane zamiast testować każdą wartość."
      },
      {
        "id": "q17-3-2",
        "question": "Dlaczego testujemy wartości brzegowe?",
        "options": [
          "Bo zawsze są najłatwiejsze",
          "Bo błędy często pojawiają się na granicach zakresów",
          "Bo zastępują wszystkie inne testy",
          "Bo wymagają UI"
        ],
        "correctAnswer": 1,
        "explanation": "Granice zakresów są miejscem częstych pomyłek implementacyjnych."
      },
      {
        "id": "q17-3-3",
        "question": "Kiedy warto użyć tablicy decyzyjnej?",
        "options": [
          "Gdy rezultat zależy od kombinacji kilku warunków",
          "Gdy mamy jeden prosty input",
          "Tylko dla testów wydajności",
          "Wyłącznie w SQL"
        ],
        "correctAnswer": 0,
        "explanation": "Tablice decyzyjne porządkują reguły zależne od wielu warunków."
      },
      {
        "id": "q17-3-4",
        "question": "Co jest istotą testowania przejść stanów?",
        "options": [
          "Sprawdzanie tylko stanu początkowego",
          "Weryfikacja dozwolonych i niedozwolonych przejść między stanami",
          "Pomiar czasu odpowiedzi",
          "Testowanie kolorów UI"
        ],
        "correctAnswer": 1,
        "explanation": "Błędy często pojawiają się w nielegalnych przejściach, nie tylko w samych stanach."
      },
      {
        "id": "q17-3-5",
        "question": "Do czego służy pairwise testing?",
        "options": [
          "Do pełnego sprawdzenia wszystkich kombinacji",
          "Do redukcji kombinacji przy zachowaniu pokrycia par wartości",
          "Do testowania tylko dwóch użytkowników",
          "Do zastąpienia analizy ryzyka"
        ],
        "correctAnswer": 1,
        "explanation": "Pairwise ogranicza liczbę przypadków, zachowując pokrycie par parametrów."
      },
      {
        "id": "q17-3-6",
        "question": "Która technika najlepiej pasuje do pola wieku 18–99?",
        "options": [
          "Analiza wartości brzegowych",
          "Testy wizualne",
          "Monitoring produkcji",
          "Chaos engineering"
        ],
        "correctAnswer": 0,
        "explanation": "Zakres liczbowy jest klasycznym kandydatem do testów brzegowych."
      },
      {
        "id": "q17-3-7",
        "question": "Jaki jest częsty błąd przy projektowaniu testów?",
        "options": [
          "Uzasadnienie wyboru danych",
          "Losowy wybór przypadków bez odniesienia do ryzyka",
          "Użycie tablicy decyzyjnej",
          "Weryfikacja scenariuszy negatywnych"
        ],
        "correctAnswer": 1,
        "explanation": "Przypadki testowe powinny wynikać z techniki lub ryzyka, nie z przypadkowej intuicji."
      },
      {
        "id": "q17-3-8",
        "question": "Czy jedna technika projektowania wystarcza dla złożonej funkcji?",
        "options": [
          "Zawsze tak",
          "Zwykle nie; często łączy się kilka technik",
          "Tylko gdy testujemy API",
          "Nie wolno łączyć technik"
        ],
        "correctAnswer": 1,
        "explanation": "Złożone funkcje wymagają połączenia klas, granic, stanów i decyzji."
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
      "Jeśli nie potrafisz uzasadnić danych testowych, prawdopodobnie wybrałeś je przypadkowo.",
      "Dla każdej walidacji liczbowej automatycznie pytaj o wartości: min-1, min, min+1, max-1, max, max+1.",
      "Tablica decyzyjna jest świetnym narzędziem rozmowy z analitykiem lub product ownerem.",
      "Pairwise redukuje liczbę testów, ale nie zastępuje testów ryzyk krytycznych."
    ],
    "commonMistakes": [
      {
        "mistake": "Testowanie wielu podobnych wartości z tej samej klasy",
        "solution": "Wybierz reprezentanta klasy i skup się na granicach oraz klasach niepoprawnych."
      },
      {
        "mistake": "Brak scenariuszy niedozwolonych przejść",
        "solution": "Dla procesów stanowych testuj zarówno przejścia legalne, jak i odrzucane."
      },
      {
        "mistake": "Nadmierna kombinatoryka",
        "solution": "Użyj pairwise albo analizy ryzyka, aby ograniczyć liczbę przypadków."
      },
      {
        "mistake": "Projektowanie przypadków po implementacji bez rozmowy o wymaganiach",
        "solution": "Używaj technik projektowania już podczas refinementu."
      }
    ]
  }
};
