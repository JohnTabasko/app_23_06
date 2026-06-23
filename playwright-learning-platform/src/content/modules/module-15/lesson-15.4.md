# Projekt końcowy i ocena finalna

> Moduł piętnasty składa wcześniejsze umiejętności w projekty praktyczne. Tutaj nie chodzi o pojedynczą metodę Playwrighta, lecz o decyzje projektowe: zakres, dane, architekturę, CI, raportowanie, stabilność i komunikację wartości projektu.

## Jak czytać ten moduł

Czytaj ten moduł jak przewodnik budowy portfolio i projektu zespołowego. Każda lekcja odpowiada na pytanie: jak połączyć UI, API, dane, CI i dokumentację w spójny system jakości. Projekt praktyczny powinien dać się uruchomić, zrozumieć i ocenić przez inną osobę.

Trzy zasady modułu:

1. **Projekt ma chronić konkretne ryzyka.** Nie chodzi o liczbę testów, lecz o wartość informacji.
2. **Projekt musi być odtwarzalny.** Instalacja, dane i CI powinny być opisane i zautomatyzowane.
3. **Projekt powinien tłumaczyć decyzje.** README i ADR są częścią oceny, nie dodatkiem.


## Cel lekcji

Ta lekcja koncentruje się na: **projekt capstone, kryteria certyfikacji, ścieżki kariery, ciągła nauka, portfolio i ocena końcowa**. Główne ryzyko: **projekt końcowy pokazuje tylko liczbę testów, a nie umiejętność projektowania strategii, danych, CI, raportowania i diagnozy**. Po lekturze powinieneś umieć zaprojektować projekt praktyczny, który pokazuje kompetencje full stack testera, a nie tylko znajomość składni.

## Sytuacja przewodnia

kandydat przygotowuje projekt portfolio full stack testera i chce pokazać UI, API, dane, CI, raporty oraz decyzje architektoniczne

## 1. Projekt końcowy jako dowód myślenia

Najlepszy projekt końcowy pokazuje decyzje, nie tylko kod. Ważne jest, dlaczego wybrano dane testy i jakie ryzyka chronią.

## 2. Kryteria oceny

Ocena powinna obejmować strategię, jakość kodu, dane, stabilność, CI, raporty, diagnostykę i dokumentację.

## 3. Portfolio

Portfolio powinno być łatwe do uruchomienia. README, skrypty i przykładowy raport są równie ważne jak same testy.

## 4. Ścieżki kariery

Projekt może wspierać rozmowę rekrutacyjną: pokazuje Playwright, API, bazy danych, CI, debugowanie i myślenie o ryzyku.

## 5. Ciągła nauka

Projekt końcowy nie kończy rozwoju. Powinien zawierać sekcję ograniczeń i plan dalszych ulepszeń. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

## Przykład referencyjny

```markdown
# Projekt końcowy — kryteria oceny

- Strategia testów i uzasadnienie zakresu
- Testy UI krytycznych przepływów
- Testy API kontraktu i scenariuszy negatywnych
- Dane testowe tworzone automatycznie
- CI/CD z raportem i artefaktami
- README z decyzjami architektonicznymi
- Analiza znanych ograniczeń projektu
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
