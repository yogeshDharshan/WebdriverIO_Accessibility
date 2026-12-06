import BasePage from '../base/base.page.js';

// The page at /dropdown. It has one dropdown list with two options.
class DropdownPage extends BasePage {

    get path () {
        return '/dropdown';
    }

    // Choose an option by the text you can see on screen.
    async chooseOption (optionText) {
        await $('#dropdown').waitForDisplayed();
        await $('#dropdown').selectByVisibleText(optionText);
    }

    // Which option is chosen right now?
    async getChosenOption () {
        const value = await $('#dropdown').getValue();
        return $(`#dropdown option[value="${value}"]`).getText();
    }
}

export default new DropdownPage();
