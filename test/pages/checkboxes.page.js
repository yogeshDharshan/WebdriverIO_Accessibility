import BasePage from '../base/base.page.js';

// The page at /checkboxes. It has two checkboxes and nothing else.
class CheckboxesPage extends BasePage {

    get path () {
        return '/checkboxes';
    }

    // Tick or untick a checkbox. The first one is number 0.
    async tickBox (number) {
        await this.click($$('input[type="checkbox"]')[number]);
    }

    // Is that checkbox ticked?
    async isTicked (number) {
        return $$('input[type="checkbox"]')[number].isSelected();
    }
}

export default new CheckboxesPage();
