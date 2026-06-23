# Emulatory, prawdziwe urządzenia i farmy urządzeń

> Moduł dwudziesty szósty przenosi strategię jakości na urządzenia mobilne. Mobile to nie tylko mniejszy ekran. To system operacyjny, uprawnienia, sieć, bateria, klawiatura ekranowa, różne urządzenia, sklepy aplikacji i zachowanie użytkownika w ruchu.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat warunków rzeczywistego użycia. Test mobilny powinien odpowiadać na pytanie, czy użytkownik może wykonać zadanie na urządzeniu, w sieci i z uprawnieniami, które realnie występują. Emulacja jest pomocna, ale nie wyczerpuje tematu.

Trzy zasady modułu:

1. **Dobierz narzędzie do typu produktu.** Mobile web, PWA, native i hybrid mają inne ryzyka.
2. **Macierz urządzeń wynika z ryzyka.** Nie testuj wszystkiego na wszystkim.
3. **Warunki systemowe są częścią testu.** Uprawnienia, offline, deep linki i powiadomienia są realnymi ścieżkami użytkownika.


## Cel lekcji

Ta lekcja koncentruje się na: **kiedy używać emulatorów, kiedy prawdziwych urządzeń, BrowserStack/Sauce Labs, macierz urządzeń, koszty i stabilność pipeline mobilnego**. Główne ryzyko: **zespół testuje tylko na jednym emulatorze, a problemy wydajności, klawiatury, sieci i sprzętu pojawiają się dopiero u użytkowników**. Po lekturze powinieneś umieć zaprojektować strategię testów mobilnych opartą na typie aplikacji, macierzy urządzeń i warunkach systemowych.

## Sytuacja przewodnia

aplikacja działa dobrze na emulatorze Pixel, ale na starszym iPhonie checkout jest wolny, a klawiatura zasłania pole CVC

## 1. Emulatory

Emulatory są szybkie, tanie i powtarzalne. Są dobre do większości testów smoke, regresji podstawowej i pracy deweloperskiej.

## 2. Prawdziwe urządzenia

Prawdziwe urządzenia pokazują realną wydajność, pamięć, zachowanie klawiatury, sensory, aparat, powiadomienia i ograniczenia systemu.

## 3. Farmy urządzeń

BrowserStack i Sauce Labs dają dostęp do wielu konfiguracji, ale zwiększają koszt, czas i zależność od sieci oraz dostawcy.

## 4. Macierz urządzeń

Macierz powinna wynikać z danych o użytkownikach i ryzyka. Nie testuj wszystkiego na wszystkim; wybierz reprezentatywne klasy urządzeń.

## 5. Pipeline mobilny

Testy mobilne są wolniejsze i bardziej kosztowne niż web. Rozdziel pull request, nightly i release, aby feedback był użyteczny.

## Przykład referencyjny

```markdown
# Przykładowa macierz urządzeń

Pull request:
- Android emulator, najnowszy Chrome, smoke checkout
- iPhone emulowany przez Playwright web, podstawowy smoke

Nightly:
- Pixel 7 real device
- iPhone 13 real device
- starszy Android z ograniczoną pamięcią

Release:
- pełny smoke na farmie urządzeń
- krytyczne ścieżki offline i uprawnienia
```

Przykład pokazuje, że test mobilny powinien uwzględniać nie tylko ekran, ale także urządzenie, system, sieć i uprawnienia.

## Lista kontrolna

- Czy wiesz, czy testujesz mobile web, PWA, native czy hybrid?
- Czy macierz urządzeń wynika z danych o użytkownikach i ryzyka?
- Czy testujesz odmowę uprawnień, a nie tylko zgodę?
- Czy deep link działa dla różnych stanów sesji?
- Czy offline i synchronizacja mają asercje stanu końcowego?
- Czy testy na prawdziwych urządzeniach są ograniczone do krytycznych ryzyk?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
