# Testowanie poczty elektronicznej

> Moduł szesnasty dotyczy przypadków, które pojawiają się w dojrzałych projektach: kontenery, poczta, komunikacja w czasie rzeczywistym, testy komponentowe i integracje zewnętrzne. To tematy, w których granica systemu jest równie ważna jak sam kod testu.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik kontroli środowiska i zależności. Im więcej usług, kontenerów, wiadomości i dostawców, tym ważniejsze stają się: gotowość środowiska, idempotencja, retry, diagnostyka i świadome rozróżnienie mocka od prawdziwej integracji.

Trzy zasady modułu:

1. **Środowisko musi być kontrolowane.** Test nie powinien zgadywać, czy baza, poczta albo zależność jest gotowa.
2. **Integracja musi mieć zakres.** Nie każdy test powinien używać prawdziwego dostawcy.
3. **Awaria jest scenariuszem.** Retry, fallback, idempotencja i komunikaty błędów są częścią jakości.


## Cel lekcji

Ta lekcja koncentruje się na: **MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej**. Główne ryzyko: **test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy**. Po lekturze powinieneś umieć dobrać strategię testu do granicy systemu i zapewnić diagnostykę awarii zależności.

## Sytuacja przewodnia

użytkownik rejestruje konto, odbiera link aktywacyjny w Mailpit, klika go i kończy konfigurację profilu

## 1. Poczta jako integracja asynchroniczna

E-mail nie pojawia się natychmiast i często jest dostarczany przez zewnętrzną usługę. Test musi czekać na wiadomość, a nie na stały czas.

## 2. MailHog i Mailpit

Lokalne serwery poczty przechwytują wiadomości bez wysyłania ich na zewnątrz. Dają API do odczytu treści i linków.

## 3. Linki aktywacyjne

Link aktywacyjny powinien być wydobyty z wiadomości i użyty w przeglądarce. Test sprawdza wtedy cały proces, nie tylko wysłanie maila.

## 4. Reset hasła

Reset hasła wymaga testów pozytywnych i negatywnych: wygasły token, ponowne użycie tokena, zbyt słabe hasło, brak konta.

## 5. Szablony HTML

Szablon e-maila można testować pod kątem obecności treści, linków, podstawowej semantyki i braku wycieku danych.

## Przykład referencyjny

```typescript
const messages = await request.get('http://localhost:8025/api/v1/messages');
await expect(messages).toBeOK();
const body = await messages.json();
const activation = body.messages.find((m: any) => m.Subject.includes('Aktywacja konta'));
expect(activation).toBeTruthy();

const html = activation.HTML as string;
const activationUrl = html.match(/https?:\/\/[^"']+\/activate\/[^"']+/)?.[0];
expect(activationUrl).toBeTruthy();
await page.goto(activationUrl!);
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

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 2: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 9: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 10: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 17: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 18: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 25: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 26: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 33: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 34: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 41: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 42: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 49: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 50: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 57: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 58: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 65: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 66: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 73: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 74: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 81: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 82: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 89: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 90: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 97: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 98: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 105: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 106: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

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

Weź scenariusz związany z tematem „Testowanie poczty elektronicznej”. Dopisz wariant awarii zależności, wariant ponowienia i sprawdzenie, że operacja nie tworzy duplikatu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 113: Granica systemu

Dla tematu „Testowanie poczty elektronicznej” najpierw określ granicę systemu. Obszar lekcji to MailHog, Mailpit, testowanie SMTP, linki aktywacyjne, reset hasła, szablony HTML i REST API skrzynki testowej. Musisz wiedzieć, które elementy kontrolujesz, a które są zależnością.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 114: Ryzyko zależności

Ryzyko tej lekcji brzmi: test zależy od prawdziwej skrzynki pocztowej albo zewnętrznego dostawcy, przez co jest wolny, zawodny i trudny do diagnozy. Integracje specjalistyczne często zawodzą przez czas, sieć, limity, gotowość usługi albo dane, a nie przez samą logikę testu.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.

## Warsztat 115: Gotowość środowiska

Healthcheck, polling API, log startu albo próba połączenia powinny potwierdzić gotowość. `sleep 30` nie jest strategią gotowości środowiska.

Integracje specjalistyczne wymagają więcej dyscypliny niż prosty test UI. Sukces zależy od kontroli środowiska, danych, kosztu, idempotencji i jakości diagnostyki.
