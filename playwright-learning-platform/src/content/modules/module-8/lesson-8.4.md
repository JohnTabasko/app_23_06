# Wydajność i testy obciążeniowe API

> Moduł ósmy pokazuje, jak testować system szybciej i precyzyjniej przez warstwę API. Testy API są doskonałe do kontraktów, reguł biznesowych, autoryzacji, przygotowania danych i diagnostyki. Nie zastępują testów UI, ale pozwalają nie przeciążać przeglądarki problemami, które lepiej sprawdzić niżej.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik kontraktu między systemami. Endpoint nie jest tylko adresem URL. Jest obietnicą: jakie dane przyjmuje, jakie zwraca, jakie błędy są możliwe, kto ma prawo go użyć i jak zachowuje się pod obciążeniem.

Trzy zasady modułu:

1. **Status HTTP nie wystarcza.** Sprawdzaj ciało odpowiedzi, nagłówki, semantykę danych i scenariusze błędów.
2. **API jest świetne do setupu danych.** Przygotowanie przez API jest zwykle szybsze i stabilniejsze niż przez UI.
3. **Kontrakt musi chronić konsumentów.** Test ma wykryć zmianę, która zepsuje klienta, zanim trafi na środowisko użytkownika.


## Cel lekcji

Ta lekcja koncentruje się na: **k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API**. Główne ryzyko: **zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku**. Po lekturze powinieneś umieć zaprojektować test API, który sprawdza kontrakt, dane, uprawnienia i diagnostykę, a nie tylko status techniczny.

## Sytuacja przewodnia

endpoint wyszukiwania produktów musi obsłużyć kampanię marketingową i utrzymać p95 poniżej 500 ms

## 1. Test wydajnościowy jako eksperyment

Test obciążeniowy wymaga hipotezy, modelu ruchu, środowiska, metryk i progów. Bez tych elementów jest tylko generowaniem ruchu.

## 2. Rodzaje obciążenia

Load test sprawdza oczekiwany ruch, stress test szuka granicy, spike test bada nagły skok, a soak test długotrwałą stabilność.

## 3. Percentyle

Średnia ukrywa problemy użytkowników na końcu rozkładu. P95 i P99 często mówią więcej o doświadczeniu niż average.

## 4. Thresholds

Progi jakości zamieniają oczekiwania w automatyczny wynik. Test powinien jasno mówić, kiedy wydajność jest nieakceptowalna.

## 5. Korelacja z monitoringiem

Bez metryk bazy, CPU, pamięci i usług zewnętrznych trudno znaleźć wąskie gardło. k6 powinien iść w parze z obserwowalnością.

## Przykład referencyjny

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<500'],
  },
  stages: [
    { duration: '2m', target: 50 },
    { duration: '5m', target: 50 },
    { duration: '2m', target: 0 },
  ],
};

export default function () {
  const res = http.get(`${__ENV.BASE_URL}/api/products?q=book`);
  check(res, { 'status 200': r => r.status === 200 });
  sleep(1);
}
```

Przykład pokazuje styl testowania API: jawne żądanie, asercja statusu, sprawdzenie kontraktu i odniesienie do semantyki danych.

## Lista kontrolna

- Czy test sprawdza więcej niż status HTTP?
- Czy scenariusz ma wariant negatywny?
- Czy autoryzacja jest sprawdzona dla właściwych ról?
- Czy kontrakt odpowiedzi jest jawny?
- Czy dane tworzone przez test są sprzątane?
- Czy awaria zostawia request id, ciało odpowiedzi lub inne dane diagnostyczne?

## Warsztat 1: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 2: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 3: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 4: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 5: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 6: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 7: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 8: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 9: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 10: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 11: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 12: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 13: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 14: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 15: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 16: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 17: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 18: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 19: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 20: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 21: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 22: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 23: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 24: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 25: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 26: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 27: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 28: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 29: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 30: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 31: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 32: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 33: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 34: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 35: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 36: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 37: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 38: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 39: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 40: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 41: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 42: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 43: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 44: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 45: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 46: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 47: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 48: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 49: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 50: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 51: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 52: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 53: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 54: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 55: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 56: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 57: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 58: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 59: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 60: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 61: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 62: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 63: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 64: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 65: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 66: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 67: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 68: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 69: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 70: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 71: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 72: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 73: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 74: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 75: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 76: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 77: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 78: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 79: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 80: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 81: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 82: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 83: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 84: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 85: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 86: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 87: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 88: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 89: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 90: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 91: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 92: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 93: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 94: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 95: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 96: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 97: Kontrakt

Dla tematu „Wydajność i testy obciążeniowe API” najważniejsze jest opisanie kontraktu. Obszar lekcji to k6, testy load, stress, spike i soak, wirtualni użytkownicy, percentyle, progi jakości i podstawy analizy wydajności API. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 98: Ryzyko

Ryzyko tej lekcji brzmi: zespół mierzy średni czas odpowiedzi bez modelu ruchu, progów i metryk, przez co wynik nie mówi nic o realnym ryzyku. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 99: Dane

Test API zwykle sam tworzy dane. Dzięki temu może być niezależny i szybki. Dane powinny mieć identyfikator przebiegu, być możliwe do usunięcia i nie zależeć od ręcznie przygotowanego środowiska.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 100: Autoryzacja

API bez testów uprawnień daje fałszywe poczucie bezpieczeństwa. Dla ważnych operacji sprawdź użytkownika poprawnego, użytkownika bez tokena, użytkownika z niewłaściwą rolą i próbę dostępu do cudzego zasobu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 101: Scenariusze negatywne

Błędne dane, brak zasobu, konflikt, limit zapytań i niepoprawny format są częścią kontraktu. Testy negatywne powinny sprawdzać status i strukturę błędu, a nie tylko to, że coś się nie udało.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 102: Diagnostyka

Po awarii testu API potrzebujesz metody, URL, statusu, nagłówków, ciała odpowiedzi, correlation id i danych wejściowych. Bez tego diagnoza przenosi się do ręcznego odtwarzania.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 103: Organizacja

W większym pakiecie testów API powtarzanie adresów i nagłówków w każdym pliku prowadzi do chaosu. Klienci API, fikstury i klasy zasobów pomagają utrzymać spójność.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 104: Ćwiczenie

Weź test API dotyczący „Wydajność i testy obciążeniowe API”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.
