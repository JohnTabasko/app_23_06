# Testowanie kolejek i zdarzeń

> Moduł dwudziesty drugi dotyczy systemów, w których wynik nie zawsze pojawia się natychmiast i nie zawsze w jednej usłudze. Mikroserwisy, kolejki, webhooki i procesy rozproszone wymagają od testera myślenia o kontraktach, korelacji, idempotencji i spójności ostatecznej.

## Jak czytać ten moduł

Czytaj ten moduł jak przewodnik po testowaniu procesów rozłożonych w czasie. W systemie monolitycznym często wystarczy żądanie i odpowiedź. W systemie rozproszonym potrzebujesz zrozumieć, kto publikuje zdarzenie, kto je konsumuje, co dzieje się przy duplikacie, gdzie trafia błąd i jaki jest oczekiwany stan końcowy.

Trzy zasady modułu:

1. **Zdarzenie jest kontraktem.** Ma producenta, konsumentów, wersję i semantykę.
2. **Duplikaty są normalnym ryzykiem.** Idempotencja nie jest dodatkiem, lecz warunkiem bezpieczeństwa procesów.
3. **Testuj stan końcowy, nie przypadkowy moment.** Spójność ostateczna wymaga oczekiwania z limitem i diagnostyką.


## Cel lekcji

Ta lekcja koncentruje się na: **Kafka, RabbitMQ/SQS, publikacja i konsumpcja komunikatów, kolejność, duplikaty, ponowienia i dead-letter queues**. Główne ryzyko: **system publikuje zdarzenie, ale konsument przetwarza je w złej kolejności, wielokrotnie albo wcale, a test UI widzi tylko opóźniony objaw**. Po lekturze powinieneś umieć zaprojektować test procesu rozproszonego z korelacją, idempotencją i asercją stanu końcowego.

## Sytuacja przewodnia

po opłaceniu zamówienia system publikuje PaymentCaptured, a magazyn i fakturowanie muszą przetworzyć komunikat bez duplikatów

## 1. Zdarzenie jako kontrakt

Zdarzenie ma typ, wersję, klucz, payload, czas i producenta. Konsument zależy od tych elementów tak samo jak od kontraktu HTTP.

## 2. Publikacja i konsumpcja

Test powinien rozróżniać, czy sprawdza publikację komunikatu, przetworzenie przez konsumenta czy stan końcowy procesu.

## 3. Kolejność

Niektóre systemy gwarantują kolejność tylko w obrębie klucza. Test musi wiedzieć, jaki klucz porządkuje zdarzenia.

## 4. Duplikaty

W systemach kolejkowych duplikaty są normalnym ryzykiem. Konsument powinien być idempotentny. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

## 5. DLQ

Dead-letter queue jest miejscem komunikatów nieprzetworzonych. Testy powinny sprawdzać, czy błędny komunikat trafia tam z diagnostyką.

## Przykład referencyjny

```typescript
const event = await events.waitForMessage({
  topic: 'payments',
  type: 'PaymentCaptured',
  correlationId,
  timeoutMs: 15_000,
});

expect(event.payload).toEqual(expect.objectContaining({
  orderId,
  amount: 199.99,
  currency: 'PLN',
}));

await expectEventually(async () => {
  const invoice = await invoicesApi.getByOrderId(orderId);
  expect(invoice.status).toBe('ISSUED');
});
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
