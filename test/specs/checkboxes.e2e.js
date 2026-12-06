import { expect } from '@wdio/globals';
import CheckboxesPage from '../pages/checkboxes.page.js';

describe('Accessibility - Checkboxes page', () => {

    it('should find the missing label on the checkboxes', async () => {

        // 1. Open the page
        await CheckboxesPage.open();

        // 2. Use the page
        await CheckboxesPage.tickBox(0);
        await expect(await CheckboxesPage.isTicked(0)).toBe(true);

        // 3. Scan it with axe
        const results = await CheckboxesPage.scan();
        CheckboxesPage.printViolations(results);

        // 4. Check what axe found.
        // These checkboxes have no labels, so axe always finds that one rule.
        const brokenRules = results.violations.map((violation) => violation.id);
        await expect(brokenRules).toEqual(['label']);
    });

});
