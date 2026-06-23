# Aplikacje mobilne webowe, natywne i hybrydowe

> Moduł dwudziesty szósty przenosi strategię jakości na urządzenia mobilne. Mobile to nie tylko mniejszy ekran. To system operacyjny, uprawnienia, sieć, bateria, klawiatura ekranowa, różne urządzenia, sklepy aplikacji i zachowanie użytkownika w ruchu.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat warunków rzeczywistego użycia. Test mobilny powinien odpowiadać na pytanie, czy użytkownik może wykonać zadanie na urządzeniu, w sieci i z uprawnieniami, które realnie występują. Emulacja jest pomocna, ale nie wyczerpuje tematu.

Trzy zasady modułu:

1. **Dobierz narzędzie do typu produktu.** Mobile web, PWA, native i hybrid mają inne ryzyka.
2. **Macierz urządzeń wynika z ryzyka.** Nie testuj wszystkiego na wszystkim.
3. **Warunki systemowe są częścią testu.** Uprawnienia, offline, deep linki i powiadomienia są realnymi ścieżkami użytkownika.


## Cel lekcji

Ta lekcja koncentruje się na: **różnice między mobile web, PWA, aplikacją natywną i hybrydową oraz ich konsekwencje dla strategii testów, narzędzi i ryzyk**. Główne ryzyko: **zespół traktuje wszystkie produkty mobilne tak samo i używa niewłaściwego narzędzia albo pomija ryzyka specyficzne dla platformy**. Po lekturze powinieneś umieć zaprojektować strategię testów mobilnych opartą na typie aplikacji, macierzy urządzeń i warunkach systemowych.

## Sytuacja przewodnia

firma ma responsywny sklep webowy, PWA z trybem offline i aplikację hybrydową do programu lojalnościowego; każdy produkt wymaga innej strategii testów

## 1. Mobile web

Mobile web to aplikacja webowa używana w przeglądarce mobilnej. Playwright dobrze sprawdza viewport, user agent, emulację urządzeń, geolokalizację i podstawowe zachowanie responsywne.

## 2. PWA

PWA dodaje service worker, cache, instalację i często tryb offline. Strategia testów musi objąć nie tylko UI, ale też stan sieci, cache i aktualizację zasobów.

## 3. Aplikacje natywne

Aplikacja natywna działa bezpośrednio na iOS lub Androidzie. Wymaga narzędzi takich jak Appium, XCUITest, Espresso albo testów dostawcy platformy.

## 4. Aplikacje hybrydowe

Hybryda łączy natywną powłokę i webview. Test musi rozumieć przełączanie kontekstów oraz granicę między natywnym UI a warstwą webową.

## 5. Strategia według ryzyka

Nie wybieraj narzędzia odruchowo. Najpierw określ, czy ryzyko dotyczy layoutu, systemu operacyjnego, sensorów, sieci, sklepu aplikacji, wydajności czy logiki backendu.

## Przykład referencyjny

```markdown
# Macierz strategii mobilnej

Produkt: PWA sklepu
Ryzyka:
- responsywność checkoutu
- cache i tryb offline
- instalacja na ekranie głównym
- push notifications
- synchronizacja koszyka po powrocie online

Narzędzia:
- Playwright: mobile web, viewport, geolokalizacja, offline
- Lighthouse: PWA i wydajność
- testy na urządzeniach: krytyczny checkout
```

Przykład pokazuje, że test mobilny powinien uwzględniać nie tylko ekran, ale także urządzenie, system, sieć i uprawnienia.

## Lista kontrolna

- Czy wiesz, czy testujesz mobile web, PWA, native czy hybrid?
- Czy macierz urządzeń wynika z danych o użytkownikach i ryzyka?
- Czy testujesz odmowę uprawnień, a nie tylko zgodę?
- Czy deep link działa dla różnych stanów sesji?
- Czy offline i synchronizacja mają asercje stanu końcowego?
- Czy testy na prawdziwych urządzeniach są ograniczone do krytycznych ryzyk?

## Głębsza analiza tematu: Geolokalizacja

Testowanie funkcji zależnych od lokalizacji (np. wyszukiwarka najbliższych sklepów) wymaga emulacji współrzędnych GPS. W Playwright robimy to na poziomie kontekstu:
```typescript
const context = await browser.newContext({
  permissions: ['geolocation'],
  geolocation: { latitude: 52.2297, longitude: 21.0122 }, // Warszawa
});
```
Możesz także emulować strefę czasową (`timezoneId`) oraz język (`locale`), aby sprawdzić jak aplikacja zachowuje się dla użytkownika z innej części świata.
