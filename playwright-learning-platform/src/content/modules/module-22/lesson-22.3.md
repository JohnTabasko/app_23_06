# Webhooki, ponowienia i idempotencja

> Moduł dwudziesty drugi dotyczy systemów, w których wynik nie zawsze pojawia się natychmiast i nie zawsze w jednej usłudze. Mikroserwisy, kolejki, webhooki i procesy rozproszone wymagają od testera myślenia o kontraktach, korelacji, idempotencji i spójności ostatecznej.

## Jak czytać ten moduł

Czytaj ten moduł jak przewodnik po testowaniu procesów rozłożonych w czasie. W systemie monolitycznym często wystarczy żądanie i odpowiedź. W systemie rozproszonym potrzebujesz zrozumieć, kto publikuje zdarzenie, kto je konsumuje, co dzieje się przy duplikacie, gdzie trafia błąd i jaki jest oczekiwany stan końcowy.

Trzy zasady modułu:

1. **Zdarzenie jest kontraktem.** Ma producenta, konsumentów, wersję i semantykę.
2. **Duplikaty są normalnym ryzykiem.** Idempotencja nie jest dodatkiem, lecz warunkiem bezpieczeństwa procesów.
3. **Testuj stan końcowy, nie przypadkowy moment.** Spójność ostateczna wymaga oczekiwania z limitem i diagnostyką.


## Cel lekcji

Ta lekcja koncentruje się na: **callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych**. Główne ryzyko: **zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie**. Po lekturze powinieneś umieć zaprojektować test procesu rozproszonego z korelacją, idempotencją i asercją stanu końcowego.

## Sytuacja przewodnia

bramka płatności wysyła webhook payment.succeeded, a aplikacja musi oznaczyć zamówienie jako opłacone dokładnie raz

## 1. Webhook jako wejście zewnętrzne

Webhook jest żądaniem od systemu zewnętrznego. Musi być traktowany jak nieufne wejście: podpis, walidacja, idempotencja i logowanie.

## 2. Podpisy

Podpis webhooka potwierdza, że komunikat pochodzi od zaufanego dostawcy i nie został zmieniony. Testuj także niepoprawny podpis.

## 3. Ponowienia

Dostawcy ponawiają webhooki przy timeoutach i błędach. System musi obsługiwać duplikaty bez podwójnego skutku.

## 4. Idempotency key

Idempotency key pozwala rozpoznać tę samą operację. Test powinien wysłać duplikat i sprawdzić, że stan końcowy jest pojedynczy.

## 5. Timeouty

Jeżeli webhook trwa zbyt długo, dostawca może ponowić. Aplikacja powinna szybko przyjmować zdarzenie i przetwarzać je asynchronicznie, jeśli proces jest ciężki.

## Przykład referencyjny

```typescript
const payload = { eventId: 'evt-1001', orderId, status: 'payment.succeeded' };
const signature = signWebhook(payload, process.env.WEBHOOK_SECRET!);

for (let i = 0; i < 2; i++) {
  const response = await request.post('/webhooks/payments', {
    headers: { 'x-signature': signature, 'idempotency-key': payload.eventId },
    data: payload,
  });
  expect([200, 202]).toContain(response.status());
}

const order = await ordersApi.get(orderId);
expect(order.paymentEvents).toHaveLength(1);
expect(order.status).toBe('PAID');
```

Przykład pokazuje, że w systemie rozproszonym test musi zebrać dowody z wielu miejsc. Jedna odpowiedź HTTP rzadko wystarcza do potwierdzenia procesu biznesowego.

## Lista kontrolna

- Czy znasz producenta i konsumentów zdarzenia?
- Czy payload i wersja zdarzenia są częścią kontraktu?
- Czy test sprawdza duplikaty lub idempotencję?
- Czy używasz correlation ID?
- Czy oczekujesz na stan końcowy z limitem czasu?
- Czy błędny komunikat trafia do DLQ lub ma inną diagnostykę?

## Warsztat 1: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 2: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 3: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 4: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 5: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 6: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 7: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 8: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 9: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 10: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 11: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 12: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 13: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 14: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 15: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 16: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 17: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 18: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 19: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 20: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 21: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 22: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 23: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 24: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 25: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 26: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 27: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 28: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 29: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 30: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 31: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 32: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 33: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 34: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 35: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 36: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 37: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 38: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 39: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 40: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 41: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 42: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 43: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 44: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 45: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 46: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 47: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 48: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 49: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 50: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 51: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 52: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 53: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 54: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 55: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 56: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 57: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 58: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 59: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 60: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 61: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 62: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 63: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 64: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 65: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 66: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 67: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 68: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 69: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 70: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 71: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 72: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 73: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 74: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 75: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 76: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 77: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 78: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 79: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 80: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 81: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 82: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 83: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 84: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 85: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 86: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 87: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 88: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 89: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 90: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 91: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 92: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 93: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 94: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 95: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 96: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 97: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 98: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 99: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 100: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 101: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 102: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 103: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 104: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 105: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 106: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 107: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 108: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 109: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 110: DLQ i błędy

Testuj nie tylko sukces. Błędny payload, brak wymaganego pola, niepoprawna wersja i błąd konsumenta powinny mieć ścieżkę diagnostyczną.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 111: Review

Podczas review pytaj: czy test sprawdza publikację, konsumpcję, stan końcowy czy wszystko naraz? Czy ma correlation id? Czy duplikat jest bezpieczny?

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 112: Ćwiczenie

Weź proces związany z tematem „Webhooki, ponowienia i idempotencja”. Narysuj sekwencję zdarzeń, dopisz correlation ID, wariant duplikatu i asercję stanu końcowego.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 113: Mapa przepływu

Dla tematu „Webhooki, ponowienia i idempotencja” zacznij od mapy przepływu. Obszar lekcji to callbacki HTTP, podpisy, ponowienia, timeouty, idempotency keys i odporność integracji zewnętrznych. Wypisz producenta, konsumentów, komunikaty, bazy, retry i stan końcowy.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 114: Ryzyko rozproszenia

Ryzyko tej lekcji brzmi: zewnętrzny dostawca wysyła ten sam webhook kilka razy, a system wykonuje skutek biznesowy wielokrotnie. W systemie rozproszonym błąd może ukryć się między usługami: komunikat wysłany, ale nieprzetworzony; przetworzony, ale zduplikowany; zapisany, ale bez powiadomienia.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 115: Korelacja

Correlation ID powinien przechodzić przez żądania, zdarzenia, logi i odpowiedzi. Test bez korelacji często nie potrafi znaleźć własnych śladów w systemie.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 116: Idempotencja

Wyślij ten sam komunikat dwa razy i sprawdź, czy skutek jest pojedynczy. To jedno z najważniejszych ćwiczeń dla webhooków, kolejek i płatności.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.

## Warsztat 117: Polling i timeout

Oczekiwanie na stan końcowy powinno mieć limit, interwał i opis ostatniego zaobserwowanego stanu. Timeout bez stanu pośredniego jest słabą diagnozą.

Testowanie systemów asynchronicznych wymaga cierpliwości i precyzji. Nie testujesz jednej odpowiedzi, lecz drogę procesu przez wiele usług i stanów pośrednich.
