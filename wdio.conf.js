export const config = {
    //
    // ====================
    // Runner Configuration
    // ====================
    runner: 'local',

    //
    // ==================
    // Specify Test Files
    // ==================
    specs: [
        './test/specs/**/*.js'   // your test folder
    ],

    //
    // ============ 
    // Capabilities
    // ============ 
    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
    'appium:deviceName': 'R3CW30K16XK',          // your actual device ID
    'appium:platformVersion': '16',              // Android version
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'com.qdelo',            // Qdelo package
    'appium:appActivity': 'com.qdelo.MainActivity', // Correct main activity
    'appium:noReset': true                          // don't reinstall app every time
    }],

    //c
    // ===================
    // Test Configurations
    // ===================
    logLevel: 'info',
    bail: 0,
    baseUrl: '',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    //
    // ==================
    // Services
    // ==================
    services: [
        ['appium', {
            command: 'appium',
            args: {
                relaxedSecurity: true
            }
        }]
    ],

    //
    // ============
    // Framework
    // ============
    framework: 'mocha',

    //
    // ============
    // Reporters
    // ============
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
        }],
    ],

    //
    // ============
    // Mocha Options
    // ============
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    //
    // ============
    // Hooks
    // ============
    before: async function (capabilities, specs) {
        console.log(`✅ Running test on device: ${capabilities['appium:deviceName']}`);
    },

    // 📸 Take screenshot on failure
    afterTest: async function (test, context, { error }) {
        if (error) {
            console.log('❌ Test failed! Taking screenshot...');
            await browser.takeScreenshot();
        }
    },
};
