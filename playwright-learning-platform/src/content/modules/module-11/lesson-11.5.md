# Dobre praktyki i optymalizacja CI/CD

> Moduł jedenasty przenosi automatyzację z komputera autora do procesu dostarczania oprogramowania. Dopiero w CI/CD testy stają się wspólną bramką jakości, a nie prywatnym skryptem uruchamianym lokalnie.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat feedbacku. Pipeline ma odpowiedzieć szybko i wiarygodnie: czy zmiana jest bezpieczna, co się zepsuło, gdzie są dowody i kto powinien zareagować. Składnia konkretnej platformy jest drugorzędna wobec zasad: powtarzalność, sekrety, artefakty, równoległość i koszt.

Trzy zasady modułu:

1. **CI musi być odtwarzalne.** Każda zależność powinna być jawna.
2. **Artefakty muszą istnieć po awarii.** Czerwony pipeline bez raportu jest prawie bezużyteczny.
3. **Nie każdy test działa zawsze.** Zestaw testów dobieraj do ryzyka i momentu procesu.


## Cel lekcji

Ta lekcja koncentruje się na: **szybki feedback, cache, dzielenie testów, bramki jakości, obsługa flaky tests, bezpieczeństwo, optymalizacja kosztów i strategia tagowania**. Główne ryzyko: **pipeline jest wolny, drogi i niestabilny, więc zespół zaczyna go omijać albo ignorować wyniki**. Po lekturze powinieneś umieć zaprojektować pipeline, który daje szybki feedback, publikuje diagnostykę i bezpiecznie obsługuje konfigurację.

## Sytuacja przewodnia

pełna regresja trwa ponad godzinę, a pull requesty czekają w kolejce, dlatego zespół musi rozdzielić smoke, regresję i testy wolne

## 1. Szybki feedback

Pull request powinien dostać informację szybko. Nie oznacza to pełnej regresji przy każdej zmianie, lecz dobrze dobrany zestaw testów o wysokiej wartości.

## 2. Cache z rozsądkiem

Cache przyspiesza pipeline, ale nie może powodować nieodtwarzalnych wyników. `npm ci` i lockfile są fundamentem.

## 3. Dzielenie testów

Sharding i parallel jobs skracają czas, ale wymagają izolacji danych i stabilnego raportowania wyników z wielu części.

## 4. Bramki jakości

Quality gate powinien być prosty: np. brak awarii testów krytycznych, flaky rate poniżej progu, raporty opublikowane.

## 5. Koszt i bezpieczeństwo

CI kosztuje pieniądze i używa sekretów. Optymalizuj czas, ogranicz dostęp do sekretów i nie uruchamiaj kosztownych testów bez potrzeby.

## Przykład referencyjny

```yaml
# Strategia:
# - pull_request: lint + typy + smoke chromium
# - main: smoke + testy API + podstawowy zestaw E2E
# - nightly: pełna regresja, visual, multi-browser
# - release: quality gate dla krytycznych przepływów
```

Przykład pokazuje wzorzec pipeline: deterministyczna instalacja, uruchomienie testów, zmienne środowiskowe i publikacja artefaktów zawsze, także po awarii.

## Lista kontrolna

- Czy pipeline używa deterministycznej instalacji zależności?
- Czy przeglądarki i zależności systemowe są jawnie instalowane albo dostarczone przez obraz?
- Czy sekrety są bezpieczne i nie trafiają do logów?
- Czy raporty i trace są publikowane przy awarii?
- Czy zestaw testów pasuje do typu zdarzenia: PR, main, nightly, release?
- Czy koszty i czas wykonania są monitorowane?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.

## Głębsza analiza: Bezpieczeństwo

Testowanie bezpieczeństwa w Playwright może obejmować:
- **XSS**: Sprawdzanie czy formularze filtrują złośliwe skrypty.
- **Autoryzacja**: Weryfikacja czy użytkownik bez uprawnień nie ma dostępu do chronionych tras (nawet jeśli przycisk w menu jest ukryty).
- **Nagłówki**: Sprawdzanie obecności nagłówków bezpieczeństwa (CSP, HSTS) w odpowiedziach serwera.
