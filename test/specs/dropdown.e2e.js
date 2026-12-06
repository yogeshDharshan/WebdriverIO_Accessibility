import { expect } from '@wdio/globals';
import DropdownPage from '../pages/dropdown.page.js';

describe('Accessibility - Dropdown page', () => {

    it('should find the missing name on the dropdown', async () => {

        // 1. Open the page
        await DropdownPage.open();

        // 2. Use the page
        await DropdownPage.chooseOption('Option 1');
        await expect(await DropdownPage.getChosenOption()).toBe('Option 1');

        // 3. Scan it with axe
        const results = await DropdownPage.scan();
        DropdownPage.printViolations(results);

        // 4. Check what axe found.
        // Nothing tells a screen reader what this dropdown is for.
        const brokenRules = results.violations.map((violation) => violation.id);
        await expect(brokenRules).toEqual(['select-name']);
    });

});
