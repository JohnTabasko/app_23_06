# Testowanie zgodności i wymagań regulacyjnych

> Moduł czternasty rozszerza jakość poza pytanie „czy funkcja działa”. System może działać funkcjonalnie, a jednocześnie być niebezpieczny, niedostępny dla części użytkowników, wizualnie uszkodzony albo niezgodny z regulacjami.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat ryzyka niefunkcjonalnego. Automatyzacja może wspierać bezpieczeństwo, dostępność, zgodność i testy wizualne, ale wymaga świadomej interpretacji. Nie każdy wynik narzędzia jest defektem i nie każdy brak wyniku oznacza bezpieczeństwo.

Trzy zasady modułu:

1. **Automatyzacja nie zastępuje eksperta.** Może wykrywać regresje i klasy problemów, ale nie zastąpi audytu bezpieczeństwa ani pełnej oceny dostępności.
2. **Dowód musi być audytowalny.** Przy bezpieczeństwie i compliance ważne jest, co sprawdzono, kiedy i z jakim wynikiem.
3. **Testuj także odmowę i fallback.** Brak zgody, brak uprawnień, błąd kontrastu, zewnętrzny dostawca i użytkownik klawiatury są częścią jakości.


## Cel lekcji

Ta lekcja koncentruje się na: **RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS**. Główne ryzyko: **aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe**. Po lekturze powinieneś umieć zaprojektować testy niefunkcjonalne, które dają użyteczny dowód, ale nie obiecują więcej, niż mogą sprawdzić.

## Sytuacja przewodnia

użytkownik żąda usunięcia konta, a system musi usunąć lub zanonimizować dane oraz zachować wymagany ślad audytowy

## 1. Compliance jako wymaganie produktu

Zgodność regulacyjna nie jest formalnością po wdrożeniu. To część zachowania systemu i musi być uwzględniona w testach.

## 2. RODO/GDPR

Prawo dostępu, usunięcia, sprostowania i ograniczenia przetwarzania wymaga ścieżek w produkcie oraz dowodów wykonania.

## 3. Cookies

Zgoda cookies musi być świadoma, odwracalna i zgodna z kategoriami. Testuj brak zgody, zgodę częściową i zmianę decyzji.

## 4. PII i audit trail

Dane osobowe wymagają ochrony. Jednocześnie niektóre procesy wymagają śladu audytowego. Test musi rozumieć oba wymagania.

## 5. PCI DSS i HTTPS

Płatności i dane kart wymagają szczególnej ostrożności. Automatyzacja może sprawdzać przekierowania HTTPS, brak ekspozycji danych i podstawowe nagłówki.

## Przykład referencyjny

```typescript
await page.goto('/privacy');
await page.getByRole('button', { name: 'Usuń konto' }).click();
await page.getByRole('button', { name: 'Potwierdzam usunięcie' }).click();

await expect(page.getByRole('status')).toContainText('Zgłoszenie usunięcia danych przyjęte');

const audit = await request.get('/api/audit/me');
await expect(audit).toBeOK();
expect(await audit.json()).toEqual(expect.arrayContaining([
  expect.objectContaining({ action: 'DATA_ERASURE_REQUESTED' }),
]));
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
