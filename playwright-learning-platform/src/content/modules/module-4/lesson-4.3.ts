import type { Lesson } from '../../../renderer/types';
export const lesson4_3: Lesson = {
  id: '4.3', moduleId: 4, title: 'Shadow DOM', duration: '75 min',
  description: 'Opanuj piercing Shadow DOM, Web Components, open/closed shadows i slot mechanism',
  order: 3, difficulty: 'intermediate',
  tags: ['shadow-dom', 'web-components', 'piercing', 'slots', 'open-closed'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Pierce'ować Shadow DOM (open i closed)
- Pracować z Web Components (Lit, Stencil, Material)
- Obsługiwać slot mechanism i slotted content
- Testować event propagation w Shadow DOM`,
    theory: `# 4.3: Shadow DOM

## Czym jest Shadow DOM?

Shadow DOM to enkapsulowany DOM wewnątrz elementu – izolowany od głównego DOM. Używany przez Web Components.
\`\`\`html
<custom-button>
  #shadow-root (open)
    <button class="native-btn">Click me</button>
</custom-button>
\`\`\`

## Playwright auto-piercing

Playwright **automatycznie** przechodzi przez Shadow DOM!
\`\`\`typescript
// ✅ Działa – Playwright pierces Shadow DOM automatycznie
await page.locator('custom-button button').click();
await page.getByRole('button', { name: 'Click me' }).click();
await page.getByText('Click me').click();
// Wszystkie powyższe działają bez specjalnych selektorów!
\`\`\`

## Open vs Closed Shadow DOM

\`\`\`typescript
// Open Shadow DOM – dostępny przez element.shadowRoot
// Playwright działa bez problemu

// Closed Shadow DOM – element.shadowRoot === null
// Playwright NADAL działa! Auto-piercing przechodzi przez oba typy.
const closedEl = page.locator('closed-component');
await closedEl.locator('button').click(); // ✅ działa!
\`\`\`

## Nested Shadow DOM

\`\`\`typescript
// Shadow w shadow – Playwright przechodzi przez wszystkie warstwy
await page.locator('parent-component child-component button.deep').click();
// Po prostu łańcuchuj selektory normalnie!
\`\`\`

## Slot mechanism

\`\`\`html
<my-card>
  #shadow-root
    <slot name="header"></slot>
    <slot></slot>  <!-- default slot -->
  <h2 slot="header">Tytuł</h2>
  <p>Default content</p>
</my-card>
\`\`\`
\`\`\`typescript
// Slotted content jest częścią Light DOM – dostępny normalnie
await expect(page.locator('my-card h2')).toHaveText('Tytuł');
await expect(page.locator('my-card p')).toHaveText('Default content');
\`\`\`

## Web Components – popularne biblioteki

\`\`\`typescript
// Lit Element
await page.locator('lit-button').click();

// Material Web Components
await page.locator('md-filled-button').click();
await page.locator('md-checkbox').check();

// Stencil
await page.locator('stencil-component').locator('input').fill('test');

// Salesforce Lightning
await page.locator('lightning-button').click();
\`\`\`

## Event propagation

\`\`\`typescript
// Composed events przechodzą przez Shadow DOM
await page.locator('custom-button').click(); // click event bąbelkuje

// Custom events muszą mieć composed: true
// Sprawdzanie eventu:
const [dialog] = await Promise.all([
  page.waitForEvent('popup'),
  page.locator('custom-component').click(),
]);
\`\`\`

## CSS custom properties

\`\`\`typescript
// Sprawdź style wewnątrz Shadow DOM
await expect(page.locator('custom-button button')).toHaveCSS('color', 'rgb(255,0,0)');

// ::part – stylowanie z zewnątrz
await expect(page.locator('custom-button::part(label)')).toHaveCSS('font-size', '16px');
\`\`\``,
    codeExamples: [
      `test('Shadow DOM auto-piercing', async ({ page }) => {
  await page.setContent(\`
    <custom-button>
      #shadow-root (open)
        <button class="inner-btn">Kliknij mnie</button>
    </custom-button>
  \`);
  // Po prostu użyj normalnych selektorów!
  await page.locator('button.inner-btn').click();
  await page.getByRole('button', { name: 'Kliknij mnie' }).click();
  await page.getByText('Kliknij mnie').click();
});`,
      `test('Nested Shadow DOM', async ({ page }) => {
  // Shadow DOM w Shadow DOM – nadal działa
  await page.locator('outer-component inner-component button').click();
  // Albo użyj Rola
  await page.getByRole('button', { name: /submit/i }).click();
});`,
    ],
    exercises: [
      { id: 'ex-4.3-1', title: 'Pierce open Shadow DOM', description: 'Znajdź i kliknij element wewnątrz open Shadow DOM.' },
      { id: 'ex-4.3-2', title: 'Pierce closed Shadow DOM', description: 'Zweryfikuj że Playwright działa też z closed Shadow DOM.' },
      { id: 'ex-4.3-3', title: 'Nested Shadow DOM', description: 'Przejdź przez 2 poziomy Shadow DOM do elementu.' },
      { id: 'ex-4.3-4', title: 'Material Web Component', description: 'Interakcja z md-checkbox, md-filled-button.' },
      { id: 'ex-4.3-5', title: 'Slot content verification', description: 'Sprawdź zawartość slotted content.' },
    ],
    quiz: [
      { id: 'q4.3-1', question: 'Co to jest Shadow DOM?', options: ['Nowy DOM', 'Enkapsulowany DOM wewnątrz elementu – izolowany od głównego', 'Lżejszy DOM', 'Atrybut HTML'], correctAnswer: 1 },
      { id: 'q4.3-2', question: 'Jaka jest różnica między open a closed shadow?', options: ['To samo', 'Open: shadowRoot dostępny z JS. Closed: shadowRoot === null', 'Closed nie istnieje', 'Open jest wolniejszy'], correctAnswer: 1 },
      { id: 'q4.3-3', question: 'Jak Playwright pierces Shadow DOM?', options: ['Nie pierces', 'Automatycznie – używasz normalnych selektorów', 'Przez specjalne API', 'Tylko przez XPath'], correctAnswer: 1 },
      { id: 'q4.3-4', question: 'Co to jest shadow root?', options: ['Główny element DOM', 'Korzeń Shadow DOM przyczepiony do shadow host', 'Root HTML', 'CSS root'], correctAnswer: 1 },
      { id: 'q4.3-5', question: 'Co to jest slot mechanism?', options: ['Automat do gier', 'Mechanizm projekcji treści z Light DOM do Shadow DOM', 'Nowy element HTML', 'Atrybut CSS'], correctAnswer: 1 },
      { id: 'q4.3-6', question: 'Jak działa event retargeting?', options: ['Nic', 'Eventy z Shadow DOM są retargetowane na shadow host', 'Eventy są blokowane', 'Eventy są duplikowane'], correctAnswer: 1 },
      { id: 'q4.3-7', question: 'Jak testować closed Shadow DOM?', options: ['Nie da się', 'Playwright automatycznie pierces – tak samo jak open', 'Tylko JavaScript', 'Przez DevTools'], correctAnswer: 1 },
      { id: 'q4.3-8', question: 'Co to jest ::part pseudo-element?', options: ['Nic', 'Pozwala na stylowanie elementów wewnątrz Shadow DOM z zewnątrz', 'Część selektora', 'Nowy element'], correctAnswer: 1 },
      { id: 'q4.3-9', question: 'Co to są Web Components?', options: ['Zwykłe elementy HTML', 'Custom elements z enkapsulowanym Shadow DOM', 'React components', 'Angular components'], correctAnswer: 1 },
      { id: 'q4.3-10', question: 'Jak działa CSS encapsulation w Shadow DOM?', options: ['Nie działa', 'Style wewnątrz Shadow DOM nie wyciekają na zewnątrz i odwrotnie', 'Wszystko się łączy', 'Tylko przez !important'], correctAnswer: 1 },
    ],
    references: [
      { title: 'MDN Shadow DOM', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM' },
      { title: 'Playwright & Shadow DOM', url: 'https://playwright.dev/docs/locators#locating-elements-in-shadow-dom' },
    ],
    tipsAndTricks: [
      '💡 Playwright pierces Shadow DOM automatycznie – nie potrzebujesz żadnych specjalnych selektorów.',
      '💡 Zarówno open jak i closed Shadow DOM są obsługiwane bez różnicy.',
      '💡 getByRole() jest szczególnie przydatne dla Web Components.',
      '💡 Slotted content to Light DOM – testuj go normalnymi selektorami.',
    ],
    commonMistakes: [
      { mistake: 'Używanie skomplikowanych CSS do pierce Shadow DOM', solution: 'Nie trzeba! Playwright automatycznie przechodzi przez Shadow DOM.' },
    ],
  },
};
