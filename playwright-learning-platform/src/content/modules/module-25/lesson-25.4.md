# Kubernetes, sekrety i flagi funkcji

> Moduł dwudziesty piąty daje testerowi praktyczny warsztat pracy ze środowiskiem: terminalem, siecią, kontenerami, Kubernetes, sekretami i flagami funkcji. Wiele awarii testów nie wynika z Playwrighta, lecz z infrastruktury i konfiguracji.

## Jak czytać ten moduł

Czytaj ten moduł jak zestaw narzędzi diagnostycznych. Nie chodzi o zostanie administratorem systemów, lecz o umiejętność samodzielnego sprawdzenia, czy aplikacja działa, czy API jest osiągalne, czy kontener jest gotowy, czy sekret istnieje i czy flaga funkcji ma właściwy stan.

Trzy zasady modułu:

1. **Środowisko jest częścią testu.** Jeśli jest niejawne, wynik testu jest niepewny.
2. **Diagnozuj warstwami.** DNS, sieć, proces, kontener, aplikacja, dane i test to różne klasy problemów.
3. **Nie loguj sekretów.** Diagnostyka nie może naruszać bezpieczeństwa.


## Cel lekcji

Ta lekcja koncentruje się na: **podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia**. Główne ryzyko: **testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą**. Po lekturze powinieneś umieć diagnozować środowisko testowe i odróżniać problem infrastruktury od błędu aplikacji lub testu.

## Sytuacja przewodnia

zespół wdraża nową wersję checkoutu do środowiska efemerycznego per pull request i musi sprawdzić rollout, sekrety oraz flagę nowego flow płatności

## 1. Kubernetes dla testera

Tester nie musi administrować klastrem, ale powinien rozumieć podstawowe obiekty: pod, deployment, service, config map, secret i ingress.

## 2. Rollout

Rollout określa, czy nowa wersja została wdrożona poprawnie. Testy nie powinny startować, gdy deployment jest w połowie aktualizacji.

## 3. Sekrety

Sekrety muszą być przechowywane i przekazywane bezpiecznie. Testy nie powinny wypisywać ich w logach ani artefaktach.

## 4. Flagi funkcji

Feature flags zmieniają zachowanie bez wdrożenia kodu. Test musi wiedzieć, które flagi są włączone, inaczej wynik będzie niejednoznaczny.

## 5. Środowiska efemeryczne

Ephemeral environments per branch lub PR dają izolację, ale wymagają automatycznego tworzenia, seedowania, testowania i usuwania.

## Przykład referencyjny

```bash
kubectl get pods -n test
kubectl describe deployment checkout -n test
kubectl rollout status deployment/checkout -n test
kubectl get configmap checkout-config -n test -o yaml
kubectl get secret checkout-secrets -n test

# Feature flag przez API konfiguracji
curl -fsS "$CONFIG_URL/flags/new-checkout" | jq .enabled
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

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 2: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 9: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 10: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 17: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 18: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 25: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 26: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 33: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 34: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 41: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 42: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 49: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 50: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 57: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 58: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 65: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 66: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 73: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 74: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 81: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 82: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 89: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 90: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 97: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 98: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 105: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 106: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 113: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 114: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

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

Weź awarię związaną z tematem „Kubernetes, sekrety i flagi funkcji”. Napisz procedurę diagnostyczną w pięciu krokach: co sprawdzasz, jaką komendą i jak interpretujesz wynik.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 121: Warstwa diagnostyczna

Dla tematu „Kubernetes, sekrety i flagi funkcji” zacznij od warstwy. Obszar lekcji to podstawy Kubernetes, pody, services, config maps, secrets, rollout, środowiska efemeryczne, feature flags i kontrolowane wdrożenia. Ustal, czy problem dotyczy systemu operacyjnego, sieci, kontenera, aplikacji, danych czy samego testu.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 122: Ryzyko środowiska

Ryzyko tej lekcji brzmi: testy działają w nieznanym stanie klastra, używają złej konfiguracji albo nie rozpoznają, że funkcja jest wyłączona flagą. Jeżeli środowisko nie jest kontrolowane, test może być poprawny i nadal regularnie padać.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.

## Warsztat 123: Powtarzalność

Powtarzalne środowisko ma opisane zależności, wersje, konfigurację, dane i sposób startu. Ręczna instrukcja nie jest wystarczająca dla CI.

Dobry tester full stack nie musi znać każdego narzędzia infrastruktury głęboko, ale potrafi zadać właściwe pytanie i zebrać dowody z właściwej warstwy.
