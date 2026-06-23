# Testy regresji wizualnej

> Moduł czternasty rozszerza jakość poza pytanie „czy funkcja działa”. System może działać funkcjonalnie, a jednocześnie być niebezpieczny, niedostępny dla części użytkowników, wizualnie uszkodzony albo niezgodny z regulacjami.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat ryzyka niefunkcjonalnego. Automatyzacja może wspierać bezpieczeństwo, dostępność, zgodność i testy wizualne, ale wymaga świadomej interpretacji. Nie każdy wynik narzędzia jest defektem i nie każdy brak wyniku oznacza bezpieczeństwo.

Trzy zasady modułu:

1. **Automatyzacja nie zastępuje eksperta.** Może wykrywać regresje i klasy problemów, ale nie zastąpi audytu bezpieczeństwa ani pełnej oceny dostępności.
2. **Dowód musi być audytowalny.** Przy bezpieczeństwie i compliance ważne jest, co sprawdzono, kiedy i z jakim wynikiem.
3. **Testuj także odmowę i fallback.** Brak zgody, brak uprawnień, błąd kontrastu, zewnętrzny dostawca i użytkownik klawiatury są częścią jakości.


## Cel lekcji

Ta lekcja koncentruje się na: **toHaveScreenshot, baseline, maskowanie, cross-browser, Percy, Storybook i responsywny przegląd wizualny**. Główne ryzyko: **zmiana CSS lub layoutu psuje krytyczny widok, ale testy funkcjonalne nadal przechodzą, bo element technicznie istnieje**. Po lekturze powinieneś umieć zaprojektować testy niefunkcjonalne, które dają użyteczny dowód, ale nie obiecują więcej, niż mogą sprawdzić.

## Sytuacja przewodnia

przycisk płatności na stronie checkout zostaje przesunięty poza widoczny obszar na małym ekranie, ale test kliknięcia nadal działa w desktopie

## 1. Po co test wizualny

Test wizualny chroni przed regresją wyglądu, której nie wykryje zwykła asercja tekstu lub kliknięcia.

## 2. Baseline

Baseline jest obrazem referencyjnym i powinien być reviewowany jak zmiana w kodzie. Nie aktualizuj go automatycznie bez analizy.

## 3. Maskowanie

Daty, reklamy, awatary i losowe treści należy maskować albo stabilizować, inaczej test będzie generował fałszywe alarmy.

## 4. Cross-browser

Różnice renderowania między przeglądarkami istnieją. Test wizualny powinien mieć świadomą strategię projektów i tolerancji.

## 5. Storybook i Percy

Storybook i Percy pomagają testować komponenty wizualnie poza pełnym E2E. To często tańsze niż screenshot całej aplikacji.

## Przykład referencyjny

```typescript
await page.goto('/checkout');
await expect(page.getByRole('heading', { name: 'Płatność' })).toBeVisible();
await expect(page).toHaveScreenshot('checkout-mobile.png', {
  mask: [page.getByTestId('clock'), page.getByTestId('ad-banner')],
  animations: 'disabled',
});
```

Przykład pokazuje, że test niefunkcjonalny powinien mieć jasny zakres i interpretację. Wynik automatyczny jest sygnałem, który trzeba rozumieć w kontekście ryzyka.

## Lista kontrolna

- Czy test dotyczy konkretnego ryzyka?
- Czy wynik jest możliwy do audytu?
- Czy scenariusz obejmuje wariant negatywny lub fallback?
- Czy automatyzacja nie udaje pełnego audytu eksperckiego?
- Czy dane wrażliwe są chronione?
- Czy raport zawiera dowody potrzebne do decyzji?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.

## Głębsza analiza: Bezpieczeństwo

Testowanie bezpieczeństwa w Playwright może obejmować:
- **XSS**: Sprawdzanie czy formularze filtrują złośliwe skrypty.
- **Autoryzacja**: Weryfikacja czy użytkownik bez uprawnień nie ma dostępu do chronionych tras (nawet jeśli przycisk w menu jest ukryty).
- **Nagłówki**: Sprawdzanie obecności nagłówków bezpieczeństwa (CSP, HSTS) w odpowiedziach serwera.
