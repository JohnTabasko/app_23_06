import type { Lesson } from '../../../renderer/types';

export const lesson3_2: Lesson = {
  id: '3.2', moduleId: 3, title: 'Generic Assertions', duration: '60 min',
  description: 'Opanuj uniwersalne matchery: toBe, toEqual, toMatch, toContain, toThrow i wiele więcej',
  order: 2, difficulty: 'beginner',
  tags: ['generic', 'matchers', 'toBe', 'toEqual', 'toMatch', 'toThrow', 'snapshots'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Używać generic matchers do weryfikacji danych poza DOM
- Rozróżniać toBe(), toEqual() i toStrictEqual()
- Testować stringi, tablice i obiekty
- Obsługiwać błędy z toThrow()
- Tworzyć własne custom matchers`,
    theory: `# 3.2: Generic Assertions

## Web-first vs Generic – kiedy co?

| Użyj Web-First (expect z lokatorem) | Użyj Generic (expect z wartością) |
|--------------------------------------|-----------------------------------|
| Sprawdzanie elementów DOM | API responses |
| Tekst, atrybuty, CSS elementów | Zmienne, dane testowe |
| Widoczność, stan elementów | Stringi, liczby, obiekty |
| URL, tytuł strony | Konfiguracja, logika biznesowa |

## Equality Matchers

\`\`\`typescript
// toBe() – === (strict equality, referencje)
expect(5).toBe(5);                    // ✅
expect('hello').toBe('hello');        // ✅
expect({ a: 1 }).toBe({ a: 1 });    // ❌ FAIL – różne referencje!

// toEqual() – deep equality (rekurencyjne porównanie)
expect({ a: 1 }).toEqual({ a: 1 }); // ✅
expect([1, 2, 3]).toEqual([1, 2, 3]); // ✅

// toStrictEqual() – jak toEqual + sprawdza undefined properties + typy
expect({ a: undefined }).toEqual({});         // ✅ przechodzi
expect({ a: undefined }).toStrictEqual({});   // ❌ FAIL
\`\`\`

## Truthiness

\`\`\`typescript
expect(true).toBeTruthy();
expect(1).toBeTruthy();
expect('text').toBeTruthy();
expect(false).toBeFalsy();
expect(0).toBeFalsy();
expect('').toBeFalsy();
expect(null).toBeNull();
expect(undefined).toBeUndefined();
expect('test').toBeDefined();
expect(NaN).toBeNaN();
\`\`\`

## Comparison Matchers

\`\`\`typescript
expect(10).toBeGreaterThan(5);
expect(10).toBeGreaterThanOrEqual(10);
expect(5).toBeLessThan(10);
expect(5).toBeLessThanOrEqual(5);

// Floating point – unikaj toBe()!
expect(0.1 + 0.2).toBeCloseTo(0.3, 5);  // ✅ (5 miejsc po przecinku)
expect(0.1 + 0.2).toBe(0.3);            // ❌ FAIL (0.30000000000000004)
\`\`\`

## String Matchers

\`\`\`typescript
expect('Hello World').toContain('World');
expect('Hello World').toMatch(/world/i);
expect('Hello World').toMatch(/^Hello/);       // zaczyna się
expect('Hello World').toMatch(/World$/);       // kończy się
expect('Hello').toHaveLength(5);
\`\`\`

## Array/Iterable Matchers

\`\`\`typescript
expect([1, 2, 3]).toContain(2);
expect([1, 2, 3]).toHaveLength(3);
expect([1, 2, 3]).toEqual([1, 2, 3]);

// Obiekty w tablicy
expect([{ id: 1 }, { id: 2 }]).toContainEqual({ id: 1 });

// Array-like objects
expect('hello').toHaveLength(5);
\`\`\`

## Object Matchers

\`\`\`typescript
const user = { name: 'Jan', age: 30, email: 'jan@test.pl', settings: { theme: 'dark' } };

expect(user).toHaveProperty('name');
expect(user).toHaveProperty('name', 'Jan');
expect(user).toHaveProperty('settings.theme', 'dark');  // nested!

// Partial match – sprawdź tylko wybrane pola
expect(user).toMatchObject({ name: 'Jan', age: 30 });
\`\`\`

## Error Matchers

\`\`\`typescript
const throwError = () => { throw new Error('Coś poszło nie tak'); };

expect(throwError).toThrow();
expect(throwError).toThrow('Coś poszło nie tak');
expect(throwError).toThrow(/poszło/);

// Konkretny typ błędu
expect(() => JSON.parse('invalid')).toThrow(SyntaxError);
\`\`\`

## Promise Matchers

\`\`\`typescript
// resolves – sprawdza wartość po rozwiązaniu
await expect(Promise.resolve('ok')).resolves.toBe('ok');

// rejects – sprawdza błąd
await expect(Promise.reject(new Error('fail'))).rejects.toThrow('fail');

// Z async/await
const result = await fetchData();
expect(result).toEqual({ status: 'ok' });
\`\`\`

## Custom Matchers

\`\`\`typescript
expect.extend({
  toBeValidEmail(received: string) {
    const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    const pass = regex.test(received);
    return {
      pass,
      message: () => pass
        ? \`Expected \${received} not to be a valid email\`
        : \`Expected \${received} to be a valid email\`,
    };
  },
});

// Użycie
expect('test@example.com').toBeValidEmail();   // ✅
expect('invalid').toBeValidEmail();            // ❌
\`\`\`

## Snapshot Testing

\`\`\`typescript
// Zapisuje snapshot przy pierwszym uruchomieniu, porównuje przy kolejnych
expect(data).toMatchSnapshot('user-data');

// Inline snapshot (zapisany w kodzie)
expect(result).toMatchInlineSnapshot(\`{"name": "Jan"}\`);
\`\`\``,
    codeExamples: [
      `import { test, expect } from '@playwright/test';
test('generic assertions w API response', async ({ request }) => {
  const resp = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(resp.status()).toBe(200);
  const user = await resp.json();
  // Object assertions
  expect(user).toHaveProperty('id', 1);
  expect(user).toHaveProperty('name');
  expect(user).toMatchObject({ id: 1, username: 'Bret' });
  expect(user.email).toMatch(/@/);
  // Array assertion
  expect(user.address).toHaveProperty('city');
});`,
      `// Custom matcher
expect.extend({
  toBeWithinRange(received: number, min: number, max: number) {
    const pass = received >= min && received <= max;
    return {
      pass,
      message: () => pass
        ? \`Expected \${received} NOT to be within range \${min}-\${max}\`
        : \`Expected \${received} to be within range \${min}-\${max}\`,
    };
  },
});
test('custom matcher', () => {
  expect(50).toBeWithinRange(0, 100);
});`,
    ],
    exercises: [
      { id: 'ex-3.2-1', title: 'toBe vs toEqual vs toStrictEqual', description: 'Porównaj obiekty, tablice i undefined properties.' },
      { id: 'ex-3.2-2', title: 'String matchers', description: 'Użyj toContain, toMatch z regex i toHaveLength.' },
      { id: 'ex-3.2-3', title: 'Array assertions', description: 'Sprawdź zawartość tablicy, długość i toContainEqual dla obiektów.' },
      { id: 'ex-3.2-4', title: 'toMatchObject i toHaveProperty', description: 'Sprawdź częściowe dopasowanie obiektu i nested properties.' },
      { id: 'ex-3.2-5', title: 'Custom matcher', description: 'Stwórz własny matcher (np. toBeValidEmail, toBeWithinRange).' },
    ],
    quiz: [
      { id: 'q3.2-1', question: 'Jaka jest różnica między toBe() a toEqual()?', options: ['To samo', 'toBe porównuje referencje (===), toEqual robi deep equality', 'toEqual nie istnieje', 'toBe jest szybsze'], correctAnswer: 1 },
      { id: 'q3.2-2', question: 'Kiedy użyć toStrictEqual() zamiast toEqual()?', options: ['Nigdy', 'Gdy zależy Ci na undefined properties i ścisłej zgodności typów', 'Zawsze', 'Tylko dla stringów'], correctAnswer: 1 },
      { id: 'q3.2-3', question: 'Co robi toBeCloseTo()?', options: ['Nic', 'Porównuje liczby zmiennoprzecinkowe z tolerancją', 'Zaokrągla liczby', 'Sprawdza odległość'], correctAnswer: 1 },
      { id: 'q3.2-4', question: 'Co robi toContainEqual()?', options: ['Szuka stringu', 'Sprawdza czy tablica zawiera obiekt (deep equality)', 'Porównuje referencje', 'Nie istnieje'], correctAnswer: 1 },
      { id: 'q3.2-5', question: 'Co to jest toMatchObject()?', options: ['Nic', 'Partial match – sprawdza czy obiekt zawiera podane właściwości', 'Pełne porównanie', 'Porównanie stringów'], correctAnswer: 1 },
      { id: 'q3.2-6', question: 'Kiedy użyć toThrow()?', options: ['Nigdy', 'Gdy testujesz funkcję która powinna rzucić wyjątek', 'Zawsze', 'Tylko dla async'], correctAnswer: 1 },
      { id: 'q3.2-7', question: 'Co robi .resolves modifier?', options: ['Nic', 'Czeka aż Promise się rozwiąże i sprawdza wartość', 'Odrzuca Promise', 'Przerywa test'], correctAnswer: 1 },
      { id: 'q3.2-8', question: 'Jak porównać floating point numbers?', options: ['toBe', 'toBeCloseTo z liczbą miejsc po przecinku', 'toEqual', 'Nie da się'], correctAnswer: 1 },
      { id: 'q3.2-9', question: 'Co robi toHaveProperty("a.b.c")?', options: ['Nic', 'Sprawdza zagnieżdżoną właściwość obiektu', 'Usuwa właściwość', 'Dodaje właściwość'], correctAnswer: 1 },
      { id: 'q3.2-10', question: 'Kiedy użyć generic vs web-first assertions?', options: ['Zawsze generic', 'Generic dla danych/liczb/obiektów, web-first dla DOM/UI', 'Zawsze web-first', 'Obojętnie'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Jest Expect API (Playwright używa tego samego)', url: 'https://jestjs.io/docs/expect' },
      { title: 'Playwright Assertions', url: 'https://playwright.dev/docs/test-assertions' },
    ],
    tipsAndTricks: [
      '💡 toEqual() dla obiektów/tablic, toBe() tylko dla prymitywów.',
      '💡 toBeCloseTo() jest niezbędne dla floating point – 0.1 + 0.2 !== 0.3.',
      '💡 toMatchObject() świetne do API testów – sprawdzasz tylko istotne pola.',
      '💡 .resolves i .rejects czyściej wyrażają intencję niż try/catch.',
    ],
    commonMistakes: [
      { mistake: 'Używanie toBe() dla obiektów', solution: 'toBe() porównuje referencje. Dla obiektów zawsze używaj toEqual() lub toMatchObject().' },
      { mistake: 'toBe(0.3) dla wyniku 0.1 + 0.2', solution: 'Dla floating point używaj toBeCloseTo().' },
    ],
  },
};
