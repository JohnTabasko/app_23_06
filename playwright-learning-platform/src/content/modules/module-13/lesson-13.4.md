# Testy na rzeczywistych urządzeniach i testy mobilne

> Moduł trzynasty rozróżnia dwie rzeczy, które często są mylone: wydajność wykonywania testów oraz wydajność aplikacji. Szybki test nie oznacza szybkiej aplikacji, a wolny test nie zawsze oznacza problem produktu.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik pomiaru i kompromisów. Wydajność wymaga metryk, baseline, progów i interpretacji. Każda optymalizacja ma koszt: może zmniejszyć realizm, utrudnić diagnostykę albo zwiększyć złożoność projektu.

Trzy zasady modułu:

1. **Najpierw mierz, potem optymalizuj.** Bez pomiaru optymalizacja jest zgadywaniem.
2. **Oddziel wydajność testów od wydajności aplikacji.** To różne problemy i różne metryki.
3. **Budżet wydajnościowy musi być jawny.** „Szybko” nie jest wymaganiem, dopóki nie ma liczby i kontekstu.


## Cel lekcji

Ta lekcja koncentruje się na: **BrowserStack, Sauce Labs, testy na prawdziwych urządzeniach, emulacja urządzeń, viewport, throttling, locale, timezone i geolokalizacja**. Główne ryzyko: **testy przechodzą w desktopowym Chromium, ale użytkownicy mobilni doświadczają problemów z wydajnością, layoutem, siecią lub klawiaturą ekranową**. Po lekturze powinieneś umieć mierzyć właściwy problem, interpretować wynik i zaproponować optymalizację z uwzględnieniem kompromisów.

## Sytuacja przewodnia

proces zakupu działa na desktopie, ale na telefonie przycisk płatności jest poza widokiem po otwarciu klawiatury

## 1. Emulacja a urządzenie

Emulacja viewportu i user agenta jest szybka i tania, ale nie oddaje w pełni wydajności, pamięci, klawiatury ekranowej i zachowania systemu.

## 2. Prawdziwe urządzenia

Prawdziwe urządzenia są droższe i wolniejsze, ale potrzebne dla krytycznych ścieżek mobilnych oraz problemów zależnych od sprzętu.

## 3. Chmura urządzeń

BrowserStack i Sauce Labs pozwalają testować wiele konfiguracji, ale dodają koszt, zależność zewnętrzną i potencjalną niestabilność sieci.

## 4. Throttling i warunki sieciowe

Mobilny użytkownik często ma gorszą sieć. Testy mobilne powinny uwzględniać opóźnienia, offline i powrót połączenia.

## 5. Lokalizacja i strefa czasu

Locale, timezone i geolokalizacja wpływają na daty, waluty, formaty i dostępność funkcji lokalnych. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

## Przykład referencyjny

```typescript
import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['Pixel 7'],
  locale: 'pl-PL',
  timezoneId: 'Europe/Warsaw',
});

test('mobilny checkout pokazuje przycisk płatności', async ({ page }) => {
  await page.goto('/checkout');
  await page.getByLabel('Kod pocztowy').fill('00-001');
  await expect(page.getByRole('button', { name: 'Zapłać' })).toBeVisible();
});
```

Przykład pokazuje, że wydajność wymaga kontekstu. Sama liczba nie wystarcza; trzeba wiedzieć, co mierzymy, w jakich warunkach i jaki próg jest akceptowalny.

## Lista kontrolna

- Czy mierzysz wydajność testu, czy aplikacji?
- Czy masz baseline?
- Czy próg jest jawny i uzasadniony?
- Czy pomiar jest powtarzalny?
- Czy wynik obejmuje p95/p99, a nie tylko średnią?
- Czy optymalizacja nie usuwa wartości diagnostycznej testu?

## Głębsza analiza tematu: Geolokalizacja

Testowanie funkcji zależnych od lokalizacji (np. wyszukiwarka najbliższych sklepów) wymaga emulacji współrzędnych GPS. W Playwright robimy to na poziomie kontekstu:
```typescript
const context = await browser.newContext({
  permissions: ['geolocation'],
  geolocation: { latitude: 52.2297, longitude: 21.0122 }, // Warszawa
});
```
Możesz także emulować strefę czasową (`timezoneId`) oraz język (`locale`), aby sprawdzić jak aplikacja zachowuje się dla użytkownika z innej części świata.
