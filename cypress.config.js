const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'mochawesome reports',
    overwrite: false,
    html: true,
    json: false,
    embeddedScreenshots: true,
    inlineAssets: true,
    charts: true,
    failOnScreenshot: true,
    screenshotOnRunFailure: true,
    video: true,
    reportPageTitle: 'Cypress Inline Reporter',
    // videoOnFailOnly: false

  },

  e2e: {
    // experimentalStudio : true,
    setupNodeEvents(on, config) {
      // implement node event listeners here

      require('cypress-mochawesome-reporter/plugin') (on);
    },
  },
});
