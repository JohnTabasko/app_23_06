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

Role powinny być testowane macierzą: kto może czytać, tworzyć, edytować, usuwać i eksportować dane.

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

## Warsztat 1: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 2: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 3: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 4: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 5: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 6: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 7: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 8: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 9: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 10: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 11: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 12: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 13: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 14: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 15: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 16: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 17: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 18: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 19: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 20: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 21: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 22: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 23: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 24: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 25: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 26: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 27: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 28: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 29: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 30: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 31: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 32: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 33: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 34: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 35: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 36: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 37: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 38: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 39: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 40: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 41: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 42: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 43: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 44: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 45: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 46: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 47: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 48: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 49: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 50: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 51: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 52: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 53: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 54: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 55: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 56: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 57: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 58: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 59: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 60: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 61: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 62: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 63: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 64: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 65: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 66: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 67: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 68: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 69: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 70: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 71: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 72: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 73: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 74: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 75: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 76: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 77: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 78: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 79: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 80: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 81: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 82: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 83: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 84: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 85: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 86: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 87: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 88: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 89: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 90: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 91: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 92: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 93: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 94: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 95: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 96: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 97: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 98: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 99: Architektura

Projekt praktyczny powinien mieć czytelną architekturę: testy, strony, komponenty, klienci API, dane, fixture, konfiguracja i raporty. Struktura ma być zrozumiała dla osoby oceniającej.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 100: Dane

Dane testowe są jednym z najważniejszych kryteriów oceny. Ręczne dane obniżają wartość projektu. Automatyczny setup przez API lub seed pokazuje dojrzałość.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 101: CI i raporty

Projekt bez CI wygląda jak ćwiczenie lokalne. Projekt z pipeline, raportem HTML, JUnit i trace pokazuje, że autor rozumie proces zespołowy.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 102: Dokumentacja

README powinno wyjaśniać: co projekt testuje, jak go uruchomić, jakie są wymagania, jakie decyzje podjęto i jakie ograniczenia pozostały.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 103: Ocena

Dobry projekt ocenia się przez wartość informacji, stabilność, czytelność, diagnostykę i uzasadnienie zakresu. Liczba testów jest drugorzędna.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 104: Ćwiczenie

Weź projekt związany z tematem „Testowanie panelu aplikacji SaaS”. Dopisz sekcję README: ryzyka, zakres automatyzacji, dane testowe, CI, raporty i znane ograniczenia. Następnie usuń jeden test, który nie chroni istotnego ryzyka.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 105: Zakres projektu

Dla tematu „Testowanie panelu aplikacji SaaS” zacznij od zakresu. Obszar lekcji to multi-tenant, subskrypcje, RBAC, dashboardy, dane w czasie rzeczywistym, flagi funkcji, integracje zewnętrzne i audyt operacji. Zakres powinien być mniejszy niż cały produkt, ale wystarczająco bogaty, aby pokazać decyzje full stack.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.

## Warsztat 106: Ryzyko biznesowe

Ryzyko tej lekcji brzmi: testy panelu SaaS pomijają izolację tenantów i role, przez co nie wykrywają wycieku danych lub nieautoryzowanego dostępu. Projekt bez mapy ryzyk staje się kolekcją testów. Projekt z mapą ryzyk pokazuje dojrzałość testera.

Projekty praktyczne są miejscem, gdzie teoria spotyka się z decyzjami. Dobrze przygotowany projekt pokazuje nie tylko, że potrafisz pisać testy, ale że potrafisz budować system jakości.
