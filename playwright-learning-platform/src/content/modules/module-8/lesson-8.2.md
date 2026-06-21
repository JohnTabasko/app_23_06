# Testowanie GraphQL

> Moduł ósmy pokazuje, jak testować system szybciej i precyzyjniej przez warstwę API. Testy API są doskonałe do kontraktów, reguł biznesowych, autoryzacji, przygotowania danych i diagnostyki. Nie zastępują testów UI, ale pozwalają nie przeciążać przeglądarki problemami, które lepiej sprawdzić niżej.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik kontraktu między systemami. Endpoint nie jest tylko adresem URL. Jest obietnicą: jakie dane przyjmuje, jakie zwraca, jakie błędy są możliwe, kto ma prawo go użyć i jak zachowuje się pod obciążeniem.

Trzy zasady modułu:

1. **Status HTTP nie wystarcza.** Sprawdzaj ciało odpowiedzi, nagłówki, semantykę danych i scenariusze błędów.
2. **API jest świetne do setupu danych.** Przygotowanie przez API jest zwykle szybsze i stabilniejsze niż przez UI.
3. **Kontrakt musi chronić konsumentów.** Test ma wykryć zmianę, która zepsuje klienta, zanim trafi na środowisko użytkownika.


## Cel lekcji

Ta lekcja koncentruje się na: **zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL**. Główne ryzyko: **test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe**. Po lekturze powinieneś umieć zaprojektować test API, który sprawdza kontrakt, dane, uprawnienia i diagnostykę, a nie tylko status techniczny.

## Sytuacja przewodnia

aplikacja pobiera profil użytkownika i listę zamówień jednym zapytaniem GraphQL, a brak uprawnień zwraca błąd w polu errors

## 1. GraphQL nie jest REST

GraphQL zwykle zwraca status HTTP 200 także wtedy, gdy część zapytania zakończyła się błędem. Dlatego zawsze sprawdzaj `errors` i `data`.

## 2. Zapytania i zmienne

Zapytanie opisuje kształt danych, a zmienne pozwalają parametryzować scenariusz. Test powinien sprawdzać jedno i drugie.

## 3. Mutacje

Mutacja powinna być sprawdzana przez odpowiedź i przez późniejszy odczyt stanu. Sama odpowiedź mutacji może nie wystarczyć.

## 4. Fragmenty

Fragmenty pomagają współdzielić kształt danych, ale mogą ukrywać kontrakt. Test powinien być świadomy, jakie pola są wymagane przez klienta.

## 5. Paginacja i błędy częściowe

Connection, edges, nodes i pageInfo wymagają osobnych asercji. Błędy częściowe powinny być testowane jawnie.

## Przykład referencyjny

```typescript
const query = `
  query UserOrders($userId: ID!) {
    user(id: $userId) { id email }
    orders(userId: $userId) { id status total }
  }
`;

const response = await request.post('/graphql', {
  data: { query, variables: { userId: 'user-1' } },
});
await expect(response).toBeOK();
const body = await response.json();
expect(body.errors).toBeUndefined();
expect(body.data.user).toEqual(expect.objectContaining({ id: 'user-1' }));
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

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 2: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 9: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 10: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 17: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 18: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 25: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 26: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 33: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 34: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 41: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 42: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 49: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 50: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 57: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 58: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 65: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 66: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 73: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 74: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 81: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 82: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 89: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 90: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 97: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 98: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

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

Weź test API dotyczący „Testowanie GraphQL”. Dodaj scenariusz negatywny, sprawdzenie nagłówka, asercję kontraktu i cleanup. Następnie celowo zepsuj typ jednego pola i sprawdź, czy test wykryje problem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 105: Kontrakt

Dla tematu „Testowanie GraphQL” najważniejsze jest opisanie kontraktu. Obszar lekcji to zapytania, mutacje, zmienne, fragmenty, błędy częściowe, paginacja, introspekcja i kontrakt schematu GraphQL. Test powinien mówić, jakie pola, typy, statusy i błędy są częścią umowy między dostawcą a konsumentem.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.

## Warsztat 106: Ryzyko

Ryzyko tej lekcji brzmi: test traktuje odpowiedź HTTP 200 jako sukces, mimo że GraphQL zwrócił errors albo dane częściowe. Jeżeli test tego nie wykrywa, może być szybki, ale nie daje ochrony. Test API powinien być precyzyjny, bo działa blisko logiki systemu.

Dobre testy API są szybkie, ale nie powierzchowne. Ich siła polega na precyzji: wiedzą, który kontrakt chronią i jak odróżnić błąd produktu od błędu danych albo środowiska.
