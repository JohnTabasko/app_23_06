# Testy integracyjne backendu

> Moduł dziewiętnasty pokazuje, jak testować niższe poziomy aplikacji, aby nie przepychać każdego ryzyka przez wolne testy end-to-end. Testy jednostkowe, komponentowe i integracyjne skracają feedback oraz pomagają precyzyjniej wskazać przyczynę awarii.

## Jak czytać ten moduł

Czytaj ten moduł jako uzupełnienie Playwright E2E. Pytanie nie brzmi „czy pisać E2E albo unit”, lecz „który poziom testu da najlepszą informację przy najniższym koszcie”. Dobrze zaprojektowana automatyzacja łączy poziomy.

Trzy zasady modułu:

1. **Testuj możliwie nisko, ale wystarczająco realistycznie.** Reguły domenowe nie muszą iść przez UI.
2. **Mocki zmniejszają koszt i realizm.** Używaj ich świadomie.
3. **Komponent i integracja mają własną wartość.** Nie są tylko etapem pośrednim między unit i E2E.


## Cel lekcji

Ta lekcja koncentruje się na: **testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych**. Główne ryzyko: **testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją**. Po lekturze powinieneś umieć dobrać poziom testu do ryzyka i zaprojektować test niższego poziomu, który uzupełnia E2E.

## Sytuacja przewodnia

endpoint tworzenia zamówienia musi zwalidować dane, zapisać rekord, utworzyć pozycje zamówienia i zwrócić poprawny kontrakt odpowiedzi

## 1. Po co test integracyjny backendu

Test integracyjny backendu sprawdza współpracę warstw: routing, middleware, walidację, serwis, bazę i serializację odpowiedzi.

## 2. Supertest

Supertest pozwala testować endpoint bez uruchamiania prawdziwego serwera HTTP na porcie. To szybkie i wygodne dla aplikacji Node.js.

## 3. Baza testowa

Test integracyjny potrzebuje kontrolowanej bazy. Może to być osobna baza testowa, kontener, transakcja lub baza in-memory, zależnie od technologii.

## 4. Migracje

Schemat bazy w testach musi odpowiadać aplikacji. Migracje powinny być uruchamiane w setupie albo obraz testowy powinien zawierać aktualny schemat.

## 5. Izolacja danych

Każdy test powinien mieć własne dane albo transakcję. Współdzielone rekordy prowadzą do zależności od kolejności i flaky testów.

## Przykład referencyjny

```typescript
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { app } from '../app';

describe('POST /api/orders', () => {
  it('tworzy zamówienie z poprawnymi pozycjami', async () => {
    const response = await request(app)
      .post('/api/orders')
      .send({ productId: 'book-1', quantity: 2 })
      .expect(201);

    expect(response.body).toEqual(expect.objectContaining({
      id: expect.any(String),
      status: 'NEW',
    }));
  });
});
```

Przykład pokazuje, że niższy poziom testu powinien mieć jasną odpowiedzialność. Test jednostkowy, komponentowy i integracyjny nie konkurują z E2E — uzupełniają go.

## Lista kontrolna

- Czy wybrany poziom testu pasuje do ryzyka?
- Czy test nie sprawdza prywatnej implementacji bez potrzeby?
- Czy mock nie kłamie o kontrakcie zależności?
- Czy dane testowe są małe i czytelne?
- Czy awaria wskazuje konkretną warstwę?
- Czy test niższego poziomu ogranicza potrzebę wolnego testu E2E?

## Warsztat 1: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 2: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 3: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 4: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 5: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 6: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 7: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 8: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 9: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 10: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 11: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 12: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 13: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 14: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 15: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 16: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 17: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 18: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 19: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 20: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 21: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 22: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 23: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 24: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 25: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 26: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 27: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 28: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 29: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 30: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 31: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 32: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 33: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 34: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 35: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 36: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 37: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 38: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 39: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 40: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 41: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 42: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 43: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 44: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 45: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 46: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 47: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 48: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 49: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 50: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 51: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 52: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 53: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 54: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 55: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 56: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 57: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 58: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 59: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 60: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 61: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 62: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 63: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 64: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 65: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 66: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 67: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 68: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 69: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 70: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 71: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 72: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 73: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 74: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 75: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 76: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 77: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 78: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 79: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 80: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 81: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 82: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 83: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 84: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 85: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 86: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 87: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 88: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 89: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 90: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 91: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 92: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 93: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 94: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 95: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 96: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 97: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 98: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 99: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 100: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 101: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 102: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 103: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 104: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 105: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 106: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 107: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 108: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 109: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 110: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 111: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 112: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 113: Dobór poziomu

Dla tematu „Testy integracyjne backendu” zacznij od poziomu testu. Obszar lekcji to testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych. Test niższego poziomu ma sens, gdy daje szybszy i bardziej precyzyjny feedback niż E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 114: Ryzyko

Ryzyko tej lekcji brzmi: testy jednostkowe z mockami są zielone, ale prawdziwy endpoint nie działa z bazą, walidacją, middleware lub autoryzacją. Jeśli test nie wykrywa tego ryzyka, może być szybki, ale mało wartościowy.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 115: Izolacja i realizm

Im bardziej izolujesz test, tym szybciej działa i łatwiej diagnozuje błąd, ale tym mniej sprawdza prawdziwą integrację. Trzeba świadomie dobrać kompromis.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 116: Dane

Na niższych poziomach dane powinny być małe i znaczące. Nie kopiuj pełnych produkcyjnych obiektów, jeśli test potrzebuje dwóch pól.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 117: Mocki

Mock powinien reprezentować kontrakt zależności. Jeśli mock zwraca coś, czego prawdziwa zależność nigdy nie zwróci, test staje się fikcją.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 118: CI

Testy niższych poziomów powinny działać wcześnie w pipeline. Są szybkim filtrem przed kosztownym E2E.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 119: Review

Podczas review zapytaj: czy ten test jest na właściwym poziomie? Czy awaria będzie czytelna? Czy nie powiela wolniejszego testu bez dodatkowej wartości?

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.

## Warsztat 120: Ćwiczenie

Weź scenariusz E2E związany z tematem „Testy integracyjne backendu”. Wydziel z niego jedną regułę, którą można sprawdzić niżej. Napisz test jednostkowy, komponentowy albo integracyjny i porównaj koszt feedbacku.

Dojrzała strategia testów nie polega na wyborze jednego poziomu, lecz na świadomym połączeniu poziomów tak, aby każda warstwa sprawdzała to, w czym jest najlepsza.
