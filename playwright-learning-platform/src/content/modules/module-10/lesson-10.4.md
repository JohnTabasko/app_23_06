# Integracja z Allure

> Moduł dziesiąty zamienia wyniki testów w informację. Testy nie są uruchamiane po to, aby wygenerować pliki, lecz po to, aby zespół mógł podjąć decyzję: naprawiamy, wydajemy, analizujemy, cofamy zmianę albo stabilizujemy środowisko.

## Jak czytać ten moduł

Czytaj ten moduł z perspektywy odbiorcy raportu. Innych danych potrzebuje autor testu, innych programista naprawiający błąd, innych lider QA, a jeszcze innych osoba decydująca o wydaniu. Dobre raportowanie dostarcza właściwy poziom szczegółowości właściwej osobie.

Trzy zasady modułu:

1. **Raport ma prowadzić do decyzji.** Jeśli raport nie zmienia działania zespołu, jest tylko archiwum.
2. **Artefakty muszą być dostępne po awarii.** Najbardziej potrzebujesz raportu wtedy, gdy testy nie przeszły.
3. **Metryki wymagają interpretacji.** Liczba testów nie jest miarą jakości. Trendy i ryzyko są ważniejsze.


## Cel lekcji

Ta lekcja koncentruje się na: **konfiguracja Allure, adnotacje, severity, epic, feature, steps, categories, historia i hosting raportów**. Główne ryzyko: **raport Allure staje się ładną wizualizacją bez spójnych etykiet, historii i zasad interpretacji**. Po lekturze powinieneś umieć zaprojektować raportowanie tak, aby wspierało diagnozę i decyzje, a nie tylko przechowywało wynik.

## Sytuacja przewodnia

zespół chce prezentować regresję produktu właścicielom domen, dzieląc wyniki według epików, funkcji i wagi problemu

## 1. Po co Allure

Allure pomaga prezentować wyniki w sposób bogatszy niż prosty raport HTML. Jest szczególnie przydatny przy dużych pakietach, historii i klasyfikacji testów.

## 2. Etykiety

Epic, feature, story i severity mają sens tylko wtedy, gdy zespół używa ich konsekwentnie. Inaczej raport jest niespójny.

## 3. Kroki

Kroki w Allure powinny odpowiadać istotnym fazom scenariusza. Nie warto logować każdej drobnej akcji jako osobnego kroku.

## 4. Kategorie błędów

Categories pozwalają grupować awarie, np. produkt, dane, środowisko, timeout, integracja. To pomaga w triage.

## 5. Historia i hosting

Historia wyników wymaga trwałego przechowywania raportów. Hosting musi być łatwy do znalezienia z poziomu CI i komunikatów zespołu.

## Przykład referencyjny

```typescript
import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';

test('klient może opłacić zamówienie', async ({ page }) => {
  await allure.epic('Zakupy');
  await allure.feature('Płatności');
  await allure.severity('critical');

  await page.goto('/checkout');
  await page.getByRole('button', { name: 'Zapłać' }).click();
  await expect(page.getByRole('status')).toContainText('Opłacone');
});
```

Przykład pokazuje, że raportowanie powinno być projektowane z myślą o odbiorcy. Format i szczegółowość zależą od pytania, na które raport ma odpowiedzieć.

## Lista kontrolna

- Kto jest odbiorcą raportu?
- Jaką decyzję ma wspierać raport?
- Czy raport zawiera linki do artefaktów?
- Czy awarie są klasyfikowane?
- Czy flaky testy są widoczne jako osobny sygnał?
- Czy metryki pokazują trend, a nie tylko pojedynczy przebieg?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
