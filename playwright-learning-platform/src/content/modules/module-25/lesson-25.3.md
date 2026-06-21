# Docker Compose dla środowisk testowych

> Moduł dwudziesty piąty daje testerowi praktyczny warsztat pracy ze środowiskiem: terminalem, siecią, kontenerami, Kubernetes, sekretami i flagami funkcji. Wiele awarii testów nie wynika z Playwrighta, lecz z infrastruktury i konfiguracji.

## Jak czytać ten moduł

Czytaj ten moduł jak zestaw narzędzi diagnostycznych. Nie chodzi o zostanie administratorem systemów, lecz o umiejętność samodzielnego sprawdzenia, czy aplikacja działa, czy API jest osiągalne, czy kontener jest gotowy, czy sekret istnieje i czy flaga funkcji ma właściwy stan.

Trzy zasady modułu:

1. **Środowisko jest częścią testu.** Jeśli jest niejawne, wynik testu jest niepewny.
2. **Diagnozuj warstwami.** DNS, sieć, proces, kontener, aplikacja, dane i test to różne klasy problemów.
3. **Nie loguj sekretów.** Diagnostyka nie może naruszać bezpieczeństwa.


## Cel lekcji

Ta lekcja koncentruje się na: **uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska**. Główne ryzyko: **środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki**. Po lekturze powinieneś umieć diagnozować środowisko testowe i odróżniać problem infrastruktury od błędu aplikacji lub testu.

## Sytuacja przewodnia

lokalny smoke test wymaga aplikacji, PostgreSQL, Redis i Mailpit, które mają startować jedną komendą i być gotowe przed testami

## 1. Compose jako opis środowiska

Docker Compose pozwala opisać aplikację i jej zależności w jednym pliku. Dzięki temu środowisko jest łatwiejsze do odtworzenia lokalnie i w CI.

## 2. Healthcheck

depends_on bez healthchecka oznacza tylko, że kontener wystartował, nie że usługa jest gotowa. Testy powinny startować po gotowości zależności.

## 3. Sieci

Kontenery komunikują się po nazwach usług w sieci Compose. To inny model niż localhost na komputerze hosta.

## 4. Wolumeny

Wolumeny przechowują stan. Są przydatne, ale w testach mogą powodować zależność od poprzednich uruchomień, jeśli nie są czyszczone.

## 5. Seedowanie

Seed kontenerów powinien być deterministyczny i idempotentny. Wielokrotne uruchomienie nie powinno psuć środowiska.

## Przykład referencyjny

```yaml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: test
      POSTGRES_DB: app_test
    healthcheck:
      test: ['CMD-SHELL', 'pg_isready -U postgres']
      interval: 5s
      timeout: 3s
      retries: 20
  mailpit:
    image: axllent/mailpit:latest
    ports: ['8025:8025']
  app:
    build: .
    depends_on:
      db:
        condition: service_healthy
    environment:
      DATABASE_URL: postgres://postgres:test@db:5432/app_test
```

Przykład pokazuje, że diagnostyka środowiska powinna być konkretna: sprawdzamy healthcheck, sieć, konfigurację i stan zależności, zamiast zgadywać przyczynę awarii.

## Lista kontrolna

- Czy umiesz sprawdzić healthcheck aplikacji?
- Czy potrafisz odróżnić błąd DNS, TLS, CORS i cookie?
- Czy kontenery mają healthchecki?
- Czy dane w wolumenach nie zanieczyszczają testów?
- Czy sekrety są poza logami i repozytorium?
- Czy stan flag funkcji jest jawny dla testu?

## Warsztat 1: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 2: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 3: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 4: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 5: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 6: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 7: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 8: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 9: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 10: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 11: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 12: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 13: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 14: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 15: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 16: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 17: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 18: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 19: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 20: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 21: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 22: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 23: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 24: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 25: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 26: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 27: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 28: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 29: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 30: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 31: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 32: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 33: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 34: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 35: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 36: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 37: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 38: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 39: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 40: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 41: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 42: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 43: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 44: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 45: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 46: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 47: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 48: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 49: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 50: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 51: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 52: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 53: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 54: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 55: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 56: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 57: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 58: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 59: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 60: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 61: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 62: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 63: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 64: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 65: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 66: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 67: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 68: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 69: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 70: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 71: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 72: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 73: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 74: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 75: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 76: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 77: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 78: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 79: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 80: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 81: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 82: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 83: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 84: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 85: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 86: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 87: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 88: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 89: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 90: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 91: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 92: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 93: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 94: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 95: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 96: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 97: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 98: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 99: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 100: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 101: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 102: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 103: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 104: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 105: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 106: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 107: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 108: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 109: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 110: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 111: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 112: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 113: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 114: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 115: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 116: Bezpieczeństwo

Sekrety, tokeny i hasła nie mogą trafiać do logów. Skrypty diagnostyczne powinny pokazywać, że sekret istnieje, ale nie jego wartość.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 117: CI

CI uruchamia środowisko od zera. Jeśli lokalnie polegasz na istniejącym procesie, wolumenie albo ręcznej konfiguracji, pipeline ujawni problem.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 118: Dokumentacja

README środowiska powinno zawierać komendy startu, stopu, healthcheck, reset danych, wymagane porty i typowe problemy.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 119: Review

Podczas review zmian środowiskowych sprawdź: healthchecki, sekrety, porty, nazwy usług, cleanup danych, logi i wpływ na CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 120: Ćwiczenie

Weź awarię związaną z tematem „Docker Compose dla środowisk testowych”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 121: Warstwa diagnostyczna

Dla tematu „Docker Compose dla środowisk testowych” zacznij od warstwy. Obszar lekcji to uruchamianie aplikacji, baz i zależności, healthchecki, sieci, wolumeny, seedowanie kontenerów i powtarzalność środowiska. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 122: Ryzyko środowiska

Ryzyko tej lekcji brzmi: środowisko testowe jest uruchamiane ręcznie, zależności startują w przypadkowej kolejności, a dane w wolumenach powodują niepowtarzalne wyniki. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.
