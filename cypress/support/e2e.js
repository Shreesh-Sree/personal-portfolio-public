// ***********************************************************
// Cypress E2E Support File - Custom Commands
// ***********************************************************


// Import cypress-axe for accessibility testing
require("cypress-axe");

// Custom command to wait for page to be fully loaded
Cypress.Commands.add("waitForPageLoad", () => {
  cy.document().its("readyState").should("eq", "complete");
  cy.get("body").should("be.visible");
});

// Custom command to wait for animations to settle
Cypress.Commands.add("waitForAnimations", () => {
  cy.wait(1000);
});

// Custom command to intercept network errors
Cypress.Commands.add("interceptNetworkErrors", () => {
  cy.intercept("**/*", (req) => {
    req.on("response", (res) => {
      if (res.statusCode >= 400) {
        cy.task("log", `Network Error: ${req.url} - ${res.statusCode}`);
      }
    });
  });
});

// Custom command to navigate and wait
Cypress.Commands.add("navigateAndWait", (path) => {
  cy.visit(path);
  cy.waitForPageLoad();
});

// Custom command to set viewport
const viewports = {
  desktop_xl: [1920, 1080],
  desktop_lg: [1440, 900],
  desktop_md: [1366, 768],
  tablet_landscape: [1024, 768],
  tablet_portrait: [768, 1024],
  mobile_lg: [430, 932],
  mobile_sm: [375, 667],
};

Cypress.Commands.add("setViewport", (size) => {
  const dims = viewports[size] || [1366, 768];
  cy.viewport(dims[0], dims[1]);
});
