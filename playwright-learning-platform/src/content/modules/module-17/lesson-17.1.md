# Strategia jakości i Zarządzanie Ryzykiem

Jako Full Stack Tester nie jesteś "maszyną do pisania testów". Twoim głównym zadaniem jest dostarczanie informacji o ryzyku. Automatyzacja wszystkiego to błąd. Musisz wiedzieć *co* testować i *dlaczego*.

## 1. Co to jest Jakość?

Jakość to nie jest brak błędów. Jakość to stopień, w jakim system spełnia wymagania użytkownika i interesariuszy.
Jako tester musisz brać pod uwagę:
- **Jakość funkcjonalną**: Czy to działa zgodnie z opisem?
- **Jakość niefunkcjonalną**: Czy jest bezpieczne? Czy jest szybkie? Czy kod jest czytelny?

## 2. Testowanie oparte na ryzyku (Risk-Based Testing)

W komercyjnych projektach nigdy nie masz czasu na przetestowanie wszystkiego. 
Obliczaj ryzyko: `Ryzyko = Prawdopodobieństwo błędu * Wpływ na biznes`.
- **Wysokie ryzyko**: Logowanie, Płatności, Rejestracja. (Automatyzujemy najpierw!).
- **Niskie ryzyko**: Literówka w stopce strony, zmiana koloru ikony w ustawieniach profilu.

## 3. Strategia Shift-Left

To fundament pracy w zespołach Agile. 
Zamiast czekać, aż programista skończy kodować (Shift-Right), zacznij wcześniej:
1. Analizuj wymagania, zanim powstanie kod.
2. Projektuj testy na etapie makiet.
3. Pomagaj deweloperom pisać testy jednostkowe.

## 4. Definition of Done (DoD)

Wspólnie z zespołem ustal, co oznacza "zadanie skończone". Profesjonalne DoD zawiera:
- Kod przeszedł Code Review.
- Napisano testy jednostkowe.
- Automatyczne testy E2E przechodzą na CI.
- Dokumentacja została zaktualizowana.

## Perspektywa Ekspercka: Czy Twoje testy dają wartość?
Zadaj sobie pytanie: "Jeśli ten test padnie w nocy, czy zatrzymamy wdrożenie na produkcję?". Jeśli odpowiedź brzmi "nie", to ten test prawdopodobnie nie powinien być częścią suity CI.

## Linki
- [Risk-Based Testing Approach](https://www.guru99.com/risk-based-testing.html)
- [Shift-Left Testing Explained](https://www.browserstack.com/guide/shift-left-testing)
