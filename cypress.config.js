const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'f3w78n',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
