# Ramki iframe i ramki zagnieżdżone

## Cel lekcji
Nauka interakcji z elementami znajdującymi się wewnątrz ramek `iframe`, które często występują w płatnościach, czatach czy osadzonych widgetach.

## 1. frameLocator()
To podstawowy sposób pracy z ramkami. Pozwala on na stworzenie lokatora, który "przełącza" kontekst działań do wnętrza iframe.
```typescript
const frame = page.frameLocator('iframe[name="payment"]');
await frame.getByLabel('Numer karty').fill('4242 4242 4242');
```

## 2. Ramki zagnieżdżone
Jeśli ramka znajduje się wewnątrz innej ramki, po prostu łączymy wywołania:
```typescript
const nestedFrame = page.frameLocator('#outer').frameLocator('#inner');
await nestedFrame.getByRole('button').click();
```

## 3. Bezpieczeństwo i Cross-Origin
Playwright radzi sobie z ramkami z innych domen (Cross-Origin) automatycznie, co było dużym problemem w starszych narzędziach takich jak Cypress.

## Dobre praktyki i perspektywa QA
- **Używaj unikalnych selektorów dla ramek**: Iframe często nie mają id ani name. Szukaj ich po src lub innych atrybutach, które są stabilne.
- **Oczekiwanie na ramkę**: Podobnie jak elementy, ramki mogą ładować się z opóźnieniem. Playwright automatycznie czeka na dostępność iframe'a przed wykonaniem akcji w jego wnętrzu.
- **Sprawdzaj URL ramki**: Czasem warto zweryfikować, czy iframe wczytał poprawny adres zewnętrznego dostawcy.
