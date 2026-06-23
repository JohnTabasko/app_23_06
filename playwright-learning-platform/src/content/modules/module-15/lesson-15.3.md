# Pełna konfiguracja projektu z CI/CD

> Moduł piętnasty składa wcześniejsze umiejętności w projekty praktyczne. Tutaj nie chodzi o pojedynczą metodę Playwrighta, lecz o decyzje projektowe: zakres, dane, architekturę, CI, raportowanie, stabilność i komunikację wartości projektu.

## Jak czytać ten moduł

Czytaj ten moduł jak przewodnik budowy portfolio i projektu zespołowego. Każda lekcja odpowiada na pytanie: jak połączyć UI, API, dane, CI i dokumentację w spójny system jakości. Projekt praktyczny powinien dać się uruchomić, zrozumieć i ocenić przez inną osobę.

Trzy zasady modułu:

1. **Projekt ma chronić konkretne ryzyka.** Nie chodzi o liczbę testów, lecz o wartość informacji.
2. **Projekt musi być odtwarzalny.** Instalacja, dane i CI powinny być opisane i zautomatyzowane.
3. **Projekt powinien tłumaczyć decyzje.** README i ADR są częścią oceny, nie dodatkiem.


## Cel lekcji

Ta lekcja koncentruje się na: **repozytorium, CI/CD, bramki jakości, Conventional Commits, konwencje, dokumentacja, sekrety i workflow wydawniczy**. Główne ryzyko: **projekt testowy działa lokalnie, ale nie jest produktem zespołowym: brakuje standardów, CI, dokumentacji, sekretów i jasnej ścieżki wydania**. Po lekturze powinieneś umieć zaprojektować projekt praktyczny, który pokazuje kompetencje full stack testera, a nie tylko znajomość składni.

## Sytuacja przewodnia

zespół tworzy od zera repozytorium automatyzacji dla aplikacji webowej i chce, aby projekt był gotowy do pracy kilku osób oraz pipeline CI

## 1. Projekt jako produkt

Repozytorium testów powinno być traktowane jak produkt wewnętrzny: ma użytkowników, dokumentację, standardy, wersje i koszty utrzymania.

## 2. Struktura repozytorium

Struktura powinna jasno rozdzielać testy, kod pomocniczy, dane, konfigurację i dokumentację. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

## 3. CI/CD

Pipeline powinien uruchamiać lint, typy, smoke, raporty i artefakty. Pełna regresja może mieć osobny harmonogram.

## 4. Bramki jakości

Quality gate powinien być zrozumiały: np. brak awarii testów krytycznych, raport opublikowany, flaky rate poniżej progu.

## 5. Dokumentacja

README, ADR i checklisty PR są częścią projektu. Bez nich standardy żyją tylko w głowach autorów. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

## Przykład referencyjny

```txt
repozytorium/
  tests/
    smoke/
    e2e/
    api/
  src/
    pages/
    components/
    clients/
    builders/
    fixtures/
  .github/workflows/e2e.yml
  playwright.config.ts
  README.md
  docs/adr/
```

Przykład pokazuje, że projekt praktyczny powinien mieć strukturę, zakres i kryteria oceny. Same testy bez kontekstu nie pokazują pełnej kompetencji.

## Lista kontrolna

- Czy projekt ma jasny zakres i ryzyka?
- Czy dane testowe są automatyczne i izolowane?
- Czy testy UI i API uzupełniają się zamiast dublować?
- Czy CI publikuje raporty i artefakty?
- Czy README pozwala uruchomić projekt od zera?
- Czy projekt zawiera opis ograniczeń i dalszych kroków?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
