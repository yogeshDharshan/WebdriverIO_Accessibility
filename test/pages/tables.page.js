import BasePage from '../base/base.page.js';

// The page at /tables. It has two tables; the first one can be sorted
// by clicking a column heading.
class TablesPage extends BasePage {

    get path () {
        return '/tables';
    }

    // Sort the first table by a column, using the heading text.
    async sortBy (headingText) {
        await this.click($('#table1').$(`th*=${headingText}`));
    }

    // Read one column of the first table, top to bottom. First column is 1.
    async getColumn (columnNumber) {
        return $$(`#table1 tbody tr td:nth-child(${columnNumber})`).map(
            (cell) => cell.getText()
        );
    }
}

export default new TablesPage();
