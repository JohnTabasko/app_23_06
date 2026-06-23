# Testowanie panelu aplikacji SaaS

> Moduł piętnasty składa wcześniejsze umiejętności w projekty praktyczne. Tutaj nie chodzi o pojedynczą metodę Playwrighta, lecz o decyzje projektowe: zakres, dane, architekturę, CI, raportowanie, stabilność i komunikację wartości projektu.

## Jak czytać ten moduł

Czytaj ten moduł jak przewodnik budowy portfolio i projektu zespołowego. Każda lekcja odpowiada na pytanie: jak połączyć UI, API, dane, CI i dokumentację w spójny system jakości. Projekt praktyczny powinien dać się uruchomić, zrozumieć i ocenić przez inną osobę.

Trzy zasady modułu:

1. **Projekt ma chronić konkretne ryzyka.** Nie chodzi o liczbę testów, lecz o wartość informacji.
2. **Projekt musi być odtwarzalny.** Instalacja, dane i CI powinny być opisane i zautomatyzowane.
3. **Projekt powinien tłumaczyć decyzje.** README i ADR są częścią oceny, nie dodatkiem.


## Cel lekcji

Ta lekcja koncentruje się na: **multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji**. Główne ryzyko: **testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu**. Po lekturze powinieneś umieć zaprojektować projekt praktyczny, który pokazuje kompetencje full stack testera, a nie tylko znajomość składni.

## Sytuacja przewodnia

aplikacja SaaS ma organizacje, użytkowników z rolami, billing, zaproszenia, dashboardy, webhooki i eksport danych

## 1. SaaS jako system uprawnień

Panel SaaS to przede wszystkim role, organizacje, limity planów i izolacja danych. Testy muszą sprawdzać nie tylko happy path, ale też brak dostępu.

## 2. Multi-tenant

Każdy test tenantów powinien mieć co najmniej dwa konteksty danych: własny zasób i zasób obcy. Bez tego nie sprawdzisz izolacji.

## 3. RBAC

Role powinny być testowane macierzą: kto może czytać, tworzyć, edytować, usuwać i eksportować dane. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

## 4. Subskrypcje i billing

Plany płatne, limity, trial, anulowanie i faktury to krytyczne procesy. Wymagają testów API, UI i często webhooków.

## 5. Audyt

Operacje administracyjne powinny zostawiać ślad audytowy. Test może sprawdzać, czy działanie pojawiło się w logu lub API audytu.

## Przykład referencyjny

```typescript
import { test, expect } from '../fixtures/app';

test('użytkownik z tenant A nie widzi danych tenant B @security @critical', async ({ app, api }) => {
  const tenantA = await api.tenants.create();
  const tenantB = await api.tenants.create();
  const userA = await api.users.createMember({ tenantId: tenantA.id });
  const reportB = await api.reports.create({ tenantId: tenantB.id });

  await app.login.loginAs(userA);
  await app.page.goto(`/reports/${reportB.id}`);

  await expect(app.page.getByRole('heading', { name: /brak dostępu|nie znaleziono/i })).toBeVisible();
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
