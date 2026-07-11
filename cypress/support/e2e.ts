// ***********************************************************
// Cypress E2E Support File
// ***********************************************************

import "cypress-axe";
import "./commands";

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

// TypeScript declarations
declare global {
  /* eslint-disable-next-line @typescript-eslint/no-namespace */
  namespace Cypress {
    interface Chainable {
      waitForPageLoad(): Chainable<void>;
      waitForAnimations(): Chainable<void>;
      interceptNetworkErrors(): Chainable<void>;
    }
  }
}

export {};
