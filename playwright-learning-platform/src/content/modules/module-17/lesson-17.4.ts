import type { Lesson } from "../../../renderer/types";

export const lesson17_4: Lesson = {
  "id": "17.4",
  "moduleId": 17,
  "title": "Exploratory testing i bug reporting",
  "duration": "120 min",
  "description": "Testowanie eksploracyjne, heurystyki, session-based testing, reprodukcja błędów, severity, priority i profesjonalne raporty defektów.",
  "order": 4,
  "difficulty": "beginner",
  "tags": [
    "exploratory-testing",
    "bug-report",
    "heuristics",
    "session-based-testing",
    "defects"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz przeprowadzić sesję testowania eksploracyjnego, używać heurystyk do odkrywania ryzyk oraz napisać raport błędu, który umożliwia szybką reprodukcję i właściwą decyzję priorytetową.",
    "theory": "# Exploratory testing i bug reporting\n\n## 1. Wprowadzenie: eksploracja jako zdyscyplinowane uczenie się\n\nTestowanie eksploracyjne bywa niesłusznie utożsamiane z przypadkowym klikaniem. W rzeczywistości jest to jedna z najbardziej wymagających intelektualnie form testowania. Łączy projektowanie, wykonanie i interpretację testów w jednej aktywności. Tester uczy się produktu, formułuje hipotezy, sprawdza je, obserwuje wyniki i na bieżąco dostosowuje kierunek badania.\n\nAutomatyzacja świetnie odpowiada na pytania, które już znamy. Eksploracja pomaga odkrywać pytania, których jeszcze nie zadaliśmy. Dlatego obie praktyki nie konkurują ze sobą, lecz się uzupełniają.\n\n## 2. Czym jest testowanie eksploracyjne?\n\nTestowanie eksploracyjne to jednoczesne projektowanie i wykonywanie testów, prowadzone z jasno określoną misją. Misją może być na przykład: „zbadać odporność formularza rejestracji na niepoprawne dane”, „sprawdzić zachowanie koszyka przy utracie połączenia” albo „ocenić dostępność kluczowego przepływu klawiaturą”.\n\nDobra sesja eksploracyjna ma:\n\n- cel lub charter;\n- ograniczony czas;\n- notatki z obserwacji;\n- listę znalezionych problemów i pytań;\n- decyzję, co warto zautomatyzować później.\n\n## 3. Heurystyki testowe\n\nHeurystyka to praktyczna reguła pomocnicza. Nie gwarantuje sukcesu, ale podpowiada, gdzie szukać problemów. Przykłady heurystyk:\n\n- **CRUD** — create, read, update, delete: czy każdy typ operacji działa i jest zabezpieczony?\n- **Granice** — minimum, maksimum, puste wartości, bardzo długie teksty, nietypowe znaki.\n- **Role i uprawnienia** — co widzi administrator, zwykły użytkownik, gość, użytkownik zablokowany?\n- **Czas** — strefy czasowe, koniec miesiąca, wygaśnięcie sesji, równoległe działania.\n- **Sieć** — wolne połączenie, offline, ponowienie żądania, błąd usługi zewnętrznej.\n- **Spójność** — czy UI, API, baza i e-mail pokazują ten sam stan?\n\nHeurystyki są szczególnie przydatne, gdy wymagania są niepełne. Pomagają testerowi prowadzić rozmowę z produktem i technologią.\n\n## 4. Session-based testing\n\nSession-based testing wprowadza dyscyplinę do eksploracji. Sesja ma zwykle 45–90 minut i określony charter. Po sesji tester przygotowuje krótkie podsumowanie:\n\n- co było celem;\n- co zostało sprawdzone;\n- jakie błędy znaleziono;\n- jakie pytania pozostały otwarte;\n- co warto zautomatyzować;\n- jakie ryzyka wymagają dalszej analizy.\n\nTaki zapis pozwala uniknąć wrażenia, że eksploracja jest niewidoczna lub niemierzalna.\n\n## 5. Profesjonalny bug report\n\nDobry raport błędu jest narzędziem komunikacji. Nie powinien oskarżać, spekulować ani ukrywać kontekstu. Powinien umożliwić reprodukcję i decyzję: jak poważny jest problem, jak pilnie trzeba go naprawić i kto powinien się nim zająć.\n\nMinimalna struktura:\n\n1. **Tytuł** — konkretny, opisujący skutek.\n2. **Środowisko** — wersja aplikacji, przeglądarka, dane konta, konfiguracja.\n3. **Kroki reprodukcji** — numerowane, możliwie minimalne.\n4. **Wynik aktualny** — co się stało.\n5. **Wynik oczekiwany** — co powinno się stać.\n6. **Dowody** — screenshot, wideo, trace, logi, request/response, correlation ID.\n7. **Wpływ** — kto cierpi i jak bardzo.\n8. **Częstotliwość** — zawsze, czasem, tylko w określonych warunkach.\n\n## 6. Severity i priority\n\n**Severity** opisuje dotkliwość techniczną lub biznesową błędu. **Priority** opisuje pilność naprawy. Błąd może mieć wysoką dotkliwość, ale niski priorytet, jeżeli dotyczy rzadkiego przypadku poza aktualnym zakresem wydania. Może też mieć niski severity, ale wysoki priorytet, jeśli psuje prezentację dla kluczowego klienta następnego dnia.\n\nTester powinien proponować ocenę, ale decyzja priorytetowa często należy do zespołu produktowego.\n\n## 7. Case study: błąd w koszyku\n\nPodczas eksploracji tester zauważa, że po dodaniu produktu, zmianie ilości i szybkim odświeżeniu strony koszyk czasem wraca do poprzedniego stanu. Słaby raport brzmiałby: „Koszyk czasem nie działa”. Dobry raport zawierałby:\n\n- dane użytkownika i produkt;\n- dokładną sekwencję działań;\n- informację, że problem występuje częściej przy wolnej sieci;\n- nagranie lub trace;\n- request aktualizujący ilość;\n- correlation ID;\n- informację, czy baza zawiera nową czy starą wartość.\n\nTaki raport skraca diagnozę z godzin do minut.\n\n## 8. Podsumowanie\n\nTestowanie eksploracyjne jest sztuką świadomego zadawania pytań systemowi. Bug report jest natomiast formą przekazania odkrycia w sposób użyteczny dla zespołu. Tester, który potrafi eksplorować i precyzyjnie raportować, wnosi do projektu wartość, której nie zastąpi nawet najlepszy zestaw automatycznych regresji.\n\n## Pytania kontrolne\n\n1. Czym różni się eksploracja od przypadkowego klikania?\n2. Jakie elementy powinien zawierać charter sesji eksploracyjnej?\n3. Jakie heurystyki zastosujesz do formularza płatności?\n4. Czym różni się severity od priority?\n5. Jakie dowody diagnostyczne najbardziej pomagają programiście?\n",
    "codeExamples": [
      "# Przykład charteru sesji eksploracyjnej\n\n## Misja\nZbadać odporność koszyka na równoległe działania użytkownika i problemy sieciowe.\n\n## Zakres\n- zmiana ilości produktów,\n- odświeżanie strony,\n- wolna sieć,\n- ponowienie żądań,\n- spójność UI/API/DB.\n\n## Czas\n60 minut.\n\n## Oczekiwane artefakty\nNotatki, lista błędów, pytania do PO, rekomendacje automatyzacji.\n",
      "# Szablon raportu błędu\n\n## Tytuł\nKoszyk przywraca poprzednią ilość produktu po szybkim odświeżeniu strony.\n\n## Środowisko\nstaging, Chrome 124, użytkownik testowy qa+cart@example.com\n\n## Kroki reprodukcji\n1. Zaloguj się jako użytkownik testowy.\n2. Dodaj produkt „Laptop Pro” do koszyka.\n3. Zmień ilość z 1 na 2.\n4. Natychmiast odśwież stronę.\n\n## Wynik aktualny\nKoszyk pokazuje ilość 1, mimo że żądanie aktualizacji zwróciło 200.\n\n## Wynik oczekiwany\nKoszyk powinien zachować ilość 2 albo pokazać czytelny błąd synchronizacji.\n\n## Dowody\ntrace.zip, screenshot, correlationId=cart-2026-06-19-001\n"
    ],
    "exercises": [
      {
        "id": "ex-17-4-1",
        "title": "Charter eksploracyjny",
        "description": "Napisz charter sesji dla funkcji resetu hasła, uwzględniając ryzyka bezpieczeństwa i użyteczności."
      },
      {
        "id": "ex-17-4-2",
        "title": "Heurystyki",
        "description": "Wybierz pięć heurystyk i zastosuj je do testowania profilu użytkownika."
      },
      {
        "id": "ex-17-4-3",
        "title": "Raport błędu",
        "description": "Napisz profesjonalny bug report dla błędu: użytkownik widzi dane innego konta po zmianie organizacji."
      },
      {
        "id": "ex-17-4-4",
        "title": "Minimalna reprodukcja",
        "description": "Skróć długi opis błędu do minimalnych kroków reprodukcji bez utraty istotnego kontekstu."
      },
      {
        "id": "ex-17-4-5",
        "title": "Severity vs priority",
        "description": "Dla pięciu błędów zaproponuj severity i priority, a następnie uzasadnij różnice."
      },
      {
        "id": "ex-17-4-6",
        "title": "Automatyzacja po eksploracji",
        "description": "Po sesji eksploracyjnej wybierz dwa odkrycia, które warto zamienić w testy automatyczne."
      }
    ],
    "quiz": [
      {
        "id": "q17-4-1",
        "question": "Czym jest testowanie eksploracyjne?",
        "options": [
          "Losowym klikaniem bez celu",
          "Jednoczesnym projektowaniem, wykonywaniem i interpretacją testów w ramach misji",
          "Wyłącznie automatyzacją regresji",
          "Rodzajem testu jednostkowego"
        ],
        "correctAnswer": 1,
        "explanation": "Eksploracja jest zdyscyplinowaną aktywnością poznawczą, a nie przypadkowym używaniem aplikacji."
      },
      {
        "id": "q17-4-2",
        "question": "Po co stosuje się charter sesji?",
        "options": [
          "Aby ograniczyć eksplorację do celu i ułatwić raportowanie",
          "Aby zastąpić wszystkie testy automatyczne",
          "Aby ukryć wyniki sesji",
          "Aby mierzyć wyłącznie czas pracy"
        ],
        "correctAnswer": 0,
        "explanation": "Charter nadaje sesji kierunek i pozwala ocenić, co zostało zbadane."
      },
      {
        "id": "q17-4-3",
        "question": "Który element jest konieczny w dobrym bug reporcie?",
        "options": [
          "Opinia, kto zawinił",
          "Kroki reprodukcji, wynik aktualny, wynik oczekiwany i dowody",
          "Wyłącznie screenshot",
          "Długa historia projektu"
        ],
        "correctAnswer": 1,
        "explanation": "Raport ma umożliwić reprodukcję i decyzję, nie wskazywać winnych."
      },
      {
        "id": "q17-4-4",
        "question": "Czym różni się severity od priority?",
        "options": [
          "Niczym",
          "Severity opisuje dotkliwość, priority pilność naprawy",
          "Priority jest zawsze ważniejsze",
          "Severity dotyczy tylko UI"
        ],
        "correctAnswer": 1,
        "explanation": "Błąd może być dotkliwy, ale niepilny, albo mało dotkliwy, lecz pilny biznesowo."
      },
      {
        "id": "q17-4-5",
        "question": "Która heurystyka pomaga badać operacje na danych?",
        "options": [
          "CRUD",
          "Kolor przycisku",
          "Rozmiar monitora",
          "Nazwa branchy"
        ],
        "correctAnswer": 0,
        "explanation": "CRUD przypomina o tworzeniu, odczycie, aktualizacji i usuwaniu danych."
      },
      {
        "id": "q17-4-6",
        "question": "Co warto zrobić po znalezieniu błędu eksploracyjnego?",
        "options": [
          "Zignorować, jeśli nie ma testu automatycznego",
          "Ocenić ryzyko i rozważyć dodanie automatycznej regresji",
          "Natychmiast automatyzować wszystko",
          "Usunąć notatki"
        ],
        "correctAnswer": 1,
        "explanation": "Nie każde odkrycie wymaga automatyzacji, ale ważne regresje powinny otrzymać kontrolę."
      },
      {
        "id": "q17-4-7",
        "question": "Jakie dowody są szczególnie pomocne przy błędach rozproszonych?",
        "options": [
          "Tylko opis słowny",
          "Correlation ID, trace, logi i request/response",
          "Kolor tła",
          "Informacja, że tester jest pewien"
        ],
        "correctAnswer": 1,
        "explanation": "W systemach rozproszonych identyfikatory korelacyjne i logi pozwalają prześledzić przepływ."
      },
      {
        "id": "q17-4-8",
        "question": "Dlaczego eksploracja uzupełnia automatyzację?",
        "options": [
          "Bo automatyzacja odpowiada głównie na znane pytania, a eksploracja odkrywa nowe",
          "Bo automatyzacja jest zawsze błędna",
          "Bo eksploracja nie wymaga umiejętności",
          "Bo testy manualne zawsze wystarczą"
        ],
        "correctAnswer": 0,
        "explanation": "Eksploracja pomaga odkrywać nieznane ryzyka, które później mogą zostać objęte automatyzacją."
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
      "Przed sesją eksploracyjną zapisz misję jednym zdaniem. To chroni przed przypadkowym klikaniem.",
      "Notuj pytania, nie tylko błędy. Dobre pytanie do product ownera bywa cenniejsze niż kolejny screenshot.",
      "W bug reporcie oddziel obserwacje od hipotez. Hipoteza może pomóc, ale nie powinna udawać faktu.",
      "Jeżeli błąd jest trudny do reprodukcji, zapisuj częstotliwość, warunki środowiska i dane wejściowe."
    ],
    "commonMistakes": [
      {
        "mistake": "Eksploracja bez celu",
        "solution": "Zdefiniuj charter, ogranicz czas i przygotuj podsumowanie sesji."
      },
      {
        "mistake": "Raport błędu bez kroków reprodukcji",
        "solution": "Podaj minimalne kroki, środowisko, dane i dowody diagnostyczne."
      },
      {
        "mistake": "Mylenie severity z priority",
        "solution": "Oddziel dotkliwość problemu od pilności jego naprawy."
      },
      {
        "mistake": "Brak decyzji po sesji",
        "solution": "Po eksploracji wskaż, co automatyzować, co doprecyzować i co obserwować."
      }
    ]
  }
};
