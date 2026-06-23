# Spójność ostateczna i procesy biznesowe

> Moduł dwudziesty drugi dotyczy systemów, w których wynik nie zawsze pojawia się natychmiast i nie zawsze w jednej usłudze. Mikroserwisy, kolejki, webhooki i procesy rozproszone wymagają od testera myślenia o kontraktach, korelacji, idempotencji i spójności ostatecznej.

## Jak czytać ten moduł

Czytaj ten moduł jak przewodnik po testowaniu procesów rozłożonych w czasie. W systemie monolitycznym często wystarczy żądanie i odpowiedź. W systemie rozproszonym potrzebujesz zrozumieć, kto publikuje zdarzenie, kto je konsumuje, co dzieje się przy duplikacie, gdzie trafia błąd i jaki jest oczekiwany stan końcowy.

Trzy zasady modułu:

1. **Zdarzenie jest kontraktem.** Ma producenta, konsumentów, wersję i semantykę.
2. **Duplikaty są normalnym ryzykiem.** Idempotencja nie jest dodatkiem, lecz warunkiem bezpieczeństwa procesów.
3. **Testuj stan końcowy, nie przypadkowy moment.** Spójność ostateczna wymaga oczekiwania z limitem i diagnostyką.


## Cel lekcji

Ta lekcja koncentruje się na: **sagi, polling, correlation ID, rozproszone workflow, asercje na stan końcowy i testowanie procesów rozłożonych w czasie**. Główne ryzyko: **test oczekuje natychmiastowej spójności w systemie, który działa asynchronicznie, albo akceptuje stan pośredni jako sukces**. Po lekturze powinieneś umieć zaprojektować test procesu rozproszonego z korelacją, idempotencją i asercją stanu końcowego.

## Sytuacja przewodnia

po opłaceniu zamówienia faktura i e-mail mogą pojawić się po kilkunastu sekundach, ale proces końcowy musi być spójny

## 1. Spójność ostateczna

W systemie asynchronicznym poprawny stan może pojawić się po czasie. Test musi czekać na stan końcowy, a nie zakładać natychmiastową spójność.

## 2. Saga

Saga koordynuje proces przez wiele usług. Może mieć kroki kompensacyjne, gdy jedna część procesu zawiedzie.

## 3. Polling

Polling jest akceptowalny, jeśli ma limit, interwał i dobrą diagnostykę stanów pośrednich. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

## 4. Correlation ID

Correlation ID łączy żądania, zdarzenia, logi i wiadomości. Bez niego diagnoza procesu rozproszonego jest bardzo trudna.

## 5. Asercja stanu końcowego

Test procesu biznesowego powinien sprawdzać komplet: status zamówienia, płatność, fakturę, powiadomienie i brak duplikatów, jeśli są częścią ryzyka.

## Przykład referencyjny

```typescript
await expectEventually(async () => {
  const order = await ordersApi.get(orderId);
  const invoice = await invoicesApi.findByOrder(orderId);
  const email = await mailpit.findMessage({ correlationId });

  expect(order.status).toBe('COMPLETED');
  expect(invoice.status).toBe('ISSUED');
  expect(email.subject).toContain('Potwierdzenie zamówienia');
}, { timeoutMs: 30_000, intervalMs: 1_000 });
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
