import { expect } from '@wdio/globals';
import TablesPage from '../pages/tables.page.js';

describe('Accessibility - Tables page', () => {

    it('should have no problems after sorting a column', async () => {

        // 1. Open the page
        await TablesPage.open();

        // 2. Use the page
        await TablesPage.sortBy('Last Name');

        const lastNames = await TablesPage.getColumn(1);
        await expect(lastNames).toEqual([...lastNames].sort());

        // 3. Scan it with axe
        const results = await TablesPage.scan();

        // 4. Check what axe found
        await expect(results.violations).toEqual([]);
    });

});
