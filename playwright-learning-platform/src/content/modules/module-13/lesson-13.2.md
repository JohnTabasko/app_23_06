# Testowanie wydajności aplikacji

> Moduł trzynasty rozróżnia dwie rzeczy, które często są mylone: wydajność wykonywania testów oraz wydajność aplikacji. Szybki test nie oznacza szybkiej aplikacji, a wolny test nie zawsze oznacza problem produktu.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik pomiaru i kompromisów. Wydajność wymaga metryk, baseline, progów i interpretacji. Każda optymalizacja ma koszt: może zmniejszyć realizm, utrudnić diagnostykę albo zwiększyć złożoność projektu.

Trzy zasady modułu:

1. **Najpierw mierz, potem optymalizuj.** Bez pomiaru optymalizacja jest zgadywaniem.
2. **Oddziel wydajność testów od wydajności aplikacji.** To różne problemy i różne metryki.
3. **Budżet wydajnościowy musi być jawny.** „Szybko” nie jest wymaganiem, dopóki nie ma liczby i kontekstu.


## Cel lekcji

Ta lekcja koncentruje się na: **Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API**. Główne ryzyko: **zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji**. Po lekturze powinieneś umieć mierzyć właściwy problem, interpretować wynik i zaproponować optymalizację z uwzględnieniem kompromisów.

## Sytuacja przewodnia

strona produktu ma ładować główny obraz i przycisk zakupu w czasie akceptowalnym dla użytkownika mobilnego

## 1. Co mierzymy

Wydajność aplikacji dotyczy doświadczenia użytkownika: kiedy widzi treść, kiedy może kliknąć, kiedy aplikacja reaguje i czy layout nie skacze.

## 2. Core Web Vitals

LCP, CLS i INP opisują różne aspekty doświadczenia. Nie zastępują wszystkich metryk, ale są dobrym językiem rozmowy o wydajności frontendu.

## 3. Lighthouse CI

Lighthouse CI pomaga mierzyć strony w powtarzalny sposób. Wynik wymaga interpretacji, bo zależy od środowiska i konfiguracji.

## 4. Throttling

Ograniczenie CPU i sieci pozwala symulować słabsze warunki. Bez tego testy na mocnym CI mogą nie pokazać problemów użytkowników mobilnych.

## 5. Budżety wydajnościowe

Budżet zamienia „ma być szybko” w mierzalny warunek: p95, LCP, rozmiar JS, liczba żądań albo czas do interakcji.

## Przykład referencyjny

```typescript
import { test, expect } from '@playwright/test';

test('strona produktu mieści się w budżecie ładowania', async ({ page }) => {
  await page.goto('/products/book-1');
  await expect(page.getByRole('button', { name: 'Dodaj do koszyka' })).toBeVisible();

  const timing = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    return {
      domContentLoaded: nav.domContentLoadedEventEnd - nav.startTime,
      load: nav.loadEventEnd - nav.startTime,
    };
  });

  expect(timing.domContentLoaded).toBeLessThan(2_000);
  expect(timing.load).toBeLessThan(4_000);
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

## Warsztat 1: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 2: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 3: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 4: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 5: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 6: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 7: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 8: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 9: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 10: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 11: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 12: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 13: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 14: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 15: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 16: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 17: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 18: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 19: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 20: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 21: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 22: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 23: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 24: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 25: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 26: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 27: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 28: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 29: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 30: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 31: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 32: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 33: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 34: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 35: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 36: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 37: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 38: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 39: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 40: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 41: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 42: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 43: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 44: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 45: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 46: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 47: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 48: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 49: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 50: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 51: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 52: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 53: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 54: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 55: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 56: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 57: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 58: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 59: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 60: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 61: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 62: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 63: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 64: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 65: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 66: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 67: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 68: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 69: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 70: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 71: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 72: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 73: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 74: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 75: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 76: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 77: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 78: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 79: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 80: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 81: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 82: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 83: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 84: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 85: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 86: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 87: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 88: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 89: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 90: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 91: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 92: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 93: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 94: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 95: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 96: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 97: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 98: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 99: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 100: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 101: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 102: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 103: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 104: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 105: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 106: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 107: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 108: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 109: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 110: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 111: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 112: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 113: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 114: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 115: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 116: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 117: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 118: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 119: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 120: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 121: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 122: Ryzyko

Ryzyko tej lekcji brzmi: zespół myli wolny test z wolną aplikacją albo mierzy wydajność bez stabilnego środowiska i bez progów akceptacji. Optymalizacja bez świadomości ryzyka może poprawić wykres, ale pogorszyć jakość informacji.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 123: Baseline

Baseline pozwala odróżnić regresję od naturalnej zmienności. Ustal punkt odniesienia dla czasu testu, czasu ładowania, rozmiaru zasobów albo p95 odpowiedzi.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 124: Kompromis

Szybciej nie zawsze znaczy lepiej. Wyłączenie trace przyspiesza, ale zmniejsza diagnostykę. Mock przyspiesza, ale zmniejsza realizm. Więcej workerów przyspiesza, ale wymaga lepszej izolacji danych.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 125: CI

W CI pomiar jest podatny na hałas: współdzielone zasoby, zmienny czas startu, sieć i cache. Dlatego porównuj trendy, percentyle i serie pomiarów, nie pojedynczą liczbę.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 126: Review

Podczas review optymalizacji pytaj: co zmierzono przed zmianą, co zmierzono po zmianie, jaki jest koszt i czy wynik jest powtarzalny.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 127: Monitoring

Jednorazowa poprawa nie wystarczy. Wydajność trzeba monitorować, bo regresje często pojawiają się stopniowo: większy bundle, wolniejsze API, więcej danych, cięższe obrazy.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 128: Ćwiczenie

Weź obszar związany z tematem „Testowanie wydajności aplikacji”. Zmierz baseline, zaproponuj jedną optymalizację, zmierz ponownie i zapisz, jaki kompromis wprowadziłeś.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.

## Warsztat 129: Pomiar

Dla tematu „Testowanie wydajności aplikacji” zacznij od pomiaru. Obszar lekcji to Core Web Vitals, Lighthouse CI, metryki ładowania strony, throttling, budżety wydajnościowe i Navigation Timing API. Zapisz, jaka metryka odpowiada na pytanie projektowe i jak będziesz ją zbierać.

Wydajność jest dziedziną decyzji inżynierskich. Dobra decyzja zawiera pomiar, kontekst, próg akceptacji i świadomość kosztu.
