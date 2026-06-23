# Grafana, Prometheus, Loki i Kibana

> Moduł dwudziesty trzeci pokazuje, jak patrzeć na system przez sygnały diagnostyczne: logi, metryki, ślady wykonania, identyfikatory korelacji i cele niezawodności. Test automatyczny mówi, że coś nie działa. Obserwowalność pomaga ustalić dlaczego.

## Jak czytać ten moduł

Czytaj ten moduł jak przewodnik skracania czasu diagnozy. W nowoczesnym systemie awaria testu może wynikać z frontendu, API, bazy, kolejki, usługi zewnętrznej, konfiguracji albo infrastruktury. Bez obserwowalności test widzi objaw, ale nie widzi drogi żądania przez system.

Trzy zasady modułu:

1. **Test musi zostawiać ślad.** Correlation ID i artefakty łączą raport testu z systemem.
2. **Metryki i logi wymagają kontekstu.** Wykres bez pytania jest tylko obrazkiem.
3. **SLO zamienia jakość w mierzalny cel.** Bez celu nie wiadomo, czy wynik jest akceptowalny.


## Cel lekcji

Ta lekcja koncentruje się na: **czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych**. Główne ryzyko: **zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości**. Po lekturze powinieneś umieć powiązać wynik testu z sygnałami systemu i skrócić drogę od awarii do przyczyny.

## Sytuacja przewodnia

po wdrożeniu nowej wersji testy checkoutu zaczynają padać, a dashboard pokazuje wzrost p95 i błędów 5xx w usłudze payment-api

## 1. Dashboard jako odpowiedź na pytanie

Dobry dashboard nie jest zbiorem wykresów. Odpowiada na konkretne pytania: czy usługa działa, czy jest wolna, czy rośnie liczba błędów i czy dotyczy to testowanego przepływu.

## 2. Prometheus i PromQL

Prometheus zbiera metryki, a PromQL pozwala pytać o rate, percentyle, błędy i saturację. Tester nie musi być ekspertem, ale powinien czytać podstawowe sygnały.

## 3. Grafana

Grafana wizualizuje metryki i pomaga porównywać przebiegi. W testach przydatne są dashboardy dla środowisk testowych i krytycznych usług.

## 4. Loki i Kibana

Loki i Kibana służą do analizy logów. Szukanie po correlation ID powinno prowadzić do pełnego kontekstu awarii.

## 5. Alerty

Alert powinien mieć próg, właściciela i link do dashboardu lub runbooka. Alert bez akcji jest hałasem.

## Przykład referencyjny

```promql
# Przykładowe zapytania PromQL
sum(rate(http_requests_total{service="payment-api",status=~"5.."}[5m]))

histogram_quantile(
  0.95,
  sum(rate(http_request_duration_seconds_bucket{service="payment-api"}[5m])) by (le)
)
```

```logql
{service="checkout-api"} |= "e2e-" |= "PaymentCaptured"
```

Przykład pokazuje, że obserwowalność zaczyna się już w teście. Jeśli test nie przekazuje kontekstu diagnostycznego, późniejsza analiza będzie wolniejsza.

## Lista kontrolna

- Czy test ma correlation ID lub inny identyfikator diagnostyczny?
- Czy wiadomo, gdzie szukać logów i trace?
- Czy metryki odpowiadają na konkretne pytanie?
- Czy dashboard pokazuje trend, a nie tylko pojedynczy punkt?
- Czy alert ma właściciela i próg?
- Czy SLO jest powiązane z realnym doświadczeniem użytkownika?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
