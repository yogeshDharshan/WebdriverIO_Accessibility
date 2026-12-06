// Every page object extends this file, so they all get these five actions.
import { createRequire } from 'node:module';

// Load the adapter's CommonJS build. Its ESM build finds axe-core by reading a
// file path out of an error stack, which breaks on Windows. See README.
const AxeBuilder = createRequire(import.meta.url)('@axe-core/webdriverio').default;

export default class BasePage {

    // The URL path of the page. Each page object sets its own.
    get path () {
        return '/';
    }

    // Open this page. baseUrl from wdio.conf.js goes in front of the path.
    async open () {
        await browser.url(this.path);
    }

    // Click something, once it is visible on screen.
    async click (element) {
        await element.waitForDisplayed();
        await element.click();
    }

    // Type into a field, once it is visible on screen.
    // Clear it first, or the new text is added to the old text.
    async setValue (element, value) {
        await element.waitForDisplayed();
        await element.clearValue();
        await element.setValue(value);
    }

    // Scan this page with axe and return what it found.
    // color-contrast is off because it reports on the demo site's colours.
    async scan () {
        return new AxeBuilder({ client: browser })
            .withTags(['wcag2a', 'wcag2aa'])
            .disableRules(['color-contrast'])
            .analyze();
    }

    // Print what axe found, so you can read the problems in the console.
    printViolations (results) {
        console.log(`\n  Problems found: ${results.violations.length}`);

        for (const violation of results.violations) {
            console.log(`\n  Rule:  ${violation.id} (${violation.impact})`);
            console.log(`  Issue: ${violation.help}`);
            console.log(`  Help:  ${violation.helpUrl}`);

            for (const node of violation.nodes) {
                console.log(`  On:    ${node.target.join(', ')}`);
            }
        }

        console.log('');
    }
}
