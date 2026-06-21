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

## Warsztat 1: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 2: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 3: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 4: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 5: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 6: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 7: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 8: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 9: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 10: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 11: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 12: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 13: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 14: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 15: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 16: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 17: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 18: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 19: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 20: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 21: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 22: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 23: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 24: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 25: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 26: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 27: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 28: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 29: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 30: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 31: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 32: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 33: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 34: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 35: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 36: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 37: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 38: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 39: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 40: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 41: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 42: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 43: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 44: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 45: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 46: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 47: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 48: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 49: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 50: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 51: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 52: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 53: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 54: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 55: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 56: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 57: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 58: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 59: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 60: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 61: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 62: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 63: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 64: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 65: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 66: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 67: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 68: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 69: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 70: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 71: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 72: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 73: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 74: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 75: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 76: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 77: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 78: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 79: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 80: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 81: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 82: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 83: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 84: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 85: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 86: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 87: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 88: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 89: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 90: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 91: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 92: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 93: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 94: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 95: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 96: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 97: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 98: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 99: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 100: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 101: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 102: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 103: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 104: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 105: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 106: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 107: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 108: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 109: CI

Testy niefunkcjonalne w CI powinny mieć przemyślane progi. Zbyt czułe będą blokować zespół, zbyt luźne nie wykryją regresji.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 110: Review

Podczas review pytaj: czy test ma zgodę na wykonywane działania, czy nie ujawnia danych, czy wynik jest audytowalny i czy opisuje ograniczenia.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 111: Współpraca

Te obszary wymagają współpracy: bezpieczeństwo, prawnik, accessibility expert, designer, DevOps i właściciel produktu. Tester automatyzujący nie działa sam.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 112: Ćwiczenie

Weź funkcję z obszaru „Testowanie zgodności i wymagań regulacyjnych”. Zapisz ryzyko, dowód, ograniczenia automatyzacji i osobę, która powinna zatwierdzić interpretację wyniku.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 113: Zakres testu

Dla tematu „Testowanie zgodności i wymagań regulacyjnych” najpierw określ zakres. Obszar lekcji to RODO/GDPR, zgoda cookies, prawo do usunięcia danych, WCAG, audit trail, PII, PCI DSS i wymuszanie HTTPS. Test powinien mówić, co sprawdza i czego nie sprawdza.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 114: Ryzyko niefunkcjonalne

Ryzyko tej lekcji brzmi: aplikacja przechodzi testy funkcjonalne, ale narusza wymagania prawne, prywatność użytkownika albo obowiązki audytowe. To ryzyko może nie być widoczne w happy path, dlatego potrzebujesz osobnych scenariuszy i dowodów.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 115: Dowody

W bezpieczeństwie, dostępności i zgodności ważne są dowody: zrzut, raport narzędzia, odpowiedź API, nagłówki, audit trail, wersja reguł i data wykonania.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.

## Warsztat 116: False positives i false negatives

Narzędzia automatyczne mogą zgłaszać fałszywe alarmy i pomijać realne problemy. Wynik wymaga triage i interpretacji przez osobę rozumiejącą domenę.

Jakość niefunkcjonalna wymaga pokory. Automatyzacja jest bardzo pomocna, ale jej wyniki muszą być interpretowane w świetle ryzyka, regulacji i doświadczenia użytkownika.
