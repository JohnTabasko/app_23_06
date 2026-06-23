# SLO, SLA, SLI i testowanie odporności

> Moduł dwudziesty trzeci pokazuje, jak patrzeć na system przez sygnały diagnostyczne: logi, metryki, ślady wykonania, identyfikatory korelacji i cele niezawodności. Test automatyczny mówi, że coś nie działa. Obserwowalność pomaga ustalić dlaczego.

## Jak czytać ten moduł

Czytaj ten moduł jak przewodnik skracania czasu diagnozy. W nowoczesnym systemie awaria testu może wynikać z frontendu, API, bazy, kolejki, usługi zewnętrznej, konfiguracji albo infrastruktury. Bez obserwowalności test widzi objaw, ale nie widzi drogi żądania przez system.

Trzy zasady modułu:

1. **Test musi zostawiać ślad.** Correlation ID i artefakty łączą raport testu z systemem.
2. **Metryki i logi wymagają kontekstu.** Wykres bez pytania jest tylko obrazkiem.
3. **SLO zamienia jakość w mierzalny cel.** Bez celu nie wiadomo, czy wynik jest akceptowalny.


## Cel lekcji

Ta lekcja koncentruje się na: **budżet błędów, alert fatigue, progi jakości, niezawodność, odporność usług i testy oparte na sygnałach produkcyjnych**. Główne ryzyko: **zespół nie wie, jaki poziom niezawodności jest akceptowalny, więc reaguje na każdy incydent tak samo albo ignoruje realne naruszenia jakości**. Po lekturze powinieneś umieć powiązać wynik testu z sygnałami systemu i skrócić drogę od awarii do przyczyny.

## Sytuacja przewodnia

checkout ma być dostępny dla 99.9% żądań miesięcznie, a testy i monitoring muszą pokazywać, kiedy budżet błędów jest zagrożony

## 1. SLI

SLI to miernik poziomu usługi, np. dostępność, opóźnienie, odsetek błędów, poprawność procesu. Musi być mierzalny.

## 2. SLO

SLO to cel jakościowy dla SLI. Powinien być ambitny, ale realistyczny. Zbyt restrykcyjny cel generuje fałszywe alarmy.

## 3. SLA

SLA to zobowiązanie wobec klienta lub organizacji. Ma konsekwencje biznesowe i prawne, dlatego nie powinno być mylone z wewnętrznym SLO.

## 4. Budżet błędów

Error budget pozwala podejmować decyzje: czy przyspieszamy rozwój, czy stabilizujemy system. Testy i monitoring powinny wspierać tę decyzję.

## 5. Testowanie odporności

Odporność oznacza sensowne zachowanie przy awarii zależności, opóźnieniu, przeciążeniu i częściowej niedostępności.

## Przykład referencyjny

```markdown
# Przykład SLI/SLO dla checkoutu

SLI: procent udanych żądań POST /checkout w ciągu 30 dni
SLO: 99.9% żądań kończy się statusem 2xx lub kontrolowanym 4xx
SLA: umowa z klientem enterprise określa rekompensatę poniżej 99.5%
Error budget: 0.1% żądań miesięcznie
Alert: spalenie 50% budżetu w 24h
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

## Głębsza analiza: Dostępność

Playwright integruje się z silnikiem `axe-core`. Możesz automatycznie skanować strony pod kątem zgodności z WCAG:
```typescript
import { injectAxe, checkA11y } from 'axe-playwright';
await injectAxe(page);
await checkA11y(page);
```
To pozwala na wykrycie błędów kontrastu, brakujących atrybutów `alt` czy niepoprawnej struktury nagłówków.
