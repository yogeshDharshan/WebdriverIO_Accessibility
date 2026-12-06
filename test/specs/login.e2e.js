import { expect } from '@wdio/globals';
import LoginPage from '../pages/login.page.js';

describe('Accessibility - Login page', () => {

    it('should have no problems on the empty form', async () => {

        // 1. Open the page
        await LoginPage.open();

        // 2. Use the page - nothing to do here, we scan the form as it loads

        // 3. Scan it with axe
        const results = await LoginPage.scan();

        // 4. Check what axe found
        await expect(results.violations).toEqual([]);
    });

    it('should have no problems after logging in', async () => {

        // 1. Open the page
        await LoginPage.open();

        // 2. Use the page, so axe scans the page a real user ends up on
        await LoginPage.login('tomsmith', 'SuperSecretPassword!');
        await expect(await LoginPage.getMessage()).toContain('secure area');

        // 3. Scan it with axe
        const results = await LoginPage.scan();

        // 4. Check what axe found - this is a different page, so scan it too
        await expect(results.violations).toEqual([]);
    });

});
