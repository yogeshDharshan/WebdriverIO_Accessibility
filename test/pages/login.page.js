import BasePage from '../base/base.page.js';

// The page at /login. It has a username field, a password field and a button.
class LoginPage extends BasePage {

    get path () {
        return '/login';
    }

    // Fill in the form and submit it, then wait for the result message.
    async login (username, password) {
        await this.setValue($('#username'), username);
        await this.setValue($('#password'), password);
        await this.click($('button[type="submit"]'));
        await $('#flash').waitForDisplayed();
    }

    // Read the green or red message shown after a login attempt.
    async getMessage () {
        return $('#flash').getText();
    }
}

export default new LoginPage();
