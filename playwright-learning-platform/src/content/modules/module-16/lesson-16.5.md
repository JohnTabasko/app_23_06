# Testowanie integracji zewnętrznych

> Moduł szesnasty dotyczy przypadków, które pojawiają się w dojrzałych projektach: kontenery, poczta, komunikacja w czasie rzeczywistym, testy komponentowe i integracje zewnętrzne. To tematy, w których granica systemu jest równie ważna jak sam kod testu.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik kontroli środowiska i zależności. Im więcej usług, kontenerów, wiadomości i dostawców, tym ważniejsze stają się: gotowość środowiska, idempotencja, retry, diagnostyka i świadome rozróżnienie mocka od prawdziwej integracji.

Trzy zasady modułu:

1. **Środowisko musi być kontrolowane.** Test nie powinien zgadywać, czy baza, poczta albo zależność jest gotowa.
2. **Integracja musi mieć zakres.** Nie każdy test powinien używać prawdziwego dostawcy.
3. **Awaria jest scenariuszem.** Retry, fallback, idempotencja i komunikaty błędów są częścią jakości.


## Cel lekcji

Ta lekcja koncentruje się na: **webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing**. Główne ryzyko: **testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji**. Po lekturze powinieneś umieć dobrać strategię testu do granicy systemu i zapewnić diagnostykę awarii zależności.

## Sytuacja przewodnia

aplikacja przyjmuje płatność, wysyła SMS, zapisuje webhook i pokazuje użytkownikowi zapasowy komunikat przy awarii dostawcy

## 1. Granica integracji

Najpierw określ, czy testujesz swoją aplikację, kontrakt z dostawcą, czy prawdziwą usługę. Każda odpowiedź prowadzi do innej strategii.

## 2. Webhooki

Webhook powinien mieć weryfikację podpisu, idempotencję i obsługę ponowień. Testuj duplikat oraz niepoprawną sygnaturę.

## 3. Płatności i SMS

Integracje płatności i SMS są kosztowne i często limitowane. Używaj sandboxów, mocków i ograniczonych testów end-to-end.

## 4. Circuit Breaker

Aplikacja powinna mieć zachowanie zapasowe, gdy dostawca jest niedostępny. Testuj komunikat, retry i brak podwójnego skutku.

## 5. Chaos testing

Chaos w testach integracji musi być kontrolowany. Symuluj awarię świadomie i tylko w środowisku, które jest na to przygotowane.

## Przykład referencyjny

```typescript
await page.route('**/api/payment-provider/**', async route => {
  await route.fulfill({
    status: 503,
    contentType: 'application/json',
    body: JSON.stringify({ message: 'provider unavailable' }),
  });
});

await page.goto('/checkout');
await page.getByRole('button', { name: 'Zapłać' }).click();
await expect(page.getByRole('alert')).toContainText('Płatność chwilowo niedostępna');
```

Przykład pokazuje, że specjalistyczne integracje wymagają jawnej kontroli środowiska i asercji skutku. Samo wywołanie usługi nie wystarcza.

## Lista kontrolna

- Czy środowisko ma healthcheck albo inny dowód gotowości?
- Czy test wie, czy używa mocka, sandboxa czy prawdziwej usługi?
- Czy scenariusz awarii jest testowany?
- Czy operacja jest idempotentna lub zabezpieczona przed duplikatem?
- Czy artefakty pozwolą zdiagnozować problem zależności?
- Czy test nie generuje kosztów lub efektów ubocznych poza środowiskiem testowym?

## Warsztat 1: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 2: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 3: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 4: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 5: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 6: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 7: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 8: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 9: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 10: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 11: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 12: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 13: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 14: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 15: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 16: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 17: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 18: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 19: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 20: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 21: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 22: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 23: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 24: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 25: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 26: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 27: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 28: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 29: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 30: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 31: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 32: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 33: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 34: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 35: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 36: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 37: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 38: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 39: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 40: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 41: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 42: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 43: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 44: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 45: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 46: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 47: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 48: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 49: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 50: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 51: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 52: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 53: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 54: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 55: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 56: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 57: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 58: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 59: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 60: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 61: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 62: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 63: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 64: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 65: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 66: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 67: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 68: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 69: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 70: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 71: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 72: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 73: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 74: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 75: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 76: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 77: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 78: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 79: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 80: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 81: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 82: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 83: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 84: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 85: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 86: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 87: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 88: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 89: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 90: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 91: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 92: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 93: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 94: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 95: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 96: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 97: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 98: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 99: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 100: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 101: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 102: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 103: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 104: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 105: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 106: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 107: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 108: Idempotencja

Webhook, płatność, SMS albo komunikat real-time mogą zostać dostarczone więcej niż raz. Test powinien sprawdzać, czy system nie tworzy podwójnego skutku.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 109: Retry

Retry jest naturalny przy integracjach, ale musi mieć limit, backoff i diagnostykę. Bez tego ukrywa awarie i wydłuża pipeline.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 110: Mock, sandbox, produkcja

Mock jest szybki i kontrolowany. Sandbox jest bardziej realistyczny. Produkcja wymaga szczególnej zgody i ograniczonego zakresu. Nie mieszaj tych poziomów bez decyzji.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 111: Review

Podczas review pytaj: jaki jest koszt testu, jaka zależność jest używana, jak test sprząta dane, co się stanie przy awarii i gdzie są artefakty diagnostyczne.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 112: Ćwiczenie

Weź scenariusz związany z tematem „Testowanie integracji zewnętrznych”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 113: Granica systemu

Dla tematu „Testowanie integracji zewnętrznych” najpierw określ granicę systemu. Obszar lekcji to webhooki, upload plików, integracje płatności, mapy, SMS, Circuit Breaker, zapasowy interfejs użytkownika i chaos testing. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 114: Ryzyko zależności

Ryzyko tej lekcji brzmi: testy zależą od prawdziwych usług zewnętrznych w każdym przebiegu albo całkowicie je mockują i nie wykrywają problemów integracji. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.
