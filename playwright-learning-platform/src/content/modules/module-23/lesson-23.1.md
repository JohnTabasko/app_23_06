# Logi, metryki i ślady wykonania

> Moduł dwudziesty trzeci pokazuje, jak patrzeć na system przez sygnały diagnostyczne: logi, metryki, ślady wykonania, identyfikatory korelacji i cele niezawodności. Test automatyczny mówi, że coś nie działa. Obserwowalność pomaga ustalić dlaczego.

## Jak czytać ten moduł

Czytaj ten moduł jak przewodnik skracania czasu diagnozy. W nowoczesnym systemie awaria testu może wynikać z frontendu, API, bazy, kolejki, usługi zewnętrznej, konfiguracji albo infrastruktury. Bez obserwowalności test widzi objaw, ale nie widzi drogi żądania przez system.

Trzy zasady modułu:

1. **Test musi zostawiać ślad.** Correlation ID i artefakty łączą raport testu z systemem.
2. **Metryki i logi wymagają kontekstu.** Wykres bez pytania jest tylko obrazkiem.
3. **SLO zamienia jakość w mierzalny cel.** Bez celu nie wiadomo, czy wynik jest akceptowalny.


## Cel lekcji

Ta lekcja koncentruje się na: **trzy filary obserwowalności, logi strukturalne, metryki RED/USE, ślady rozproszone i ich zastosowanie w diagnostyce testów**. Główne ryzyko: **test E2E wykrywa błąd, ale zespół nie potrafi ustalić, która usługa, zależność albo etap procesu zawiódł**. Po lekturze powinieneś umieć powiązać wynik testu z sygnałami systemu i skrócić drogę od awarii do przyczyny.

## Sytuacja przewodnia

nocna regresja płatności kończy się błędem, UI pokazuje tylko komunikat ogólny, a przyczyna może leżeć w API, kolejce, bazie albo dostawcy płatności

## 1. Obserwowalność jako zdolność zadawania pytań

Obserwowalność oznacza, że system dostarcza sygnały pozwalające zrozumieć jego stan bez wdrażania nowego kodu diagnostycznego. Dla testera jest to skrócenie drogi od objawu do przyczyny.

## 2. Logi

Logi mówią, co wydarzyło się w konkretnym miejscu systemu. Najbardziej użyteczne są logi strukturalne z correlation ID, nazwą usługi, poziomem, statusem i danymi kontekstowymi.

## 3. Metryki

Metryki pokazują wartości liczbowe w czasie: błędy, opóźnienia, throughput, saturację zasobów. Modele RED i USE pomagają dobrać sygnały dla usług i infrastruktury.

## 4. Ślady rozproszone

Trace pokazuje drogę żądania przez wiele usług. W systemie mikroserwisowym często to trace najszybciej wskazuje, która zależność spowolniła lub przerwała proces.

## 5. Obserwowalność testów

Test powinien zostawiać identyfikatory pozwalające znaleźć jego ślady w logach, metrykach i trace. Bez tego automatyzacja widzi tylko powierzchnię systemu.

## Przykład referencyjny

```typescript
import { test, expect } from '@playwright/test';

test('płatność zapisuje kontekst diagnostyczny', async ({ page }, testInfo) => {
  const correlationId = `e2e-${crypto.randomUUID()}`;
  await page.context().setExtraHTTPHeaders({ 'x-correlation-id': correlationId });
  await testInfo.attach('correlation-id.txt', {
    body: correlationId,
    contentType: 'text/plain',
  });

  await page.goto('/checkout');
  await page.getByRole('button', { name: 'Zapłać' }).click();
  await expect(page.getByRole('status')).toContainText(/opłacone|przyjęte/i);
});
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
