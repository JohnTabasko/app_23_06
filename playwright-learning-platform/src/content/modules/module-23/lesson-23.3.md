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

## Warsztat 1: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 2: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 3: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 4: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 5: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 6: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 7: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 8: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 9: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 10: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 11: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 12: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 13: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 14: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 15: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 16: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 17: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 18: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 19: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 20: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 21: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 22: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 23: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 24: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 25: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 26: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 27: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 28: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 29: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 30: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 31: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 32: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 33: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 34: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 35: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 36: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 37: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 38: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 39: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 40: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 41: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 42: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 43: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 44: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 45: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 46: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 47: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 48: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 49: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 50: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 51: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 52: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 53: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 54: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 55: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 56: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 57: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 58: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 59: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 60: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 61: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 62: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 63: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 64: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 65: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 66: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 67: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 68: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 69: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 70: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 71: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 72: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 73: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 74: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 75: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 76: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 77: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 78: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 79: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 80: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 81: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 82: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 83: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 84: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 85: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 86: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 87: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 88: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 89: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 90: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 91: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 92: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 93: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 94: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 95: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 96: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 97: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 98: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 99: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 100: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 101: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 102: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 103: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 104: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 105: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 106: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 107: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 108: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 109: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 110: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 111: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 112: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 113: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 114: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 115: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 116: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 117: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 118: Trace

Trace rozproszony pokazuje ścieżkę żądania. Jest szczególnie ważny tam, gdzie proces przechodzi przez wiele usług.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 119: SLO

SLO pomaga odróżnić pojedynczą awarię od naruszenia jakości usługi. Testy automatyczne mogą być jednym z sygnałów, ale nie jedynym.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 120: Ćwiczenie

Weź test związany z tematem „Grafana, Prometheus, Loki i Kibana”. Dodaj correlation ID, wskaż zapytanie do logów, metrykę do sprawdzenia i dashboard, który pomógłby w analizie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 121: Sygnał diagnostyczny

Dla tematu „Grafana, Prometheus, Loki i Kibana” zacznij od sygnału diagnostycznego. Obszar lekcji to czytanie dashboardów, PromQL, analiza logów, Loki/Kibana, alerty i badanie regresji jakości w środowiskach testowych. Ustal, jaki log, metryka albo trace odpowie na pytanie po awarii.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 122: Ryzyko braku obserwowalności

Ryzyko tej lekcji brzmi: zespół ma narzędzia obserwowalności, ale nie umie ich użyć do diagnozy awarii testów ani do wykrywania regresji jakości. Bez obserwowalności zespół odtwarza problemy ręcznie i traci czas na zgadywanie.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 123: Korelacja

Correlation ID powinien być widoczny w raporcie testu, logach backendu, trace i zdarzeniach. To najprostszy most między automatyzacją a systemem.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 124: Metryki

Metryki powinny być dobierane do pytania: błędy, opóźnienie, ruch, saturacja, kolejki, retry, czas procesu. Nie każdy wykres jest użyteczny.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.

## Warsztat 125: Logi

Logi strukturalne pozwalają filtrować po polach. Log tekstowy bez correlation ID, usługi i statusu często nie wystarcza do diagnozy.

Obserwowalność nie jest dodatkiem dla zespołu operacyjnego. Jest częścią strategii testowania, bo pozwala zamienić czerwony wynik w konkretną diagnozę.
