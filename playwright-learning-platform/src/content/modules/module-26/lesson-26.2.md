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

## Warsztat 1: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 2: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 3: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 4: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 5: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 6: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 7: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 8: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 9: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 10: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 11: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 12: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 13: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 14: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 15: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 16: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 17: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 18: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 19: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 20: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 21: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 22: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 23: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 24: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 25: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 26: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 27: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 28: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 29: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 30: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 31: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 32: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 33: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 34: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 35: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 36: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 37: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 38: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 39: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 40: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 41: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 42: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 43: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 44: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 45: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 46: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 47: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 48: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 49: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 50: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 51: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 52: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 53: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 54: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 55: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 56: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 57: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 58: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 59: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 60: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 61: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 62: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 63: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 64: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 65: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 66: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 67: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 68: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 69: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 70: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 71: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 72: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 73: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 74: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 75: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 76: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 77: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 78: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 79: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 80: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 81: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 82: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 83: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 84: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 85: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 86: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 87: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 88: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 89: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 90: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 91: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 92: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 93: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 94: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 95: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 96: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 97: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 98: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 99: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 100: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 101: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 102: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 103: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 104: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 105: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 106: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 107: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 108: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 109: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 110: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 111: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 112: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 113: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 114: Ryzyko mobilne

Ryzyko tej lekcji brzmi: testy mobilne są kruche, bo używają przypadkowych lokatorów, źle ustawionych capabilities i nie rozumieją różnicy między kontekstem natywnym a webview. Mobile ujawnia problemy, których nie widać na desktopie: klawiatura, sieć, wydajność, uprawnienia, orientacja i pamięć.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 115: Urządzenia

Macierz urządzeń powinna obejmować klasy sprzętu, a nie przypadkową listę modeli. Weź pod uwagę system, wersję, rozdzielczość, wydajność i udział użytkowników.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 116: Sieć

Użytkownik mobilny często traci sieć lub przechodzi między Wi‑Fi a LTE. Testy offline i synchronizacji powinny być częścią strategii, jeśli aplikacja zapisuje dane lokalnie.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 117: Uprawnienia

Uprawnienie przyznane, odmówione i cofnięte to trzy różne stany. Aplikacja musi mieć sensowny fallback dla każdego z nich.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 118: CI

Pipeline mobilny powinien być warstwowy: emulatory dla szybkiego feedbacku, prawdziwe urządzenia dla krytycznych ścieżek i farmy urządzeń dla release.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 119: Review

Podczas review testu mobilnego pytaj: jaki typ urządzenia reprezentuje, jakie uprawnienia zakłada, co stanie się offline i czy wynik da się zdiagnozować po awarii.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 120: Ćwiczenie

Weź scenariusz związany z tematem „Podstawy Appium”. Dopisz wariant: odmowa uprawnienia, wejście przez deep link, utrata sieci i powrót online. Określ, które z nich wymagają prawdziwego urządzenia.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.

## Warsztat 121: Typ produktu

Dla tematu „Podstawy Appium” zacznij od typu produktu. Obszar lekcji to architektura Appium, capabilities, lokatory, gesty, oczekiwania, stabilność testów aplikacji natywnych i hybrydowych. Inaczej testuje się stronę responsywną, inaczej PWA, inaczej aplikację natywną i hybrydową.

Testowanie mobilne wymaga myślenia o kontekście użytkownika. Urządzenie, system i sieć są częścią produktu, a nie tylko tłem dla aplikacji.
