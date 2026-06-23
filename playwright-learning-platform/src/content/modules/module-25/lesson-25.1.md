# Wiersz poleceń i Bash dla Testera

Systemy CI/CD (GitHub, GitLab, Jenkins) działają prawie wyłącznie na Linuksie. Jeśli nie znasz konsoli, nie będziesz w stanie skonfigurować pipeline'u ani zdiagnozować problemów ze środowiskiem.

## 1. Nawigacja i pliki

- `ls -la`: Lista plików (także ukrytych).
- `cd / path`: Zmiana katalogu.
- `cat file.log`: Podgląd zawartości pliku.
- `grep "Error" app.log`: Szukanie błędów w dużych logach.
- `tail -f app.log`: Podgląd logów w czasie rzeczywistym.

## 2. Zarządzanie procesami

Zdarza się, że test Playwright "zawiśnie" i blokuje port. Musisz umieć go zabić:
- `ps aux | grep playwright`: Znalezienie ID procesu.
- `kill -9 <PID>`: Wymuszenie zamknięcia.
- `lsof -i :3000`: Sprawdzenie, co zajmuje port 3000.

## 3. Zmienne środowiskowe (ENV)

To klucz do bezpiecznej automatyzacji.
- `export BASE_URL=https://dev.com`: Ustawienie zmiennej.
- `echo $BASE_URL`: Odczyt.
W Playwright odczytujemy je przez `process.env.BASE_URL`.

## 4. Perspektywa Ekspercka: Automatyzacja powtarzalnych zadań
Stwórz prosty skrypt `.sh`, który czyści lokalne raporty, instaluje zależności i uruchamia tylko testy smoke. Zapisz go jako `run-smoke.sh`. To pierwszy krok do bycia inżynierem DevOps.

## Linki
- [Linux Journey (Free Course)](https://linuxjourney.com/)
- [Explainshell.com (Visualizing commands)](https://explainshell.com/)
