# GitHub, CV i prezentacja portfolio

> Moduł dwudziesty ósmy zamyka kurs przez przełożenie kompetencji na dowody: matrycę umiejętności, projekt końcowy, rozmowę techniczną, GitHub, CV i portfolio. Celem nie jest tylko ukończenie lekcji, lecz umiejętność pokazania, że potrafisz pracować jak tester full stack.

## Jak czytać ten moduł

Czytaj ten moduł jak przygotowanie do rozmowy zawodowej i prezentacji projektu. Wiedza techniczna musi zostać zamieniona w czytelne dowody: kod, raport, README, CI, decyzje architektoniczne i opowieść o ryzyku.

Trzy zasady modułu:

1. **Dowód jest ważniejszy niż deklaracja.** Nie pisz tylko „znam Playwright”. Pokaż projekt, raport i decyzje.
2. **Portfolio ma być uruchamialne.** Odbiorca powinien móc odtworzyć wynik bez ustnych instrukcji.
3. **Komunikuj kompromisy.** Dojrzałość widać w tym, co świadomie wybrałeś i czego świadomie nie zrobiłeś.


## Cel lekcji

Ta lekcja koncentruje się na: **README, decyzje architektoniczne, demo, raporty, CV, LinkedIn, opis projektów i checklisty publikacji portfolio QA Automation**. Główne ryzyko: **portfolio zawiera kod, ale nie wyjaśnia celu, zakresu, sposobu uruchomienia, decyzji ani wartości dla zespołu**. Po lekturze powinieneś umieć pokazać swoje kompetencje przez projekt, dokumentację i rozmowę o decyzjach technicznych.

## Sytuacja przewodnia

kandydat publikuje repozytorium z testami Playwright i chce, aby rekruter w kilka minut zrozumiał projekt oraz zobaczył dowody kompetencji

## 1. Portfolio jako produkt

Portfolio ma użytkownika: rekrutera, lidera QA lub programistę oceniającego kod. Powinno być łatwe do uruchomienia i zrozumienia.

## 2. README

README jest pierwszą rzeczą, którą czyta odbiorca. Musi wyjaśniać cel, zakres, instalację, uruchomienie, raporty i decyzje.

## 3. CV

CV powinno pokazywać efekty i odpowiedzialności, nie tylko listę narzędzi. Pisz o stabilizacji testów, CI, danych, raportach i skróceniu regresji.

## 4. LinkedIn

Opis projektu na LinkedIn powinien być krótki i konkretny: problem, rozwiązanie, stack, czego się nauczyłeś, link do repo.

## 5. Demo i prezentacja

Przygotuj krótką narrację: zakres, najciekawsza decyzja, największy problem, jak diagnozujesz awarię i co rozwinąłbyś dalej.

## Przykład referencyjny

```markdown
# README portfolio — minimalna struktura

## Cel projektu
Krótko: jakie ryzyko produktowe chronią testy.

## Stack
Playwright, TypeScript, APIRequestContext, PostgreSQL, GitHub Actions.

## Jak uruchomić
npm ci
npx playwright install
npm run test:smoke

## Zakres testów
UI, API, DB, CI, raportowanie.

## Decyzje architektoniczne
Dlaczego POM, dlaczego setup przez API, jak działa cleanup.

## Raporty
Link lub zrzuty raportu HTML/JUnit.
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
