import type { Lesson } from "../../../renderer/types";

export const lesson17_1: Lesson = {
  "id": "17.1",
  "moduleId": 17,
  "title": "Rola testera i strategia jakości",
  "duration": "120 min",
  "description": "Jakość produktu, odpowiedzialności testera, shift-left, strategia testów, ryzyko, Definition of Done i rozmowa o jakości w zespole.",
  "order": 1,
  "difficulty": "beginner",
  "tags": [
    "qa",
    "quality",
    "strategy",
    "shift-left",
    "risk-based-testing",
    "definition-of-done"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz rolę testera jako inżyniera informacji o jakości, potrafisz zaprojektować zarys strategii testów dla funkcjonalności oraz wiesz, jak rozmawiać z zespołem o ryzyku, kosztach i kryteriach gotowości.",
    "theory": "# Rola testera i strategia jakości\n\n## 1. Wprowadzenie: tester jako inżynier informacji\n\nW dojrzałym zespole tester nie jest osobą, która „na końcu sprawdza, czy działa”. Taki obraz roli testera pochodzi z czasów, w których jakość traktowano jak bramkę stojącą na końcu procesu wytwórczego. W nowoczesnym wytwarzaniu oprogramowania jakość jest własnością całego systemu pracy: sposobu formułowania wymagań, projektowania architektury, pisania kodu, przeglądu zmian, automatyzacji, obserwowalności i kultury komunikacji.\n\nTester wnosi do tego systemu szczególną perspektywę: myśli o ryzyku, niejednoznaczności i konsekwencjach błędu. Jego zadaniem nie jest udowodnienie, że aplikacja jest doskonała, ponieważ takiego dowodu w praktyce nie da się przeprowadzić. Zadaniem testera jest dostarczenie wiarygodnej informacji, która pozwala zespołowi podjąć rozsądną decyzję: wdrażać, poprawiać, ograniczać zakres, monitorować albo wrócić do rozmowy o wymaganiach.\n\nW tym sensie testowanie jest działalnością poznawczą. Każdy test jest pytaniem zadanym systemowi. Dobra strategia jakości polega na tym, aby zadawać pytania najważniejsze, w odpowiedniej kolejności i przy możliwie niskim koszcie.\n\n## 2. Czym jest jakość produktu?\n\nJakość nie oznacza wyłącznie braku błędów. Produkt może nie zawierać oczywistych defektów technicznych, a mimo to być nieużyteczny, zbyt wolny, niedostępny dla części użytkowników, trudny do utrzymania albo niezgodny z regulacjami. Dlatego jakość warto rozpatrywać wielowymiarowo.\n\nNajczęściej analizujemy ją przez następujące perspektywy:\n\n- **poprawność funkcjonalną** — czy system robi to, co obiecuje;\n- **niezawodność** — czy zachowuje się przewidywalnie w czasie i pod obciążeniem;\n- **użyteczność** — czy użytkownik potrafi osiągnąć cel bez zbędnego wysiłku;\n- **wydajność** — czy czas odpowiedzi i zużycie zasobów mieszczą się w akceptowalnych granicach;\n- **bezpieczeństwo** — czy system chroni dane, uprawnienia i integralność procesów;\n- **dostępność** — czy produkt jest używalny dla osób z różnymi potrzebami i ograniczeniami;\n- **utrzymywalność** — czy kod, testy i infrastruktura pozwalają bezpiecznie wprowadzać zmiany;\n- **obserwowalność** — czy potrafimy zrozumieć zachowanie systemu po jego uruchomieniu.\n\nFull stack tester powinien umieć poruszać się między tymi wymiarami. Nie musi być specjalistą od każdego z nich w równym stopniu, ale powinien rozumieć, kiedy dany wymiar staje się źródłem istotnego ryzyka.\n\n## 3. Strategia testów: mapa, nie lista życzeń\n\nStrategia testów jest świadomym opisem tego, **co będziemy sprawdzać, dlaczego, jakimi metodami i z jakim poziomem zaufania**. Nie jest listą wszystkich możliwych testów. Taka lista byłaby nieskończona i bezużyteczna. Strategia jest raczej mapą ryzyka: pomaga zdecydować, gdzie inwestować czas, a gdzie wystarczy lżejsza kontrola.\n\nDobra strategia odpowiada na pytania:\n\n1. Jakie są najważniejsze przepływy biznesowe?\n2. Które awarie byłyby najkosztowniejsze dla użytkownika, firmy lub zespołu?\n3. Które obszary zmieniają się najczęściej?\n4. Gdzie mamy najmniej wiedzy albo najwięcej zależności zewnętrznych?\n5. Jakie testy powinny działać przed mergem, jakie po mergu, a jakie okresowo?\n6. Jakie sygnały diagnostyczne będą dostępne, gdy test się nie powiedzie?\n7. Kto odpowiada za utrzymanie danego poziomu testów?\n\nW praktyce strategia testów powinna być dokumentem żywym. Krótki, aktualny dokument jest cenniejszy niż obszerna specyfikacja, której nikt nie czyta.\n\n## 4. Shift-left i shift-right\n\nPojęcie **shift-left** oznacza przesuwanie rozmowy o jakości jak najwcześniej: do etapu wymagań, projektowania API, modelowania danych i code review. Im wcześniej wykryjemy niejednoznaczność, tym tańsza będzie korekta. Tester uczestniczący w refinementach może wykryć błąd logiczny zanim powstanie kod, test albo migracja bazy danych.\n\nZ kolei **shift-right** oznacza uczenie się z produkcji: obserwowalność, monitoring, eksperymenty, feature flags, analiza incydentów i zachowania realnych użytkowników. Nie wszystko da się przewidzieć przed wdrożeniem. Dojrzała strategia jakości łączy oba ruchy: zapobiega błędom wcześnie, ale również szybko rozpoznaje problemy po wdrożeniu.\n\n## 5. Definition of Done jako kontrakt jakości\n\nDefinition of Done, czyli definicja ukończenia, jest zespołową umową określającą, kiedy praca może zostać uznana za naprawdę zakończoną. Dobrze napisana definicja nie jest biurokratyczną checklistą, lecz praktycznym kontraktem jakości.\n\nPrzykład dla funkcjonalności backendowej:\n\n- wymagania są doprecyzowane i zaakceptowane;\n- endpoint ma testy jednostkowe lub integracyjne;\n- kontrakt API jest zaktualizowany;\n- scenariusz negatywny został pokryty testem;\n- migracja bazy danych ma plan rollbacku;\n- logi zawierają identyfikator korelacyjny;\n- metryki lub alerty są gotowe, jeśli funkcjonalność jest krytyczna;\n- dokumentacja użytkowa lub techniczna została zaktualizowana.\n\nTester powinien pomagać zespołowi w formułowaniu takiej definicji. Nie po to, aby blokować pracę, lecz po to, aby ograniczać koszt późnych niespodzianek.\n\n## 6. Case study: funkcja eksportu faktur\n\nZałóżmy, że zespół buduje funkcję eksportu faktur do pliku PDF. Niedojrzałe podejście sprowadzałoby się do jednego testu E2E: kliknij „Eksportuj”, sprawdź, czy plik się pobrał. Taki test jest użyteczny, ale zdecydowanie niewystarczający.\n\nAnaliza ryzyka ujawnia więcej pytań:\n\n- Czy użytkownik może pobrać wyłącznie własne faktury?\n- Czy format pliku jest poprawny dla różnych stawek VAT?\n- Czy eksport działa dla dużej liczby pozycji?\n- Czy nazwa pliku nie zawiera niebezpiecznych znaków?\n- Czy zdarzenie eksportu trafia do audytu?\n- Czy awaria generatora PDF zostawia czytelny błąd w logach?\n- Czy endpoint jest odporny na ponowienie żądania?\n\nStrategia testów mogłaby wtedy wyglądać następująco:\n\n- testy jednostkowe dla obliczeń i formatowania;\n- test integracyjny generatora PDF;\n- test API sprawdzający autoryzację i typ odpowiedzi;\n- test DB/audytu potwierdzający zapis zdarzenia;\n- jeden test E2E obejmujący ścieżkę użytkownika;\n- monitoring błędów eksportu po wdrożeniu.\n\nTo jest właśnie myślenie full stack: jedna funkcjonalność, wiele poziomów kontroli, każdy dobrany do konkretnego ryzyka.\n\n## 7. Najlepsze praktyki\n\n- Rozpoczynaj rozmowę od ryzyka, nie od narzędzia.\n- Utrzymuj strategię testów krótką, aktualną i zrozumiałą dla całego zespołu.\n- Łącz testy automatyczne z testowaniem eksploracyjnym; automatyzacja nie zastępuje myślenia.\n- Zadbaj o obserwowalność: test, który nie pomaga diagnozować awarii, ma ograniczoną wartość.\n- Regularnie usuwaj lub przepisuj testy, które nie dostarczają istotnej informacji.\n- Włączaj jakość w Definition of Done, a nie dopiero w końcową akceptację.\n\n## 8. Typowe pułapki\n\nNajczęstszy błąd początkujących zespołów polega na traktowaniu liczby testów jako miary jakości. Duża liczba testów może oznaczać bezpieczeństwo, ale może też oznaczać dług technologiczny, powolny pipeline i fałszywe alarmy. Drugą pułapką jest nadmierne poleganie na testach E2E. Są potrzebne, lecz drogie i wrażliwe na zmiany. Trzecią jest brak odpowiedzialności zespołowej: jeśli testy są „własnością QA”, programiści przestają traktować je jak część produktu.\n\n## 9. Podsumowanie\n\nTester full stack jest przewodnikiem po ryzyku. Jego wartość polega nie na samym pisaniu skryptów, lecz na umiejętności dobrania właściwej formy sprawdzenia, zadania trafnych pytań i dostarczenia informacji, której zespół może zaufać. Strategia jakości jest narzędziem tej pracy: porządkuje decyzje, ujawnia założenia i chroni zespół przed przypadkową automatyzacją.\n\n## Pytania kontrolne\n\n1. Jak odróżnić strategię testów od listy przypadków testowych?\n2. Kiedy warto zastosować shift-left, a kiedy shift-right?\n3. Jakie elementy Definition of Done byłyby właściwe dla funkcji płatności?\n4. Dlaczego liczba testów nie jest wystarczającą miarą jakości?\n5. Jakie ryzyka w Twoim projekcie powinny mieć kontrolę na więcej niż jednym poziomie testów?\n",
    "codeExamples": [
      "// Przykład: zamiana ryzyk na decyzje testowe.\ntype TestLevel = 'unit' | 'integration' | 'api' | 'contract' | 'e2e' | 'exploratory' | 'monitoring';\n\ntype Risk = {\n  name: string;\n  impact: 1 | 2 | 3 | 4 | 5;\n  likelihood: 1 | 2 | 3 | 4 | 5;\n  suggestedControls: TestLevel[];\n};\n\nconst invoiceExportRisks: Risk[] = [\n  {\n    name: 'Użytkownik pobiera fakturę innego klienta',\n    impact: 5,\n    likelihood: 3,\n    suggestedControls: ['api', 'e2e', 'monitoring'],\n  },\n  {\n    name: 'Błędne sumy podatku VAT w pliku PDF',\n    impact: 4,\n    likelihood: 2,\n    suggestedControls: ['unit', 'integration'],\n  },\n];\n\nconst priority = (risk: Risk) => risk.impact * risk.likelihood;\nconsole.table(invoiceExportRisks.sort((a, b) => priority(b) - priority(a)));\n",
      "# Przykładowy fragment strategii testów\n\n## Cel\nZapewnić zaufanie do krytycznych przepływów sprzedażowych bez nadmiernego wydłużania pipeline'u.\n\n## Zakres kontroli przed mergem\n- testy jednostkowe logiki cen i rabatów,\n- testy kontraktowe API koszyka,\n- testy integracyjne płatności na sandboxie,\n- smoke E2E dla ścieżki zakupu.\n\n## Zakres kontroli po mergu\n- pełna regresja E2E,\n- testy wydajnościowe endpointów koszyka,\n- analiza alertów i metryk błędów płatności.\n\n## Kryteria jakości\n- brak znanych defektów krytycznych,\n- p95 koszyka poniżej 300 ms,\n- pełna obserwowalność przepływu przez correlation ID.\n"
    ],
    "exercises": [
      {
        "id": "ex-17-1-1",
        "title": "Mapa ryzyk funkcjonalności",
        "description": "Wybierz funkcję z dowolnego produktu, opisz pięć ryzyk i przypisz do nich poziomy testów. Uzasadnij, dlaczego nie każde ryzyko wymaga E2E."
      },
      {
        "id": "ex-17-1-2",
        "title": "Mini strategia testów",
        "description": "Napisz jednostronicową strategię testów dla funkcji eksportu danych. Uwzględnij zakres przed mergem, po mergu i po wdrożeniu."
      },
      {
        "id": "ex-17-1-3",
        "title": "Definition of Done",
        "description": "Zaproponuj Definition of Done dla funkcjonalności płatności cyklicznych. Dodaj wymagania dotyczące testów, logów, metryk i dokumentacji."
      },
      {
        "id": "ex-17-1-4",
        "title": "Shift-left w praktyce",
        "description": "Przeanalizuj historyczny błąd z projektu lub przykładu. Opisz, na jakim wcześniejszym etapie można było go wykryć."
      },
      {
        "id": "ex-17-1-5",
        "title": "Decyzja o nieautomatyzowaniu",
        "description": "Wskaż trzy przypadki, których nie warto automatyzować. Wyjaśnij, jaką inną technikę kontroli jakości wybierzesz."
      },
      {
        "id": "ex-17-1-6",
        "title": "Rozmowa z zespołem",
        "description": "Przygotuj pięć pytań, które tester powinien zadać podczas refinementu nowej funkcjonalności."
      }
    ],
    "quiz": [
      {
        "id": "q17-1-1",
        "question": "Które zdanie najlepiej opisuje rolę testera w dojrzałym zespole?",
        "options": [
          "Tester jest ostatnią bramką przed wdrożeniem",
          "Tester dostarcza informacji o ryzyku i jakości, wspierając decyzje zespołu",
          "Tester odpowiada samodzielnie za całą jakość produktu",
          "Tester powinien automatyzować każdy przypadek testowy"
        ],
        "correctAnswer": 1,
        "explanation": "Tester nie jest samotnym właścicielem jakości, lecz specjalistą od informacji o ryzyku, jakości i konsekwencjach zmian."
      },
      {
        "id": "q17-1-2",
        "question": "Czym jest strategia testów?",
        "options": [
          "Listą wszystkich możliwych testów",
          "Mapą decyzji o tym, co, dlaczego i jak sprawdzamy",
          "Raportem z wykonania regresji",
          "Zbiorem selektorów do automatyzacji"
        ],
        "correctAnswer": 1,
        "explanation": "Strategia testów porządkuje ryzyka, poziomy testów, zakres automatyzacji i odpowiedzialności."
      },
      {
        "id": "q17-1-3",
        "question": "Co oznacza shift-left?",
        "options": [
          "Przeniesienie testów wyłącznie na produkcję",
          "Włączanie rozmowy o jakości jak najwcześniej w proces",
          "Uruchamianie testów tylko lokalnie",
          "Redukcję liczby testów jednostkowych"
        ],
        "correctAnswer": 1,
        "explanation": "Shift-left polega na wykrywaniu problemów już podczas analizy wymagań, projektowania i implementacji."
      },
      {
        "id": "q17-1-4",
        "question": "Dlaczego liczba testów nie jest dobrą samodzielną miarą jakości?",
        "options": [
          "Bo testy automatyczne są zawsze bezużyteczne",
          "Bo liczy się informacja o ryzyku, a nie sama liczba skryptów",
          "Bo powinno się mieć tylko testy manualne",
          "Bo testy E2E zawsze wystarczą"
        ],
        "correctAnswer": 1,
        "explanation": "Wartość testów zależy od tego, jakie ryzyko pokrywają, jak szybko działają i jaką informację diagnostyczną dostarczają."
      },
      {
        "id": "q17-1-5",
        "question": "Co powinno znaleźć się w dobrej Definition of Done?",
        "options": [
          "Wyłącznie informacja, że kod został napisany",
          "Kryteria jakości, testów, dokumentacji i obserwowalności odpowiednie do ryzyka",
          "Tylko akceptacja testera",
          "Lista wszystkich możliwych edge case’ów"
        ],
        "correctAnswer": 1,
        "explanation": "Definition of Done jest zespołową umową o minimalnym standardzie ukończenia pracy."
      },
      {
        "id": "q17-1-6",
        "question": "Kiedy warto zastosować shift-right?",
        "options": [
          "Gdy chcemy uczyć się z zachowania systemu po wdrożeniu",
          "Gdy nie chcemy pisać testów",
          "Gdy ignorujemy monitoring",
          "Wyłącznie w projektach bez CI"
        ],
        "correctAnswer": 0,
        "explanation": "Shift-right wykorzystuje obserwowalność, monitoring i dane produkcyjne do dalszego uczenia się o jakości."
      },
      {
        "id": "q17-1-7",
        "question": "Który przykład najlepiej pokazuje myślenie o ryzyku?",
        "options": [
          "Dodajemy test, bo łatwo go napisać",
          "Sprawdzamy autoryzację eksportu faktur, bo wyciek danych miałby wysoki koszt",
          "Automatyzujemy każdy formularz identycznie",
          "Usuwamy testy negatywne, bo spowalniają pipeline"
        ],
        "correctAnswer": 1,
        "explanation": "Ryzyko łączy prawdopodobieństwo z wpływem awarii. Wyciek danych jest zwykle ryzykiem wysokiego wpływu."
      },
      {
        "id": "q17-1-8",
        "question": "Jaka jest najważniejsza cecha dobrej strategii jakości?",
        "options": [
          "Jest długa i szczegółowa",
          "Jest aktualna, zrozumiała i powiązana z ryzykiem",
          "Zawiera wyłącznie testy E2E",
          "Nie wymaga rozmów z zespołem"
        ],
        "correctAnswer": 1,
        "explanation": "Strategia ma pomagać w decyzjach, dlatego musi być czytelna, aktualna i praktyczna."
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
      "Zawsze pytaj: jaki koszt poniesiemy, jeśli ten obszar zawiedzie na produkcji?",
      "Krótka strategia testów, którą zespół naprawdę czyta, jest cenniejsza niż rozbudowany dokument utrzymywany dla formalności.",
      "Nie zaczynaj od narzędzia. Narzędzie jest odpowiedzią dopiero wtedy, gdy znasz pytanie.",
      "Definition of Done warto aktualizować po incydentach — każdy poważny błąd powinien uczyć zespół nowego kryterium jakości."
    ],
    "commonMistakes": [
      {
        "mistake": "Mierzenie jakości liczbą testów",
        "solution": "Mierz pokrycie ryzyk, stabilność pipeline’u, czas diagnozy i jakość informacji zwrotnej."
      },
      {
        "mistake": "Traktowanie QA jako ostatniej bramki",
        "solution": "Włącz testera w refinement, projektowanie kontraktów, analizę danych i code review."
      },
      {
        "mistake": "Automatyzowanie bez strategii",
        "solution": "Najpierw ustal ryzyka, poziomy testów i kryteria sukcesu; dopiero potem pisz skrypty."
      },
      {
        "mistake": "Brak obserwowalności",
        "solution": "Dodaj trace, logi, correlation ID i metryki dla krytycznych przepływów."
      }
    ]
  }
};
