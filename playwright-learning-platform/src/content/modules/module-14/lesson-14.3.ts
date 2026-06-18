import type { Lesson } from "../../../renderer/types";
export const lesson14_3: Lesson = {
  id: "14.3", moduleId: 14, title: "Visual Regression Testing", duration: "90 min",
  description: "toHaveScreenshot, baseline, masking, cross-browser, Percy, Storybook, responsive", order: 3, difficulty: "advanced",
  tags: ["visual-testing","screenshot","baseline","mask","Percy","cross-browser","responsive"],
  content: {
    objective: `Po lekcji: toHaveScreenshot, baseline management, masking, cross-browser, Percy, responsive visual, CI.`,
    theory: `# 14.3: Visual Regression Testing

## toHaveScreenshot() — built-in

\`\`\`typescript
test('visual regression: homepage', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  await expect(page).toHaveScreenshot('homepage.png', {
    fullPage: true,
    maxDiffPixels: 100,
    animations: 'disabled',
    mask: [page.locator('.timestamp'), page.locator('.ad-banner')],
  });
});
\`\`\`

## Baseline management

\`\`\`bash
# Create/update baselines
npx playwright test --update-snapshots

# Update for specific project
npx playwright test --project=chromium --update-snapshots
\`\`\`

## Element-level screenshot

\`\`\`typescript
test('component visual test', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('.product-card').first();
  await expect(card).toHaveScreenshot('product-card.png');
});
\`\`\`

## Masking dynamic content

\`\`\`typescript
await expect(page).toHaveScreenshot('page.png', {
  mask: [
    page.locator('.current-time'),   // dynamic timestamp
    page.locator('.ad-banner'),      // rotating ads
    page.locator('[data-timestamp]'), // any timestamp
  ],
  animations: 'disabled',
  caret: 'hide',
});
\`\`\`

## Cross-browser visual testing

\`\`\`typescript
// playwright.config.ts — separate baselines per browser
projects: [
  { name: 'chromium', use: { browserName: 'chromium' } },
  { name: 'firefox', use: { browserName: 'firefox' } },
  { name: 'webkit', use: { browserName: 'webkit' } },
],
// Screenshoty: homepage-chromium.png, homepage-firefox.png, homepage-webkit.png
\`\`\`

## Percy integration

\`\`\`typescript
import percySnapshot from '@percy/playwright';

test('visual test with Percy', async ({ page }) => {
  await page.goto('/');
  await percySnapshot(page, 'Homepage');
  await percySnapshot(page, 'Homepage - Mobile', { widths: [375] });
});
\`\`\`

## Responsive visual testing

\`\`\`typescript
const viewports = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1920, height: 1080 },
];

for (const vp of viewports) {
  test('visual: ' + vp.name, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('/');
    await expect(page).toHaveScreenshot('homepage-' + vp.name + '.png');
  });
}
\`\`\`

## Handling animations

\`\`\`typescript
// Disable animations globally
await page.addStyleTag({
  content: '*, *::before, *::after { animation: none !important; transition: none !important; }',
});

// Or wait for them to finish
await page.waitForTimeout(1000); // after animation completes

// Or use built-in option
await expect(page).toHaveScreenshot({ animations: 'disabled' });
\`\`\`

## CI integration

\`\`\`yaml
- run: npx playwright test --update-snapshots  # generate baselines
- run: npx playwright test                       # compare
- uses: actions/upload-artifact@v4
  if: failure()
  with: { name: visual-diffs, path: test-results/ }
\`\`\``,
    codeExamples: [`// Visual regression
await page.goto('/');
await page.waitForLoadState('networkidle');
await expect(page).toHaveScreenshot('homepage.png', {
  fullPage: true,
  maxDiffPixels: 100,
  animations: 'disabled',
  mask: [page.locator('.timestamp')],
});`,`// Responsive visual test
const vps = [{w:375,h:812},{w:768,h:1024},{w:1920,h:1080}];
for (const v of vps) {
  await page.setViewportSize({width:v.w,height:v.h});
  await page.goto('/');
  await expect(page).toHaveScreenshot('page-'+v.w+'.png');
}`],
    exercises: [{id:"ex-14-3-1",title:"toHaveScreenshot",description:"Setup."},{id:"ex-14-3-2",title:"Masking",description:"Dynamic content."},{id:"ex-14-3-3",title:"Cross-browser",description:"Per browser baseline."},{id:"ex-14-3-4",title:"Percy",description:"Integrate."},{id:"ex-14-3-5",title:"Responsive",description:"Multiple viewports."},{id:"ex-14-3-6",title:"CI",description:"Diff artifacts."}],
    quiz: [{id:"q14-3-1",question:"Visual regression?",options:["Nic","Porownywanie screenshotow","Nowy","Plugin"],correctAnswer:1},{id:"q14-3-2",question:"Baseline?",options:["Nic","Zatwierdzony wzorzec","Nowy","Plugin"],correctAnswer:1},{id:"q14-3-3",question:"maxDiffPixels?",options:["Nic","Max rozniacych sie pikseli","Nowy","Plugin"],correctAnswer:1},{id:"q14-3-4",question:"Percy?",options:["Nic","Platforma visual review","Nowy","Plugin"],correctAnswer:1},{id:"q14-3-5",question:"Mask option?",options:["Nic","Ignoruj elementy przy porownaniu","Nowy","Plugin"],correctAnswer:1}],
    references: [{title:"Playwright Visual Comparisons",url:"https://playwright.dev/docs/test-snapshots"},{title:"Percy",url:"https://percy.io/"}],
    tipsAndTricks: ["Mask dynamic content (timestamps, ads).","Separate baselines per browser.","animations: disabled for stable screenshots.","--update-snapshots to regenerate baselines."],
    commonMistakes: [{mistake:"No masking",solution:"Flaky visual tests from dynamic content."},{mistake:"Same baseline all browsers",solution:"Firefox renders differently from Chrome."}],
  },
};
