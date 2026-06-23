# Projekt testowania aplikacji e-commerce

> Moduł piętnasty składa wcześniejsze umiejętności w projekty praktyczne. Tutaj nie chodzi o pojedynczą metodę Playwrighta, lecz o decyzje projektowe: zakres, dane, architekturę, CI, raportowanie, stabilność i komunikację wartości projektu.

## Jak czytać ten moduł

Czytaj ten moduł jak przewodnik budowy portfolio i projektu zespołowego. Każda lekcja odpowiada na pytanie: jak połączyć UI, API, dane, CI i dokumentację w spójny system jakości. Projekt praktyczny powinien dać się uruchomić, zrozumieć i ocenić przez inną osobę.

Trzy zasady modułu:

1. **Projekt ma chronić konkretne ryzyka.** Nie chodzi o liczbę testów, lecz o wartość informacji.
2. **Projekt musi być odtwarzalny.** Instalacja, dane i CI powinny być opisane i zautomatyzowane.
3. **Projekt powinien tłumaczyć decyzje.** README i ADR są częścią oceny, nie dodatkiem.


## Cel lekcji

Ta lekcja koncentruje się na: **uwierzytelnianie, katalog produktów, koszyk, checkout, płatności, API, testy wizualne, bezpieczeństwo i raportowanie w projekcie e-commerce**. Główne ryzyko: **zespół automatyzuje losowe ekrany sklepu, ale nie chroni najważniejszych ryzyk biznesowych: zakupu, płatności, rabatów i stanów magazynowych**. Po lekturze powinieneś umieć zaprojektować projekt praktyczny, który pokazuje kompetencje full stack testera, a nie tylko znajomość składni.

## Sytuacja przewodnia

sklep internetowy ma produkty, koszyk, kupony rabatowe, płatności kartą, historię zamówień i panel administratora do zarządzania katalogiem

## 1. Zakres projektu e-commerce

Projekt e-commerce nie polega na testowaniu każdego przycisku. Najważniejsze są przepływy generujące ryzyko biznesowe: wyszukanie produktu, dodanie do koszyka, naliczenie ceny, płatność, zamówienie i komunikacja z użytkownikiem.

## 2. Warstwy testów

Reguły cenowe i rabaty warto testować niżej, przez API lub testy jednostkowe. UI powinien potwierdzać krytyczny przepływ zakupowy i integrację warstw.

## 3. Dane testowe

Produkty, kupony, stany magazynowe i użytkownicy muszą być tworzeni deterministycznie. Wspólne produkty testowe szybko prowadzą do konfliktów równoległości.

## 4. Płatności

Płatności powinny korzystać z sandboxa lub kontrolowanego mocka. Test musi jasno mówić, czy sprawdza frontend, integrację z providerem czy proces biznesowy po płatności.

## 5. Raportowanie i portfolio

Projekt e-commerce jest świetnym materiałem portfolio, jeśli pokazuje decyzje: dlaczego te testy, jakie dane, jaki CI, jakie raporty i jakie ryzyka zostały celowo pominięte.

## Przykład referencyjny

```typescript
import { test, expect } from '../fixtures/app';

test('klient kupuje produkt z użyciem kuponu rabatowego @critical', async ({ shop, api }) => {
  const user = await api.users.createCustomer();
  const product = await api.products.create({ price: 100, stock: 5 });
  const coupon = await api.coupons.create({ percent: 10 });

  await shop.login.loginAs(user);
  await shop.products.open(product.id);
  await shop.products.addToCart();
  await shop.cart.applyCoupon(coupon.code);
  await shop.checkout.payByTestCard(user.card);

  await shop.orderConfirmation.expectPaidOrder({ total: 90 });
  await expect(await api.orders.getLatestForUser(user.id)).toMatchObject({ status: 'PAID' });
});
```

Przykład pokazuje, że projekt praktyczny powinien mieć strukturę, zakres i kryteria oceny. Same testy bez kontekstu nie pokazują pełnej kompetencji.

## Lista kontrolna

- Czy projekt ma jasny zakres i ryzyka?
- Czy dane testowe są automatyczne i izolowane?
- Czy testy UI i API uzupełniają się zamiast dublować?
- Czy CI publikuje raporty i artefakty?
- Czy README pozwala uruchomić projekt od zera?
- Czy projekt zawiera opis ograniczeń i dalszych kroków?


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
