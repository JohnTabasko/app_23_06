# Debugowanie: Playwright Inspector i Trace Viewer

Prawdziwy inżynier nie zgaduje dlaczego test padł – on to sprawdza. Playwright oferuje narzędzia do "podróży w czasie", których pozazdroszczą Ci programiści.

## 1. Playwright Inspector (--debug)

Uruchom test z flagą:
```bash
npx playwright test --debug
```
Otworzy się okno, które pozwala na:
- **Krokowe wykonywanie testu** (Step over).
- **Pick Locator**: Wybieranie elementów "na żywo" na stronie.
- **Edycję lokatorów**: Możesz wpisać selektor w konsoli i sprawdzić, czy Playwright go widzi.

## 2. Trace Viewer: Czarna skrzynka Twojego testu

To najważniejsze narzędzie na CI. Jeśli test padnie na serwerze, nie masz dostępu do okna przeglądarki. Masz jednak **Trace**.
W konfiguracji ustaw: `trace: 'retain-on-failure'`.

### Co znajdziesz w Trace Viewerze?
1.  **Timeline**: Oś czasu z podglądem strony w każdej milisekundzie.
2.  **Action**: Jaka metoda została wywołana i jak długo trwała.
3.  **Call**: Szczegóły techniczne (np. dlaczego actionability check nie przeszedł).
4.  **Network**: Pełna lista requestów i odpowiedzi API (z body i nagłówkami!).
5.  **Source**: Podświetlona linia kodu, która wywołała daną akcję.

## 3. UI Mode (npx playwright test --ui)

Najnowocześniejszy sposób pracy lokalnej. Łączy w sobie Runnera, Inspectora i Trace Viewera. Pozwala na:
- Oglądanie zmian w interfejsie "snapshot po snapshocie".
- Łatwe filtrowanie testów.
- Tryb "Watch" (test uruchamia się sam po zapisaniu pliku z kodem).

## Perspektywa Ekspercka
Nigdy nie analizuj błędów w logach tekstowych CI, jeśli masz dostęp do Trace'a. Pobierz plik `trace.zip` z artefaktów i otwórz go na [trace.playwright.dev](https://trace.playwright.dev). To oszczędza godziny pracy przy diagnozowaniu wyścigów (race conditions).

## Linki
- [Debugging in Playwright](https://playwright.dev/docs/debug)
- [Trace Viewer Guide](https://playwright.dev/docs/trace-viewer)
