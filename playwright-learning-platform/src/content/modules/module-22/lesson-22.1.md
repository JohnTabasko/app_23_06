# Architektura mikroserwisowa dla testerów

> Moduł dwudziesty drugi dotyczy systemów, w których wynik nie zawsze pojawia się natychmiast i nie zawsze w jednej usłudze. Mikroserwisy, kolejki, webhooki i procesy rozproszone wymagają od testera myślenia o kontraktach, korelacji, idempotencji i spójności ostatecznej.

## Jak czytać ten moduł

Czytaj ten moduł jak przewodnik po testowaniu procesów rozłożonych w czasie. W systemie monolitycznym często wystarczy żądanie i odpowiedź. W systemie rozproszonym potrzebujesz zrozumieć, kto publikuje zdarzenie, kto je konsumuje, co dzieje się przy duplikacie, gdzie trafia błąd i jaki jest oczekiwany stan końcowy.

Trzy zasady modułu:

1. **Zdarzenie jest kontraktem.** Ma producenta, konsumentów, wersję i semantykę.
2. **Duplikaty są normalnym ryzykiem.** Idempotencja nie jest dodatkiem, lecz warunkiem bezpieczeństwa procesów.
3. **Testuj stan końcowy, nie przypadkowy moment.** Spójność ostateczna wymaga oczekiwania z limitem i diagnostyką.


## Cel lekcji

Ta lekcja koncentruje się na: **granice usług, zależności, kontrakty, dublerzy testowi, środowiska integracyjne i strategia testów w systemie rozproszonym**. Główne ryzyko: **zespół testuje pojedyncze usługi w izolacji, ale nie rozumie przepływu biznesowego przez wiele usług i nie wykrywa awarii integracji**. Po lekturze powinieneś umieć zaprojektować test procesu rozproszonego z korelacją, idempotencją i asercją stanu końcowego.

## Sytuacja przewodnia

proces zamówienia przechodzi przez usługę koszyka, płatności, magazynu, faktur i powiadomień, a każda usługa ma własną bazę danych

## 1. Mikroserwisy jako system zależności

Mikroserwis nie jest tylko małą aplikacją. Jest elementem sieci zależności: API, zdarzeń, baz danych, kolejek i kontraktów.

## 2. Granice usług

Granica usługi powinna odpowiadać odpowiedzialności domenowej. Dla testera granica mówi, gdzie sprawdzać kontrakt i gdzie szukać przyczyny awarii.

## 3. Testy w systemie rozproszonym

Nie wystarczy testować każdej usługi osobno. Trzeba mieć kontrakty, testy integracyjne i kilka krytycznych E2E obejmujących przepływ biznesowy.

## 4. Dublerzy i wirtualizacja usług

Service virtualization oraz dublerzy pomagają stabilizować testy, ale mogą ukryć problemy prawdziwej integracji.

## 5. Środowiska integracyjne

Środowisko integracyjne musi kontrolować wersje usług, dane i zależności. Inaczej awaria testu będzie trudna do przypisania.

## Przykład referencyjny

```markdown
# Mapa zależności procesu zamówienia

- checkout-api publikuje OrderCreated
- payment-service konsumuje OrderCreated i publikuje PaymentCaptured
- inventory-service rezerwuje produkty i publikuje InventoryReserved
- invoice-service wystawia fakturę po PaymentCaptured
- notification-service wysyła e-mail po OrderCompleted

Ryzyko krytyczne: zamówienie opłacone, ale bez rezerwacji magazynowej.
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
