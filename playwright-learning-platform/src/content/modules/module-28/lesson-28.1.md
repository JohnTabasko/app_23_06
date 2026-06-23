# Matryca kompetencji testera full stack

> Moduł dwudziesty ósmy zamyka kurs przez przełożenie kompetencji na dowody: matrycę umiejętności, projekt końcowy, rozmowę techniczną, GitHub, CV i portfolio. Celem nie jest tylko ukończenie lekcji, lecz umiejętność pokazania, że potrafisz pracować jak tester full stack.

## Jak czytać ten moduł

Czytaj ten moduł jak przygotowanie do rozmowy zawodowej i prezentacji projektu. Wiedza techniczna musi zostać zamieniona w czytelne dowody: kod, raport, README, CI, decyzje architektoniczne i opowieść o ryzyku.

Trzy zasady modułu:

1. **Dowód jest ważniejszy niż deklaracja.** Nie pisz tylko „znam Playwright”. Pokaż projekt, raport i decyzje.
2. **Portfolio ma być uruchamialne.** Odbiorca powinien móc odtworzyć wynik bez ustnych instrukcji.
3. **Komunikuj kompromisy.** Dojrzałość widać w tym, co świadomie wybrałeś i czego świadomie nie zrobiłeś.


## Cel lekcji

Ta lekcja koncentruje się na: **oczekiwania junior, mid i senior, mapa umiejętności, samoocena, luki kompetencyjne i plan rozwoju po kursie**. Główne ryzyko: **kandydat deklaruje znajomość wielu narzędzi, ale nie potrafi pokazać poziomu samodzielności, decyzji technicznych ani wpływu na jakość projektu**. Po lekturze powinieneś umieć pokazać swoje kompetencje przez projekt, dokumentację i rozmowę o decyzjach technicznych.

## Sytuacja przewodnia

tester kończy kurs i chce ocenić, czy jest gotowy do roli junior automation QA, mid QA automation albo full stack testera w zespole produktowym

## 1. Kompetencja jako dowód

Kompetencja nie jest listą narzędzi w CV. Jest zdolnością do rozwiązania problemu, wyjaśnienia decyzji i pokazania dowodu w kodzie, raporcie albo procesie.

## 2. Junior

Junior potrafi wykonywać zadania z pomocą, pisać proste testy, rozumieć lokatory, asercje, podstawy API i pracować zgodnie ze standardem zespołu.

## 3. Mid

Mid potrafi samodzielnie projektować testy dla funkcji, dobierać poziom testu, pracować z danymi, diagnozować CI i proponować refaktoryzacje.

## 4. Senior

Senior projektuje strategię jakości, standardy, architekturę testów, proces CI/CD, metryki i rozwój innych osób.

## 5. Plan rozwoju

Plan rozwoju powinien wynikać z luk i dowodów. Nie zapisuj „nauczyć się API”. Zapisz: „zbudować klienta API z testami kontraktu i cleanupem danych”.

## Przykład referencyjny

```markdown
# Matryca samooceny

Obszar: Playwright UI
Poziom obecny: mid-
Dowody:
- stabilne lokatory getByRole/getByLabel
- testy z trace w CI
- page object i fikstury
Luki:
- visual testing w większej skali
- testy wielu użytkowników
Plan:
- dopisać 3 scenariusze multi-user
- przygotować raport z flaky testu i naprawy
```

Przykład pokazuje, że prezentacja kompetencji wymaga struktury. Portfolio i rozmowa techniczna powinny prowadzić odbiorcę przez problem, decyzje, dowody i wnioski.

## Lista kontrolna

- Czy potrafisz pokazać dowód każdej deklarowanej kompetencji?
- Czy projekt uruchamia się od zera?
- Czy README wyjaśnia decyzje architektoniczne?
- Czy CI publikuje raporty?
- Czy CV opisuje efekty, a nie tylko narzędzia?
- Czy umiesz opowiedzieć o kompromisach i ograniczeniach projektu?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
