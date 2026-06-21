# Debugowanie wspierane przez sztuczną inteligencję i analiza logów

> Moduł dwudziesty siódmy uczy korzystać ze sztucznej inteligencji jako wsparcia pracy testera, a nie jako zamiennika myślenia. AI może przyspieszyć analizę, generowanie pomysłów i porządkowanie logów, ale wymaga kontroli prywatności, weryfikacji i odpowiedzialnego procesu.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat odpowiedzialności. Model językowy może pomóc wygenerować listę pytań, przypadków, danych lub hipotez, ale nie zna pełnego kontekstu produktu, decyzji biznesowych i ograniczeń prawnych. Tester nadal odpowiada za jakość wniosków.

Trzy zasady modułu:

1. **AI generuje hipotezy, nie prawdę.** Każdy wynik wymaga weryfikacji.
2. **Dane są granicą bezpieczeństwa.** Nie wklejaj sekretów ani danych osobowych bez zatwierdzonego procesu.
3. **Review człowieka jest obowiązkowe.** Kod, testy i decyzje wspierane przez AI muszą być sprawdzone.


## Cel lekcji

Ta lekcja koncentruje się na: **podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji**. Główne ryzyko: **tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach**. Po lekturze powinieneś umieć korzystać z AI tak, aby zwiększać jakość pracy testera bez utraty kontroli nad prywatnością i poprawnością decyzji.

## Sytuacja przewodnia

test płatności pada w CI, raport zawiera trace, logi konsoli i kilka odpowiedzi API, a tester chce uporządkować hipotezy przyczyn

## 1. AI porządkuje, ale nie dowodzi

Model może streścić logi i zaproponować hipotezy. Nie ma jednak dostępu do prawdy systemu, jeśli nie dostarczysz dowodów. Hipotezy trzeba potwierdzić.

## 2. Anonimizacja

Przed wklejeniem logów usuń tokeny, hasła, dane osobowe, identyfikatory klientów i sekrety. Najlepiej używać narzędzia zatwierdzonego przez organizację.

## 3. Hipotezy przyczyn

Dobry prompt prosi o hipotezy i dowody, nie o jedną pewną odpowiedź. To zmniejsza ryzyko halucynacji i wspiera myślenie diagnostyczne.

## 4. Flaky testy

AI może pomóc grupować objawy niestabilności: timeouty, dane, sieć, równoległość, środowisko. Nadal potrzebujesz metryk i powtarzalnych eksperymentów.

## 5. Ograniczenia rekomendacji

Model może zasugerować nieistniejącą opcję Playwrighta albo błędną komendę. Każdą rekomendację techniczną sprawdź w dokumentacji lub eksperymencie.

## Przykład referencyjny

```markdown
# Prompt do analizy awarii

Oto zanonimizowane dane z awarii testu Playwright.
Nie zgaduj jednej przyczyny. Przygotuj listę hipotez z dowodami do sprawdzenia.

Dane:
- krok: kliknięcie „Zapłać”
- oczekiwano: status „Opłacone”
- aktualny URL: /checkout
- response POST /api/payments: 502
- console error: Payment provider unavailable

Zwróć:
1. najbardziej prawdopodobne hipotezy
2. dowody za i przeciw
3. kolejne komendy lub artefakty do sprawdzenia
4. czego nie da się ustalić z tych danych
```

Przykład pokazuje, że dobry prompt ogranicza zakres, wymaga uzasadnienia i przypomina o założeniach. AI ma wspierać analizę, a nie zastępować odpowiedzialność testera.

## Lista kontrolna

- Czy prompt zawiera kontekst i oczekiwany format?
- Czy wynik AI został zweryfikowany?
- Czy nie przekazano danych osobowych ani sekretów?
- Czy oznaczono założenia i niewiadome?
- Czy decyzja końcowa należy do człowieka?
- Czy zespół ma politykę użycia AI?

## Warsztat 1: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 2: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 3: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 4: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 5: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 6: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 7: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 8: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 9: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 10: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 11: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 12: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 13: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 14: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 15: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 16: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 17: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 18: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 19: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 20: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 21: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 22: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 23: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 24: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 25: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 26: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 27: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 28: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 29: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 30: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 31: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 32: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 33: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 34: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 35: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 36: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 37: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 38: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 39: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 40: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 41: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 42: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 43: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 44: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 45: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 46: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 47: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 48: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 49: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 50: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 51: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 52: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 53: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 54: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 55: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 56: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 57: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 58: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 59: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 60: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 61: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 62: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 63: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 64: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 65: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 66: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 67: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 68: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 69: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 70: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 71: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 72: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 73: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 74: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 75: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 76: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 77: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 78: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 79: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 80: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 81: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 82: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 83: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 84: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 85: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 86: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 87: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 88: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 89: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 90: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 91: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 92: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 93: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 94: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 95: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 96: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 97: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 98: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 99: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 100: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 101: Prywatność

Dane testowe, logi i screenshoty mogą zawierać PII i sekrety. Redakcja danych przed użyciem AI jest obowiązkowym elementem procesu.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 102: Dokumentacja

Jeżeli AI pomogła stworzyć ważną decyzję, checklistę albo kod, zapisz źródło, prompt lub przynajmniej zakres użycia. To wspiera audyt i review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 103: Zespół

AI w QA wymaga zasad zespołowych: dozwolone narzędzia, dane, review, oznaczenia, odpowiedzialność i ścieżka eskalacji wątpliwości.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 104: Ćwiczenie

Weź zadanie związane z tematem „Debugowanie wspierane przez sztuczną inteligencję i analiza logów”. Napisz prompt, wygeneruj wynik, oznacz trzy założenia i przygotuj listę weryfikacji, zanim wynik trafi do repozytorium.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 105: Cel użycia AI

Dla tematu „Debugowanie wspierane przez sztuczną inteligencję i analiza logów” zacznij od celu. Obszar lekcji to podsumowanie trace, logów, stack trace, hipotezy przyczyn, analiza flaky testów i ograniczenia automatycznych rekomendacji. Nie używaj AI dlatego, że jest dostępne; używaj jej, gdy skraca analizę albo poszerza listę hipotez.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 106: Ryzyko AI

Ryzyko tej lekcji brzmi: tester wkleja do AI wrażliwe logi albo przyjmuje halucynowaną przyczynę awarii bez weryfikacji w dowodach. Najgroźniejsze są odpowiedzi brzmiące przekonująco, ale niepoparte dowodami lub naruszające politykę danych.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 107: Prompt

Dobry prompt zawiera rolę, kontekst, ograniczenia, format odpowiedzi, kryteria jakości i prośbę o oznaczenie założeń. Im mniej kontekstu, tym bardziej ogólny wynik.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.

## Warsztat 108: Weryfikacja

Wynik AI porównaj z wymaganiami, dokumentacją, kodem, logami i wiedzą domenową. Nie przenoś odpowiedzi do testów bez review.

Sztuczna inteligencja może przyspieszyć pracę testera, ale tylko wtedy, gdy jest używana w procesie, który chroni dane, wymaga weryfikacji i jasno przypisuje odpowiedzialność człowiekowi.
