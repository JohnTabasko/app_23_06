# Zadania rekrutacyjne i programowanie na żywo

> Moduł dwudziesty ósmy zamyka kurs przez przełożenie kompetencji na dowody: matrycę umiejętności, projekt końcowy, rozmowę techniczną, GitHub, CV i portfolio. Celem nie jest tylko ukończenie lekcji, lecz umiejętność pokazania, że potrafisz pracować jak tester full stack.

## Jak czytać ten moduł

Czytaj ten moduł jak przygotowanie do rozmowy zawodowej i prezentacji projektu. Wiedza techniczna musi zostać zamieniona w czytelne dowody: kod, raport, README, CI, decyzje architektoniczne i opowieść o ryzyku.

Trzy zasady modułu:

1. **Dowód jest ważniejszy niż deklaracja.** Nie pisz tylko „znam Playwright”. Pokaż projekt, raport i decyzje.
2. **Portfolio ma być uruchamialne.** Odbiorca powinien móc odtworzyć wynik bez ustnych instrukcji.
3. **Komunikuj kompromisy.** Dojrzałość widać w tym, co świadomie wybrałeś i czego świadomie nie zrobiłeś.


## Cel lekcji

Ta lekcja koncentruje się na: **typowe zadania QA automation, debugowanie niestabilnego testu, zadanie API, zadanie SQL, live coding i rozmowa techniczna metodą STAR**. Główne ryzyko: **kandydat zna narzędzia, ale podczas rozmowy nie komunikuje założeń, nie diagnozuje metodycznie i nie uzasadnia kompromisów**. Po lekturze powinieneś umieć pokazać swoje kompetencje przez projekt, dokumentację i rozmowę o decyzjach technicznych.

## Sytuacja przewodnia

podczas live coding kandydat dostaje test Playwright z waitForTimeout, kruchym XPath i brakiem asercji skutku

## 1. Live coding jako komunikacja

W live coding nie chodzi tylko o szybkie pisanie. Ważne jest myślenie na głos: założenia, ryzyka, decyzje i kompromisy.

## 2. Typowe zadania Playwright

Zadania często obejmują lokatory, asercje, formularz, API setup, stabilizację testu albo debugowanie awarii.

## 3. Zadania API i SQL

Full stack tester może dostać zadanie sprawdzenia kontraktu API, statusów, danych w bazie albo cleanupu.

## 4. Debugowanie flaky testu

Najlepsza odpowiedź to proces: klasyfikacja problemu, artefakty, hipotezy, eksperyment i trwała naprawa.

## 5. STAR

Metoda STAR pomaga opowiadać o doświadczeniu: Situation, Task, Action, Result. W QA warto dodać także metrykę lub dowód.

## Przykład referencyjny

```markdown
# Schemat odpowiedzi podczas live coding

1. Powtarzam wymaganie własnymi słowami.
2. Pytam o założenia i dane.
3. Wybieram lokatory semantyczne.
4. Dodaję asercję skutku.
5. Usuwam sztuczne timeouty.
6. Uruchamiam test i interpretuję wynik.
7. Opisuję, co poprawiłbym w projekcie produkcyjnym.
```

Przykład pokazuje, że prezentacja kompetencji wymaga struktury. Portfolio i rozmowa techniczna powinny prowadzić odbiorcę przez problem, decyzje, dowody i wnioski.

## Lista kontrolna

- Czy potrafisz pokazać dowód każdej deklarowanej kompetencji?
- Czy projekt uruchamia się od zera?
- Czy README wyjaśnia decyzje architektoniczne?
- Czy CI publikuje raporty?
- Czy CV opisuje efekty, a nie tylko narzędzia?
- Czy umiesz opowiedzieć o kompromisach i ograniczeniach projektu?

## Głębsza analiza tematu: SQL

Bezpośredni dostęp do bazy danych w testach Playwright pozwala na:
1. **Weryfikację danych**: Sprawdź czy po rejestracji rekord w tabeli `users` faktycznie powstał.
2. **Setup danych**: Wstaw zamówienie bezpośrednio do bazy, aby od razu przetestować stronę jego szczegółów.
3. **Cleanup**: Usuń użytkownika po teście, aby nie zaśmiecać środowiska.
Używaj bibliotek takich jak `pg` (PostgreSQL) czy `mysql2` wewnątrz swoich testów lub fikstur.
