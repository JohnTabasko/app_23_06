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


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
