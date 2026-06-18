import type { Lesson } from "../../../renderer/types";
export const lesson14_2: Lesson = {
  id: "14.2", moduleId: 14, title: "Accessibility Testing Complete", duration: "120 min",
  description: "WCAG 2.2, axe-core, keyboard nav, ARIA, color contrast, semantic HTML, screen readers", order: 2, difficulty: "advanced",
  tags: ["accessibility","WCAG","axe-core","ARIA","keyboard","color-contrast"],
  content: {
    objective: `Po lekcji: setup axe-core, WCAG compliance, keyboard navigation, ARIA, color contrast, screen reader testing.`,
    theory: `# 14.2: Accessibility Testing Complete

## WCAG 2.2 — POUR principles

| Principle | Meaning |
|-----------|---------|
| Perceivable | Users can perceive content
| Operable | Users can operate UI
| Understandable | Content is understandable
| Robust | Works with assistive tech |

## axe-core/playwright setup

\`\`\`typescript
import AxeBuilder from '@axe-core/playwright';

test('accessibility audit', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .include('#main-content')
    .analyze();

  expect(results.violations).toHaveLength(0);

  if (results.violations.length > 0) {
    console.log('Accessibility violations:', JSON.stringify(results.violations, null, 2));
  }
});
\`\`\`

## Keyboard navigation testing

\`\`\`typescript
test('keyboard navigation', async ({ page }) => {
  await page.goto('/');

  // Test Tab navigation
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveAttribute('href', '#main-content');

  // Test skip link
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();

  // Test focus trap in modal
  await page.getByRole('button', { name: 'Open Modal' }).click();
  await page.keyboard.press('Tab'); // first focusable in modal
  await page.keyboard.press('Tab'); // second
  await page.keyboard.press('Tab'); // should loop back to first
  await expect(page.locator('.modal button').first()).toBeFocused();
});
\`\`\`

## ARIA verification

\`\`\`typescript
test('ARIA attributes', async ({ page }) => {
  await page.goto('/');

  // Landmarks
  await expect(page.locator('[role="banner"]')).toBeAttached();
  await expect(page.locator('[role="main"]')).toBeAttached();
  await expect(page.locator('[role="contentinfo"]')).toBeAttached();

  // Heading hierarchy
  await expect(page.locator('h1')).toHaveCount(1); // Only one h1

  // Form labels
  await expect(page.getByLabel('Email')).toBeAttached();
  await expect(page.getByLabel('Password')).toBeAttached();

  // Alt text for images
  const images = page.locator('img');
  const count = await images.count();
  for (let i = 0; i < count; i++) {
    const alt = await images.nth(i).getAttribute('alt');
    expect(alt).toBeTruthy(); // All images must have alt
  }
});
\`\`\`

## Color contrast

\`\`\`typescript
test('color contrast', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2aa'])
    .options({ runOnly: { type: 'rule', values: ['color-contrast'] } })
    .analyze();
  expect(results.violations).toHaveLength(0);
});
\`\`\`

## Dynamic content accessibility

\`\`\`typescript
test('live region announcements', async ({ page }) => {
  await page.goto('/');
  // Trigger dynamic update
  await page.getByRole('button', { name: 'Submit' }).click();
  // Check aria-live region
  await expect(page.locator('[aria-live="polite"]')).toContainText('Form submitted successfully');
  // Or role='status'
  await expect(page.locator('[role="status"]')).toBeVisible();
});
\`\`\``,
    codeExamples: [`import AxeBuilder from '@axe-core/playwright';
test('a11y audit', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a','wcag2aa','wcag21aa'])
    .analyze();
  expect(results.violations).toHaveLength(0);
});`,`// Keyboard nav: Tab + focus check
await page.keyboard.press('Tab');
await expect(page.locator(':focus')).toBeVisible();
// Focus trap in modal
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');
await expect(page.locator('.modal button').first()).toBeFocused();`],
    exercises: [{id:"ex-14-2-1",title:"axe-core",description:"Setup."},{id:"ex-14-2-2",title:"Keyboard nav",description:"Test focus."},{id:"ex-14-2-3",title:"ARIA landmarks",description:"Verify."},{id:"ex-14-2-4",title:"Color contrast",description:"Audit."},{id:"ex-14-2-5",title:"Alt text",description:"Check images."},{id:"ex-14-2-6",title:"Focus trap",description:"Modal test."},{id:"ex-14-2-7",title:"Live regions",description:"Dynamic content."}],
    quiz: [{id:"q14-2-1",question:"WCAG?",options:["Nic","Web Content Accessibility Guidelines","Nowy","Plugin"],correctAnswer:1},{id:"q14-2-2",question:"ARIA?",options:["Nic","Accessible Rich Internet Applications","Nowy","Plugin"],correctAnswer:1},{id:"q14-2-3",question:"axe-core?",options:["Nic","Automatyczne testy a11y","Nowy","Plugin"],correctAnswer:1},{id:"q14-2-4",question:"Focus trap?",options:["Nic","Tab krazy wewnatrz modala","Nowy","Plugin"],correctAnswer:1},{id:"q14-2-5",question:"Color contrast AA?",options:["Nic","4.5:1 for normal text","Nowy","Plugin"],correctAnswer:1}],
    references: [{title:"axe-core/playwright",url:"https://www.npmjs.com/package/@axe-core/playwright"},{title:"WCAG 2.2",url:"https://www.w3.org/TR/WCAG22/"}],
    tipsAndTricks: ["axe-core catches ~57% of a11y issues automatically.","Always combine automated + manual testing.","Keyboard-only testing finds most critical issues."],
    commonMistakes: [{mistake:"Axe only",solution:"Catches 57% -- combine with manual."},{mistake:"No focus management",solution:"Keyboard users stuck."}],
  },
};
