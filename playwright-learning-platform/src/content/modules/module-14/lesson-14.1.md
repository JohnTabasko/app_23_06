# Podstawy testowania bezpieczeństwa

> Moduł czternasty rozszerza jakość poza pytanie „czy funkcja działa”. System może działać funkcjonalnie, a jednocześnie być niebezpieczny, niedostępny dla części użytkowników, wizualnie uszkodzony albo niezgodny z regulacjami.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat ryzyka niefunkcjonalnego. Automatyzacja może wspierać bezpieczeństwo, dostępność, zgodność i testy wizualne, ale wymaga świadomej interpretacji. Nie każdy wynik narzędzia jest defektem i nie każdy brak wyniku oznacza bezpieczeństwo.

Trzy zasady modułu:

1. **Automatyzacja nie zastępuje eksperta.** Może wykrywać regresje i klasy problemów, ale nie zastąpi audytu bezpieczeństwa ani pełnej oceny dostępności.
2. **Dowód musi być audytowalny.** Przy bezpieczeństwie i compliance ważne jest, co sprawdzono, kiedy i z jakim wynikiem.
3. **Testuj także odmowę i fallback.** Brak zgody, brak uprawnień, błąd kontrastu, zewnętrzny dostawca i użytkownik klawiatury są częścią jakości.


## Cel lekcji

Ta lekcja koncentruje się na: **OWASP Top 10, XSS, CSRF, SQL injection, uwierzytelnianie, nagłówki bezpieczeństwa, ciasteczka, CORS i audyt zależności**. Główne ryzyko: **aplikacja funkcjonalnie działa, ale pozwala na wyciek danych, obejście uprawnień albo wykonanie nieautoryzowanej akcji**. Po lekturze powinieneś umieć zaprojektować testy niefunkcjonalne, które dają użyteczny dowód, ale nie obiecują więcej, niż mogą sprawdzić.

## Sytuacja przewodnia

panel klienta pokazuje dane zamówień i musi uniemożliwiać odczyt zamówienia innego użytkownika oraz chronić sesję ciasteczkami

## 1. Bezpieczeństwo jako ryzyko, nie lista narzędzi

Testowanie bezpieczeństwa zaczyna się od pytania: co chronimy i przed kim? Automatyzacja może wykrywać regresje, ale nie zastępuje modelowania zagrożeń ani audytu eksperckiego.

## 2. OWASP Top 10

OWASP Top 10 pomaga nazwać popularne klasy ryzyk: kontrola dostępu, błędy kryptograficzne, injection, konfiguracja, podatne komponenty i błędy uwierzytelniania.

## 3. Kontrola dostępu

IDOR i błędy autoryzacji są jednymi z najważniejszych ryzyk dla testera automatyzującego. Testuj użytkownika poprawnego, obcego i bez tokena.

## 4. Nagłówki i ciasteczka

HttpOnly, Secure, SameSite, CSP, HSTS i CORS są częścią bezpieczeństwa aplikacji webowej. Automatyzacja może sprawdzać ich regresje.

## 5. Zależności

Audyt zależności wykrywa znane podatności w bibliotekach. Nie mówi jednak, czy aplikacja jest bezpieczna jako system.

## Przykład referencyjny

```typescript
import { test, expect } from '@playwright/test';

test('użytkownik nie może pobrać cudzego zamówienia', async ({ request }) => {
  const ownOrder = await request.get('/api/orders/own-order-id');
  await expect(ownOrder).toBeOK();

  const foreignOrder = await request.get('/api/orders/foreign-order-id');
  expect([403, 404]).toContain(foreignOrder.status());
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

## Głębsza analiza tematu: SQL

Bezpośredni dostęp do bazy danych w testach Playwright pozwala na:
1. **Weryfikację danych**: Sprawdź czy po rejestracji rekord w tabeli `users` faktycznie powstał.
2. **Setup danych**: Wstaw zamówienie bezpośrednio do bazy, aby od razu przetestować stronę jego szczegółów.
3. **Cleanup**: Usuń użytkownika po teście, aby nie zaśmiecać środowiska.
Używaj bibliotek takich jak `pg` (PostgreSQL) czy `mysql2` wewnątrz swoich testów lub fikstur.
