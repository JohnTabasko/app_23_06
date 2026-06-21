# JMeter i testy protokołów

> Moduł dwudziesty czwarty uczy prowadzić testy wydajnościowe jako eksperyment inżynierski. Obciążenie bez hipotezy, metryk i progów jest tylko ruchem generowanym w systemie.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat pytania: jaką decyzję ma wspierać test wydajnościowy? Czy system wytrzyma normalny ruch, gdzie jest granica, co stanie się przy piku, czy długotrwała praca degraduje usługę i czy wynik mieści się w budżecie?

Trzy zasady modułu:

1. **Najpierw hipoteza, potem ruch.** Test bez celu nie daje wiedzy.
2. **Percentyle są ważniejsze niż średnia.** Użytkownik w ogonie rozkładu też jest użytkownikiem.
3. **Wynik wymaga metryk systemu.** Bez CPU, pamięci, bazy i logów znasz objaw, nie przyczynę.


## Cel lekcji

Ta lekcja koncentruje się na: **thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów**. Główne ryzyko: **plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI**. Po lekturze powinieneś umieć zaprojektować test wydajnościowy z hipotezą, profilem obciążenia, progami i interpretacją wyników.

## Sytuacja przewodnia

organizacja ma istniejące testy JMeter dla HTTP i JMS, ale raporty są trudne do interpretacji, a dane użytkowników są wpisane na stałe

## 1. JMeter jako narzędzie protokołów

JMeter jest mocny w testach protokołów i starszych ekosystemach. Dobrze obsługuje HTTP, JDBC, JMS i złożone plany, ale wymaga dyscypliny organizacyjnej.

## 2. Thread groups i samplers

Thread group definiuje użytkowników i czas wykonania, a sampler wykonuje konkretną operację protokołu. Nazwy powinny opisywać zachowanie, nie tylko endpoint.

## 3. Assertions i timers

Assertions sprawdzają poprawność odpowiedzi, a timers kształtują ruch. Bez timerów test może generować nierealistyczne obciążenie.

## 4. Parametryzacja i korelacja

Dane powinny pochodzić z plików, zmiennych lub setupu, a nie być wpisane na stałe. Korelacja pozwala przenosić tokeny i identyfikatory między żądaniami.

## 5. Utrzymywalność planów

Duży plan JMeter wymaga konwencji nazw, modułów, wersjonowania i uruchamiania headless w CI. GUI jest dobre do projektowania, nie do pipeline.

## Przykład referencyjny

```text
Plan testu JMeter:

Thread Group: Checkout users
  CSV Data Set Config: users.csv
  HTTP Request Defaults: ${BASE_URL}
  Transaction Controller: Checkout
    HTTP Request: GET /products/${productId}
    HTTP Request: POST /cart
    HTTP Request: POST /checkout
  Response Assertion: status 2xx
  Constant Throughput Timer: 120 req/min
  Summary Report / JTL output
```

Przykład pokazuje, że test wydajnościowy powinien mieć profil ruchu, checks, thresholds i sposób interpretacji. Samo wysłanie wielu żądań nie wystarcza.

## Lista kontrolna

- Czy test ma hipotezę?
- Czy profil obciążenia odpowiada realnemu lub planowanemu ruchowi?
- Czy są progi p95/p99, error rate i throughput?
- Czy środowisko jest kontrolowane?
- Czy zbierasz metryki aplikacji i infrastruktury?
- Czy raport prowadzi do decyzji technicznej?

## Warsztat 1: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 2: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 3: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 4: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 5: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 6: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 7: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 8: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 9: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 10: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 11: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 12: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 13: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 14: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 15: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 16: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 17: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 18: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 19: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 20: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 21: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 22: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 23: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 24: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 25: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 26: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 27: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 28: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 29: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 30: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 31: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 32: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 33: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 34: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 35: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 36: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 37: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 38: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 39: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 40: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 41: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 42: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 43: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 44: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 45: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 46: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 47: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 48: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 49: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 50: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 51: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 52: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 53: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 54: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 55: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 56: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 57: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 58: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 59: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 60: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 61: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 62: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 63: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 64: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 65: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 66: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 67: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 68: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 69: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 70: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 71: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 72: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 73: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 74: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 75: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 76: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 77: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 78: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 79: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 80: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 81: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 82: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 83: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 84: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 85: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 86: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 87: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 88: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 89: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 90: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 91: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 92: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 93: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 94: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 95: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 96: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 97: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 98: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 99: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 100: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 101: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 102: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 103: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 104: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 105: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 106: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 107: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 108: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 109: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 110: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 111: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 112: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 113: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 114: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 115: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 116: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 117: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 118: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 119: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 120: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 121: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 122: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 123: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 124: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 125: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 126: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 127: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 128: Ćwiczenie

Weź proces związany z tematem „JMeter i testy protokołów”. Zdefiniuj hipotezę, profil ruchu, progi, metryki infrastruktury i decyzję, którą podejmiesz po wyniku.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 129: Hipoteza

Dla tematu „JMeter i testy protokołów” zacznij od hipotezy. Obszar lekcji to thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i utrzymywanie dużych planów testów protokołów. Hipoteza powinna mówić, co chcesz udowodnić albo obalić.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 130: Ryzyko wydajnościowe

Ryzyko tej lekcji brzmi: plan JMeter staje się nieczytelnym zbiorem samplerów, który trudno wersjonować, parametryzować i uruchamiać w CI. Jeśli test nie odnosi się do tego ryzyka, wynik może być efektowny, ale bezużyteczny.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 131: Model ruchu

Model ruchu powinien opisywać liczbę użytkowników, tempo, ramp-up, think time, rozkład operacji i dane. Nierealistyczny model daje nierealistyczne wnioski.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 132: Metryki

Mierz p95, p99, error rate, throughput, RPS, CPU, pamięć, bazę, kolejki i zależności zewnętrzne. Sama odpowiedź HTTP nie wystarczy.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 133: Środowisko

Środowisko testu wydajnościowego musi być opisane: wersje, dane, zasoby, konfiguracja autoskalowania, cache, limity i zależności.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 134: Raport

Raport powinien zawierać hipotezę, profil, wynik, porównanie z baseline, wąskie gardła, ograniczenia testu i rekomendację.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.

## Warsztat 135: CI

Nie każdy test wydajnościowy powinien działać w pull request. Krótkie testy regresji mogą działać w CI, a długie soak i stress powinny mieć osobny harmonogram.

Test wydajnościowy jest eksperymentem. Eksperyment bez hipotezy, kontroli warunków i interpretacji nie jest podstawą do decyzji.
