# Playwright w Dockerze (Consistent Environments)

"U mnie działa" to najczęstszy problem w komunikacji tester-deweloper. Rozwiązaniem jest Docker – technologia, która pozwala zamknąć całe środowisko testowe w jednym, niezależnym kontenerze.

## 1. Dlaczego Playwright + Docker?

1.  **Identyczne środowisko**: Ta sama wersja Linuksa, Node.js i przeglądarek u Ciebie, u kolegi i na CI.
2.  **Brak problemów z zależnościami**: Nie musisz instalować bibliotek systemowych (libgbm, libasound) na swoim komputerze.
3.  **Testy wizualne**: Tylko Docker gwarantuje, że zrzuty ekranu będą identyczne piksel po pikselu niezależnie od Twojego systemu operacyjnego.

## 2. Oficjalny obraz Playwright

Microsoft dostarcza gotowy obraz: `mcr.microsoft.com/playwright:v1.40.0-jammy`.
Możesz go użyć bezpośrednio:
```bash
docker run -it --rm --ipc=host mcr.microsoft.com/playwright:v1.40.0-jammy /bin/bash
```

## 3. Przykładowy `Dockerfile` dla projektu

```dockerfile
FROM mcr.microsoft.com/playwright:v1.40.0-jammy

# Katalog roboczy
WORKDIR /app

# Kopiowanie zależności
COPY package*.json ./
RUN npm ci

# Kopiowanie reszty plików
COPY . .

# Uruchomienie testów
CMD ["npx", "playwright", "test"]
```

## 4. Uruchamianie z Docker Compose

Docker Compose ułatwia zarządzanie parametrami:
```yaml
version: '3'
services:
  playwright:
    build: .
    volumes:
      - .:/app
    environment:
      - BASE_URL=https://staging.myapp.com
```

## Perspektywa Ekspercka
Pamiętaj o parametrze `--ipc=host`. Przeglądarki intensywnie korzystają z pamięci współdzielonej. Bez tego parametru Chromium wewnątrz kontenera może często "crashować" z braku pamięci.

## Linki
- [Playwright Docker Guide](https://playwright.dev/docs/docker)
- [Official Playwright Images on Docker Hub](https://hub.docker.com/_/microsoft-playwright)
