# Testowanie Dostępności (WCAG & Axe)

Internet jest dla wszystkich. Jako Full Stack Tester masz narzędzia, aby upewnić się, że Twoja aplikacja jest dostępna dla osób z niepełnosprawnościami.

## 1. Co to jest WCAG?

WCAG (Web Content Accessibility Guidelines) to zbiór standardów (poziomy A, AA, AAA). Sprawdzamy m.in.:
- Kontrast kolorów.
- Czytelność dla czytników ekranu (Aria-labels).
- Obsługę samej klawiatury (bez myszki).

## 2. Integracja z @axe-core/playwright

Najprostszy sposób na automatyczne testy dostępności:
```typescript
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('strona główna powinna być dostępna', async ({ page }) => {
  await page.goto('/');
  
  const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
  
  expect(accessibilityScanResults.violations).toEqual([]);
});
```

## 3. Ręczne weryfikacje dostępności

Automaty (Axe) wyłapują ok. 30-40% błędów. Resztę musisz sprawdzić sam:
- **Klawiatura**: Czy możesz przejść przez całą stronę używając tylko klawisza `Tab`? Czy widać, gdzie jest "focus"?
- **Lupa**: Czy po powiększeniu strony do 200% treść nadal jest czytelna i nic nie nachodzi na siebie?

## 4. Dobre praktyki
- **Testuj komponenty, nie tylko strony**: Wykonuj skany na poszczególnych widżetach (np. modal, menu rozwijane).
- **Baseline dostępności**: Jeśli Twoja aplikacja ma dużo błędów, nie staraj się naprawić wszystkich na raz. Skonfiguruj Axe, aby ignorował znane błędy i pilnuj, aby nie dochodziły nowe.

## Perspektywa Ekspercka
Dostępność to nie tylko etyka, to często wymóg prawny (np. w sektorze publicznym i finansowym). Umiejętność obsługi `axe-core` to rzadki i ceniony skill na rynku pracy.

## Linki
- [Playwright Accessibility Testing](https://playwright.dev/docs/accessibility-testing)
- [Axe Core documentation](https://www.deque.com/axe/)
