# Projekt końcowy: interfejs użytkownika, API, baza danych i CI

> Moduł dwudziesty ósmy zamyka kurs przez przełożenie kompetencji na dowody: matrycę umiejętności, projekt końcowy, rozmowę techniczną, GitHub, CV i portfolio. Celem nie jest tylko ukończenie lekcji, lecz umiejętność pokazania, że potrafisz pracować jak tester full stack.

## Jak czytać ten moduł

Czytaj ten moduł jak przygotowanie do rozmowy zawodowej i prezentacji projektu. Wiedza techniczna musi zostać zamieniona w czytelne dowody: kod, raport, README, CI, decyzje architektoniczne i opowieść o ryzyku.

Trzy zasady modułu:

1. **Dowód jest ważniejszy niż deklaracja.** Nie pisz tylko „znam Playwright”. Pokaż projekt, raport i decyzje.
2. **Portfolio ma być uruchamialne.** Odbiorca powinien móc odtworzyć wynik bez ustnych instrukcji.
3. **Komunikuj kompromisy.** Dojrzałość widać w tym, co świadomie wybrałeś i czego świadomie nie zrobiłeś.


## Cel lekcji

Ta lekcja koncentruje się na: **zakres projektu, architektura frameworka, plan testów, dane, raporty, praktyczny egzamin i kryteria zaliczenia full stack testera**. Główne ryzyko: **projekt końcowy zawiera wiele plików testowych, ale nie pokazuje strategii, danych, diagnostyki, CI ani świadomych kompromisów**. Po lekturze powinieneś umieć pokazać swoje kompetencje przez projekt, dokumentację i rozmowę o decyzjach technicznych.

## Sytuacja przewodnia

kandydat przygotowuje repozytorium z testami sklepu lub aplikacji SaaS, które ma pokazać UI, API, bazę danych, CI i raportowanie

## 1. Projekt jako historia kompetencji

Projekt końcowy powinien opowiadać historię: jakie ryzyka wybrałeś, dlaczego te testy, jak przygotowujesz dane i jak diagnozujesz awarie.

## 2. Zakres

Zakres powinien być ograniczony, ale pełny. Lepiej mieć mały projekt z UI, API, DB i CI niż sto testów UI bez danych i raportów.

## 3. Architektura

Struktura projektu powinna pokazywać strony, komponenty, klientów API, buildery danych, fikstury i konfigurację.

## 4. Kryteria zaliczenia

Projekt powinien przechodzić od zera, mieć README, raport, testy pozytywne i negatywne oraz opis znanych ograniczeń.

## 5. Ocena rekrutacyjna

Rekruter patrzy nie tylko na kod, ale na to, czy umiesz wyjaśnić decyzje i znaleźć kompromis między wartością, kosztem i stabilnością.

## Przykład referencyjny

```markdown
# Projekt końcowy — zakres minimalny

## UI
- logowanie
- krytyczny przepływ użytkownika
- scenariusz negatywny

## API
- CRUD zasobu
- walidacja błędów
- autoryzacja

## DB
- weryfikacja zapisu
- cleanup danych testowych

## CI
- npm ci
- playwright install
- testy
- raport HTML/JUnit
- artefakty przy awarii
```

Przykład pokazuje, że prezentacja kompetencji wymaga struktury. Portfolio i rozmowa techniczna powinny prowadzić odbiorcę przez problem, decyzje, dowody i wnioski.

## Lista kontrolna

- Czy potrafisz pokazać dowód każdej deklarowanej kompetencji?
- Czy projekt uruchamia się od zera?
- Czy README wyjaśnia decyzje architektoniczne?
- Czy CI publikuje raporty?
- Czy CV opisuje efekty, a nie tylko narzędzia?
- Czy umiesz opowiedzieć o kompromisach i ograniczeniach projektu?

## Głębsza analiza tematu: Struktura projektu

W profesjonalnym projekcie Playwright struktura katalogów powinna być czytelna dla całego zespołu. Zalecany podział to:
- `tests/`: Pliki `.spec.ts` z pogrupowanymi scenariuszami.
- `pages/` lub `pom/`: Klasy Page Object Model.
- `fixtures/`: Definicje własnych fikstur rozszerzających `test`.
- `utils/`: Funkcje pomocnicze, generatory danych, klienci API.
- `data/`: Pliki JSON z konfiguracją lub danymi statycznymi.
Dobra struktura pozwala na szybkie odnalezienie kodu i łatwe skalowanie projektu do setek testów.
