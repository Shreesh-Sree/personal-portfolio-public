// ***********************************************
// Cypress Custom Commands
// ***********************************************
/* eslint-disable @typescript-eslint/no-namespace */

// -- Viewport Commands --
const viewports = {
  desktop_xl: [1920, 1080] as const,
  desktop_lg: [1440, 900] as const,
  desktop_md: [1366, 768] as const,
  tablet_landscape: [1024, 768] as const,
  tablet_portrait: [768, 1024] as const,
  mobile_lg: [430, 932] as const,
  mobile_sm: [375, 667] as const,
};

type ViewportSize = keyof typeof viewports;

Cypress.Commands.add("setViewport", (size: ViewportSize) => {
  const [width, height] = viewports[size];
  cy.viewport(width, height);
});

// -- Navigation Commands --
Cypress.Commands.add("navigateAndWait", (path: string) => {
  cy.visit(path);
  cy.document().its("readyState").should("eq", "complete");
  cy.get("body").should("be.visible");
});

// TypeScript declarations
declare global {
  namespace Cypress {
    interface Chainable {
      setViewport(size: ViewportSize): Chainable<void>;
      navigateAndWait(path: string): Chainable<void>;
    }
  }
}

export {};
