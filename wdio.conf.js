import fs from 'node:fs';

export const config = {

    runner: 'local',
    specs: ['./test/specs/**/*.js'],
    // One browser at a time keeps the console output readable.
    maxInstances: 1,

    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            // Drop --headless=new to watch the tests run.
            args: ['--headless=new', '--disable-gpu', '--window-size=1920,1080']
        }
    }],

    logLevel: 'warn',
    bail: 0,

    // Page objects use paths like '/login', so the site is named once here.
    baseUrl: 'https://the-internet.herokuapp.com',

    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    // These specs load pages from the internet, so a run can fail on the
    // network. One retry separates that from a real accessibility problem.
    specFileRetries: 1,

    framework: 'mocha',
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            // A scan is one command with a huge result. The step and
            // screenshot noise around it is not worth the report size.
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: true
        }]
    ],

    mochaOpts: {
        ui: 'bdd',
        // A scan injects axe-core and walks the whole DOM, so give it room.
        timeout: 60000
    },

    // Start every run with an empty results folder.
    onPrepare: function () {
        fs.rmSync('allure-results', { recursive: true, force: true });
    },

    // @axe-core/webdriverio v4 still calls browser.executeAsync(), which
    // WebdriverIO v10 removed. This puts the old command back on execute().
    before: function () {
        if (typeof browser.executeAsync !== 'function') {
            browser.addCommand('executeAsync', function (script, ...args) {
                const body = typeof script === 'function'
                    ? 'return (' + script.toString() + ').apply(null, arguments);'
                    : script;

                const wrapped = [
                    'var __args = Array.prototype.slice.call(arguments);',
                    'return new Promise(function (resolve, reject) {',
                    '  try {',
                    '    (function () {',
                    body,
                    '    }).apply(null, __args.concat([resolve]));',
                    '  } catch (err) { reject(err && err.message ? err.message : String(err)); }',
                    '});'
                ].join('\n');

                return this.execute(wrapped, ...args);
            });
        }
    },

    onComplete: function () {
        console.log('');
        console.log('  Allure report: npm run allure');
        console.log('');
    }

};
