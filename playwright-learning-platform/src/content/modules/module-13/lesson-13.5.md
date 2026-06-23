# Monitorowanie wydajności i ciągła kontrola wydajności

> Moduł trzynasty rozróżnia dwie rzeczy, które często są mylone: wydajność wykonywania testów oraz wydajność aplikacji. Szybki test nie oznacza szybkiej aplikacji, a wolny test nie zawsze oznacza problem produktu.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik pomiaru i kompromisów. Wydajność wymaga metryk, baseline, progów i interpretacji. Każda optymalizacja ma koszt: może zmniejszyć realizm, utrudnić diagnostykę albo zwiększyć złożoność projektu.

Trzy zasady modułu:

1. **Najpierw mierz, potem optymalizuj.** Bez pomiaru optymalizacja jest zgadywaniem.
2. **Oddziel wydajność testów od wydajności aplikacji.** To różne problemy i różne metryki.
3. **Budżet wydajnościowy musi być jawny.** „Szybko” nie jest wymaganiem, dopóki nie ma liczby i kontekstu.


## Cel lekcji

Ta lekcja koncentruje się na: **Prometheus, Grafana, wykrywanie regresji, budżety w CI, alertowanie, długoterminowe śledzenie i porównanie z baseline**. Główne ryzyko: **regresje wydajności są wykrywane dopiero przez użytkowników, bo zespół nie śledzi trendów i nie ma progów jakości w CI**. Po lekturze powinieneś umieć mierzyć właściwy problem, interpretować wynik i zaproponować optymalizację z uwzględnieniem kompromisów.

## Sytuacja przewodnia

czas ładowania strony koszyka rośnie z tygodnia na tydzień, ale pojedyncze przebiegi nadal mieszczą się w luźnym limicie

## 1. Ciągła kontrola

Wydajność nie jest jednorazowym testem przed wydaniem. Powinna być obserwowana w czasie, bo regresje często narastają stopniowo.

## 2. Baseline

Baseline jest punktem odniesienia. Bez niego trudno ocenić, czy wynik jest dobry, zły, czy tylko normalnie zmienny.

## 3. Budżety w CI

Budżet wydajnościowy w CI powinien blokować istotne regresje, ale mieć tolerancję na naturalną zmienność pomiarów.

## 4. Grafana i Prometheus

Metryki wydajnościowe warto wizualizować w czasie. Dashboard powinien pokazywać trendy, p95, p99 i obszary dotknięte regresją.

## 5. Alertowanie

Alert wydajnościowy musi mieć próg i właściciela. Zbyt czułe alerty będą ignorowane, zbyt luźne wykryją problem za późno.

## Przykład referencyjny

```typescript
type PerformanceSample = {
  route: string;
  commit: string;
  lcpMs: number;
  loadMs: number;
  timestamp: string;
};

function hasRegression(current: number, baseline: number, tolerance = 0.15) {
  return current > baseline * (1 + tolerance);
}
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
