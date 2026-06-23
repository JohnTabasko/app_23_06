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


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
