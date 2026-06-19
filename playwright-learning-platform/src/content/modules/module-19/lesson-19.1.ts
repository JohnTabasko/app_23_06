import type { Lesson } from "../../../renderer/types";

export const lesson19_1: Lesson = {
  "id": "19.1",
  "moduleId": 19,
  "title": "Vitest/Jest fundamentals",
  "duration": "135 min",
  "description": "Struktura testów jednostkowych, matchery, setup, coverage, testowanie funkcji domenowych i rola testów unit w piramidzie testów.",
  "order": 1,
  "difficulty": "intermediate",
  "tags": [
    "vitest",
    "jest",
    "unit-testing",
    "matchers",
    "coverage",
    "test-pyramid"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaprojektować testy jednostkowe dla logiki domenowej, używać matcherów i setupu testowego, interpretować coverage oraz odróżnić wartościowy test unit od testu kruchego i nadmiernie związanego z implementacją.",
    "theory": "# Vitest/Jest fundamentals\n\n## 1. Miejsce testów jednostkowych w strategii jakości\n\nTest jednostkowy jest najniższą, najszybszą i zwykle najbardziej precyzyjną formą automatycznej informacji zwrotnej. Nie mówi, czy cały system działa, ale bardzo dobrze odpowiada na pytanie: czy dana reguła, funkcja albo niewielki fragment logiki zachowuje się zgodnie z oczekiwaniem. W dojrzałej strategii testów to właśnie testy jednostkowe przejmują ciężar walidacji reguł biznesowych, transformacji danych, walidatorów, parserów, kalkulatorów, mapperów i funkcji pomocniczych.\n\nFull stack tester powinien znać testy jednostkowe nie po to, aby zastąpić programistów, lecz aby świadomie dobierać poziom testu. Jeżeli reguła rabatu może być sprawdzona w 5 milisekund bez przeglądarki i bazy danych, test E2E jest nadmiarowy. Test E2E może potwierdzić przepływ zakupu, ale to test jednostkowy powinien chronić szczegóły obliczeń.\n\n## 2. Anatomia testu jednostkowego\n\nKlasyczny test ma strukturę Arrange–Act–Assert:\n\n- **Arrange** — przygotowanie danych i zależności;\n- **Act** — wykonanie testowanej operacji;\n- **Assert** — sprawdzenie rezultatu.\n\nTa struktura nie jest formalnością. Pomaga czytelnikowi zrozumieć intencję testu. Test jednostkowy powinien być krótki, deterministyczny i jednoznaczny. Gdy taki test pada, komunikat powinien wskazywać konkretną regułę, a nie zmuszać do analizy połowy systemu.\n\n## 3. Matchery i język asercji\n\nVitest i Jest oferują bogaty zestaw matcherów: `toBe`, `toEqual`, `toContain`, `toThrow`, `toMatchObject`, `toHaveLength`. Dobór matchera wpływa na czytelność testu. `toBe` sprawdza identyczność wartości prymitywnych lub referencji, `toEqual` porównuje strukturę obiektów, `toMatchObject` pozwala sprawdzić istotny fragment większej odpowiedzi.\n\nDobry test sprawdza to, co jest istotne dla zachowania, a nie przypadkowe szczegóły implementacyjne. Jeżeli testujemy wynik obliczenia ceny, nie powinniśmy asercją wiązać się z kolejnością prywatnych wywołań wewnątrz funkcji.\n\n## 4. Test data i przypadki tabelaryczne\n\nDla wielu reguł warto stosować testy tabelaryczne. Zamiast pisać pięć niemal identycznych testów, przygotowujemy listę przypadków i uruchamiamy tę samą logikę dla różnych danych. To szczególnie przydatne przy wartościach brzegowych, klasach równoważności i tablicach decyzyjnych.\n\n## 5. Coverage: pomocna metryka, nie cel sam w sobie\n\nCoverage pokazuje, które linie, gałęzie lub funkcje zostały wykonane podczas testów. Jest przydatny, ale bywa nadużywany. 100% coverage nie oznacza, że system jest dobrze przetestowany. Można wykonać linię kodu bez sensownej asercji. Można też mieć niski coverage w module infrastrukturalnym, który jest dobrze chroniony testami integracyjnymi.\n\nCoverage należy traktować jako wskaźnik rozmowy: gdzie mamy ślepe plamy, a gdzie testy istnieją tylko dla statystyki?\n\n## 6. Case study: rabat w koszyku\n\nZałóżmy, że sklep ma regułę: klient Premium otrzymuje 10% rabatu, ale kod promocyjny może zwiększyć rabat do 15%; rabat nie może przekroczyć 200 zł. Sprawdzanie wszystkich wariantów przez UI byłoby powolne i kruche. Test jednostkowy pozwala szybko pokryć granice i kombinacje.\n\nW E2E zostawiamy jeden przepływ potwierdzający, że rabat jest widoczny użytkownikowi. Szczegółowa matematyka pozostaje w testach unit.\n\n## 7. Podsumowanie\n\nTesty jednostkowe są narzędziem szybkiej, precyzyjnej kontroli logiki. Ich wartość zależy od jakości asercji, doboru przypadków i niezależności od implementacyjnych detali. Full stack tester powinien umieć rozpoznać, kiedy test jednostkowy jest lepszym wyborem niż droższy test wyższego poziomu.\n\n## Pytania kontrolne\n\n1. Jakie cechy ma dobry test jednostkowy?\n2. Dlaczego coverage nie jest samodzielną miarą jakości?\n3. Kiedy użyć `toEqual`, a kiedy `toMatchObject`?\n4. Jak testy tabelaryczne pomagają w projektowaniu przypadków?\n5. Które elementy checkoutu powinny być testowane jednostkowo?\n",
    "codeExamples": [
      "import { describe, expect, it } from 'vitest';\n\ntype CustomerType = 'regular' | 'premium';\n\nexport function calculateDiscount(total: number, customer: CustomerType, promoCode?: string): number {\n  const baseRate = customer === 'premium' ? 0.1 : 0;\n  const promoRate = promoCode === 'PROMO15' ? 0.15 : baseRate;\n  return Math.min(total * promoRate, 200);\n}\n\ndescribe('calculateDiscount', () => {\n  it.each([\n    { total: 100, customer: 'regular' as const, promoCode: undefined, expected: 0 },\n    { total: 100, customer: 'premium' as const, promoCode: undefined, expected: 10 },\n    { total: 1000, customer: 'premium' as const, promoCode: 'PROMO15', expected: 150 },\n    { total: 3000, customer: 'premium' as const, promoCode: 'PROMO15', expected: 200 },\n  ])('returns $expected for %#', ({ total, customer, promoCode, expected }) => {\n    expect(calculateDiscount(total, customer, promoCode)).toBe(expected);\n  });\n});",
      "// Przykład asercji częściowej dla dużego obiektu.\nexpect(order).toMatchObject({\n  status: 'paid',\n  customer: {\n    type: 'premium',\n  },\n});\n\n// Test nie wiąże się z polami nieistotnymi dla scenariusza,\n// np. identyfikatorem technicznym albo datą aktualizacji.\n"
    ],
    "exercises": [
      {
        "id": "ex-19-1-1",
        "title": "Reguła rabatu",
        "description": "Napisz testy tabelaryczne dla funkcji naliczającej rabat z limitem maksymalnym."
      },
      {
        "id": "ex-19-1-2",
        "title": "Dobór matcherów",
        "description": "Dla pięciu asercji wybierz właściwy matcher i uzasadnij decyzję."
      },
      {
        "id": "ex-19-1-3",
        "title": "Granice i klasy",
        "description": "Zaprojektuj testy jednostkowe dla walidacji wieku 18–99."
      },
      {
        "id": "ex-19-1-4",
        "title": "Coverage review",
        "description": "Przeanalizuj raport coverage i wskaż miejsca, gdzie brakuje sensownych asercji."
      },
      {
        "id": "ex-19-1-5",
        "title": "Refaktor testu",
        "description": "Przepisz długi test z wieloma przypadkami na test tabelaryczny."
      },
      {
        "id": "ex-19-1-6",
        "title": "Unit czy E2E",
        "description": "Wskaż, które elementy procesu checkout powinny być testowane jednostkowo, a które E2E."
      }
    ],
    "quiz": [
      {
        "id": "q19-1-1",
        "question": "Co jest główną zaletą testów jednostkowych?",
        "options": [
          "Realizm pełnego systemu",
          "Szybkość i precyzyjna diagnoza logiki",
          "Brak potrzeby asercji",
          "Zastąpienie wszystkich innych testów"
        ],
        "correctAnswer": 1,
        "explanation": "Testy unit szybko wskazują problem w małej jednostce zachowania."
      },
      {
        "id": "q19-1-2",
        "question": "Co oznacza struktura Arrange–Act–Assert?",
        "options": [
          "Przygotowanie, wykonanie i sprawdzenie",
          "Instalację, deploy i monitoring",
          "Trzy typy commitów",
          "Rodzaj coverage"
        ],
        "correctAnswer": 0,
        "explanation": "AAA porządkuje narrację testu."
      },
      {
        "id": "q19-1-3",
        "question": "Dlaczego 100% coverage nie gwarantuje jakości?",
        "options": [
          "Bo coverage nie mówi, czy asercje sprawdzają sensowne zachowanie",
          "Bo coverage zawsze jest błędny",
          "Bo działa tylko w E2E",
          "Bo usuwa testy"
        ],
        "correctAnswer": 0,
        "explanation": "Kod może być wykonany bez wartościowej weryfikacji."
      },
      {
        "id": "q19-1-4",
        "question": "Kiedy użyć testów tabelarycznych?",
        "options": [
          "Gdy ta sama reguła ma wiele wariantów danych",
          "Tylko przy screenshotach",
          "Nigdy w TypeScript",
          "Wyłącznie w testach manualnych"
        ],
        "correctAnswer": 0,
        "explanation": "Testy tabelaryczne redukują duplikację i ujawniają przypadki."
      },
      {
        "id": "q19-1-5",
        "question": "Który element checkoutu najlepiej testować jednostkowo?",
        "options": [
          "Obliczanie rabatu",
          "Pełną płatność przez UI",
          "Logowanie przez przeglądarkę",
          "Renderowanie całego portalu"
        ],
        "correctAnswer": 0,
        "explanation": "Reguła obliczeniowa jest deterministyczna i tania do sprawdzenia nisko."
      },
      {
        "id": "q19-1-6",
        "question": "Jaki jest częsty antywzorzec testu unit?",
        "options": [
          "Testowanie prywatnych szczegółów implementacji zamiast zachowania",
          "Użycie danych brzegowych",
          "Czytelna nazwa testu",
          "Asercja wyniku"
        ],
        "correctAnswer": 0,
        "explanation": "Test związany z implementacją utrudnia refaktor bez zmiany zachowania."
      },
      {
        "id": "q19-1-7",
        "question": "Do czego służy toMatchObject?",
        "options": [
          "Do sprawdzenia istotnego fragmentu obiektu",
          "Do kliknięcia przycisku",
          "Do instalacji zależności",
          "Do uruchomienia CI"
        ],
        "correctAnswer": 0,
        "explanation": "Matcher pozwala uniknąć wiązania testu z nieistotnymi polami."
      },
      {
        "id": "q19-1-8",
        "question": "Co powinien komunikować dobry test jednostkowy?",
        "options": [
          "Konkretną regułę i oczekiwany rezultat",
          "Nazwę IDE autora",
          "Kolor tła aplikacji",
          "Losową wartość"
        ],
        "correctAnswer": 0,
        "explanation": "Nazwa i asercje powinny opisywać zachowanie domenowe."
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
      "Test jednostkowy powinien padać z powodu jednej reguły, nie całego systemu.",
      "Jeżeli test unit wymaga bazy i przeglądarki, prawdopodobnie nie jest unit.",
      "Coverage traktuj jako mapę pytań, nie jako medal jakości.",
      "Testy tabelaryczne świetnie łączą się z technikami projektowania przypadków."
    ],
    "commonMistakes": [
      {
        "mistake": "Testowanie implementacji",
        "solution": "Sprawdzaj rezultat widoczny w API funkcji, nie prywatne kroki."
      },
      {
        "mistake": "Brak przypadków brzegowych",
        "solution": "Dodaj dane wynikające z klas równoważności i wartości brzegowych."
      },
      {
        "mistake": "Ślepa pogoń za coverage",
        "solution": "Oceniaj jakość asercji i pokrycie ryzyka."
      },
      {
        "mistake": "Duplikacja testów",
        "solution": "Użyj testów tabelarycznych lub helperów danych."
      }
    ]
  }
};
