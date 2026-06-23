# Strategie optymalizacji

> Moduł trzynasty rozróżnia dwie rzeczy, które często są mylone: wydajność wykonywania testów oraz wydajność aplikacji. Szybki test nie oznacza szybkiej aplikacji, a wolny test nie zawsze oznacza problem produktu.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik pomiaru i kompromisów. Wydajność wymaga metryk, baseline, progów i interpretacji. Każda optymalizacja ma koszt: może zmniejszyć realizm, utrudnić diagnostykę albo zwiększyć złożoność projektu.

Trzy zasady modułu:

1. **Najpierw mierz, potem optymalizuj.** Bez pomiaru optymalizacja jest zgadywaniem.
2. **Oddziel wydajność testów od wydajności aplikacji.** To różne problemy i różne metryki.
3. **Budżet wydajnościowy musi być jawny.** „Szybko” nie jest wymaganiem, dopóki nie ma liczby i kontekstu.


## Cel lekcji

Ta lekcja koncentruje się na: **measure-first, cache HTTP, pula przeglądarek, batching, leniwa inicjalizacja, analiza kompromisów i narzędzia profilowania**. Główne ryzyko: **zespół optymalizuje przypadkowe fragmenty, zwiększa złożoność projektu i nie wie, czy zmiana rzeczywiście poprawiła feedback**. Po lekturze powinieneś umieć mierzyć właściwy problem, interpretować wynik i zaproponować optymalizację z uwzględnieniem kompromisów.

## Sytuacja przewodnia

testy są wolne, więc zespół chce blokować zasoby, używać większej liczby workerów i przenieść setup danych z UI do API

## 1. Najpierw pomiar

Optymalizacja bez pomiaru jest zgadywaniem. Zanim zmienisz architekturę, ustal, gdzie jest czas: instalacja, logowanie, setup, UI, API, raporty czy kolejka CI.

## 2. Przeniesienie setupu do API

Jednym z najczęstszych zysków jest przygotowanie danych przez API zamiast UI. UI powinien testować przepływ, a nie powtarzać kosztowny setup.

## 3. Cache HTTP

Cache może przyspieszyć aplikację i testy, ale w testach trzeba kontrolować, czy cache nie ukrywa zmian stanu.

## 4. Batching

Tworzenie danych partiami bywa szybsze niż wiele małych żądań. Uważaj jednak na czytelność i diagnostykę pojedynczego rekordu.

## 5. Kompromisy

Każda optymalizacja ma koszt: mniej realizmu, mniej diagnostyki, większa złożoność albo większe zużycie zasobów. Decyzję trzeba zapisać.

## Przykład referencyjny

```typescript
const startedAt = Date.now();
await test.step('setup danych przez API', async () => {
  await api.createCustomer(customer);
  await api.createOrder(order);
});
console.log(`setup danych: ${Date.now() - startedAt} ms`);

await test.step('UI sprawdza tylko krytyczny przepływ', async () => {
  await page.goto(`/orders/${order.id}`);
  await expect(page.getByText('Status: nowe')).toBeVisible();
});
```

Przykład pokazuje, że wydajność wymaga kontekstu. Sama liczba nie wystarcza; trzeba wiedzieć, co mierzymy, w jakich warunkach i jaki próg jest akceptowalny.

## Lista kontrolna

- Czy mierzysz wydajność testu, czy aplikacji?
- Czy masz baseline?
- Czy próg jest jawny i uzasadniony?
- Czy pomiar jest powtarzalny?
- Czy wynik obejmuje p95/p99, a nie tylko średnią?
- Czy optymalizacja nie usuwa wartości diagnostycznej testu?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
