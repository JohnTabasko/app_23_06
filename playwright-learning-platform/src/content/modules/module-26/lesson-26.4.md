# Uprawnienia, linki głębokie i tryb offline

> Moduł dwudziesty szósty przenosi strategię jakości na urządzenia mobilne. Mobile to nie tylko mniejszy ekran. To system operacyjny, uprawnienia, sieć, bateria, klawiatura ekranowa, różne urządzenia, sklepy aplikacji i zachowanie użytkownika w ruchu.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat warunków rzeczywistego użycia. Test mobilny powinien odpowiadać na pytanie, czy użytkownik może wykonać zadanie na urządzeniu, w sieci i z uprawnieniami, które realnie występują. Emulacja jest pomocna, ale nie wyczerpuje tematu.

Trzy zasady modułu:

1. **Dobierz narzędzie do typu produktu.** Mobile web, PWA, native i hybrid mają inne ryzyka.
2. **Macierz urządzeń wynika z ryzyka.** Nie testuj wszystkiego na wszystkim.
3. **Warunki systemowe są częścią testu.** Uprawnienia, offline, deep linki i powiadomienia są realnymi ścieżkami użytkownika.


## Cel lekcji

Ta lekcja koncentruje się na: **uprawnienia systemowe, push notifications, deep linki, utrata sieci, cache lokalny i synchronizacja po powrocie online**. Główne ryzyko: **aplikacja działa w idealnych warunkach, ale zawodzi przy odmowie uprawnienia, wejściu przez deep link, utracie sieci lub konflikcie synchronizacji**. Po lekturze powinieneś umieć zaprojektować strategię testów mobilnych opartą na typie aplikacji, macierzy urządzeń i warunkach systemowych.

## Sytuacja przewodnia

użytkownik otwiera link do zamówienia z e-maila, traci sieć podczas edycji adresu i po powrocie online oczekuje poprawnej synchronizacji danych

## 1. Uprawnienia systemowe

Lokalizacja, aparat, mikrofon, zdjęcia i powiadomienia wymagają zgody użytkownika. Testuj zgodę, odmowę i zmianę decyzji.

## 2. Push notifications

Powiadomienia push łączą aplikację, system operacyjny i backend. Wymagają osobnej strategii testów oraz często środowiska dostawcy.

## 3. Deep links

Deep link powinien otworzyć właściwy ekran i zachować kontekst użytkownika. Testuj link dla użytkownika zalogowanego, niezalogowanego i bez uprawnień.

## 4. Offline

Tryb offline wymaga sprawdzenia cache, lokalnego zapisu, komunikatu użytkownika i synchronizacji po odzyskaniu sieci.

## 5. Konflikty synchronizacji

Jeżeli dane zmieniono lokalnie i na serwerze, aplikacja musi mieć strategię konfliktu: ostatni zapis, merge, pytanie użytkownika albo blokada.

## Przykład referencyjny

```typescript
// Playwright mobile web/PWA example
await context.grantPermissions(['geolocation']);
await context.setGeolocation({ latitude: 52.2297, longitude: 21.0122 });
await page.goto('/pickup-points');
await expect(page.getByText('Warszawa')).toBeVisible();

await context.setOffline(true);
await page.getByLabel('Notatka').fill('odbiór po 18:00');
await expect(page.getByRole('status')).toContainText('Zapisano lokalnie');

await context.setOffline(false);
await expect(page.getByRole('status')).toContainText('Zsynchronizowano');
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
