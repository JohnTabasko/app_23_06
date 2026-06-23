# Podstawy Appium

> Moduł dwudziesty szósty przenosi strategię jakości na urządzenia mobilne. Mobile to nie tylko mniejszy ekran. To system operacyjny, uprawnienia, sieć, bateria, klawiatura ekranowa, różne urządzenia, sklepy aplikacji i zachowanie użytkownika w ruchu.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat warunków rzeczywistego użycia. Test mobilny powinien odpowiadać na pytanie, czy użytkownik może wykonać zadanie na urządzeniu, w sieci i z uprawnieniami, które realnie występują. Emulacja jest pomocna, ale nie wyczerpuje tematu.

Trzy zasady modułu:

1. **Dobierz narzędzie do typu produktu.** Mobile web, PWA, native i hybrid mają inne ryzyka.
2. **Macierz urządzeń wynika z ryzyka.** Nie testuj wszystkiego na wszystkim.
3. **Warunki systemowe są częścią testu.** Uprawnienia, offline, deep linki i powiadomienia są realnymi ścieżkami użytkownika.


## Cel lekcji

Ta lekcja koncentruje się na: **architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych**. Główne ryzyko: **testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview**. Po lekturze powinieneś umieć zaprojektować strategię testów mobilnych opartą na typie aplikacji, macierzy urządzeń i warunkach systemowych.

## Sytuacja przewodnia

aplikacja hybrydowa ma ekran logowania natywny, a po zalogowaniu osadzony webview z panelem klienta

## 1. Architektura Appium

Appium jest serwerem automatyzacji, który komunikuje się z driverami platform: UiAutomator2 dla Androida i XCUITest dla iOS. Test wysyła komendy WebDriver, a driver wykonuje je na urządzeniu.

## 2. Capabilities

Capabilities opisują urządzenie, platformę, aplikację i sposób automatyzacji. Błędne capabilities powodują problemy już przed startem testu.

## 3. Lokatory mobilne

Najstabilniejsze są accessibility id i identyfikatory dostępności. XPath w aplikacjach mobilnych bywa wolny i kruchy.

## 4. Gesty

Tap, swipe, scroll, long press i drag wymagają uwzględnienia rozmiaru ekranu, dynamiki animacji i różnic między platformami.

## 5. Konteksty hybrydowe

W aplikacji hybrydowej możesz przełączać się między kontekstem natywnym i webview. Test musi wiedzieć, gdzie znajduje się element.

## Przykład referencyjny

```typescript
import { remote } from 'webdriverio';

const driver = await remote({
  hostname: 'localhost',
  port: 4723,
  capabilities: {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Pixel_7_API_35',
    'appium:app': '/path/to/app.apk',
  },
});

await driver.$('~Adres e-mail').setValue('qa@example.test');
await driver.$('~Hasło').setValue('Correct-Horse-Battery-7!');
await driver.$('~Zaloguj').click();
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
