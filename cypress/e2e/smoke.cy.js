// ***********************************************
// COMPREHENSIVE SMOKE & E2E TESTS
// ***********************************************

describe("1. Smoke Tests - Homepage", () => {
  it("should load homepage", () => {
    cy.visit("/");
    cy.get("body").should("be.visible");
  });

  it("should have document title", () => {
    cy.visit("/");
    cy.title().should("not.be.empty");
  });

  it("should have h1 element", () => {
    cy.visit("/");
    cy.get("h1").should("have.length.at.least", 1);
  });

  it("should have meta viewport", () => {
    cy.visit("/");
    cy.document().get('head meta[name="viewport"]').should("exist");
  });
});

describe("2. Route Tests", () => {
  const routes = [
    { path: "/", name: "Home" },
    { path: "/about", name: "About" },
    { path: "/work", name: "Work" },
    { path: "/thoughts", name: "Thoughts" },
  ];

  routes.forEach(({ path, name }) => {
    it(`should load ${name} page (${path})`, () => {
      cy.visit(path);
      cy.get("body").should("be.visible");
      cy.get("body").invoke("text").should("not.be.empty");
    });
  });
});

describe("3. Network Health", () => {
  it("should return 200 for homepage", () => {
    cy.request("/").its("status").should("eq", 200);
  });

  it("should return 200 for About", () => {
    cy.request("/about").its("status").should("eq", 200);
  });

  it("should return 200 for Work", () => {
    cy.request("/work").its("status").should("eq", 200);
  });

  it("should return 200 for Thoughts", () => {
    cy.request("/thoughts").its("status").should("eq", 200);
  });
});

describe("4. Navigation", () => {
  it("should navigate from home to about", () => {
    cy.visit("/");
    cy.get('a[href="/about"]').first().click();
    cy.url().should("include", "/about");
  });

  it("should navigate from about to work", () => {
    cy.visit("/about");
    cy.get('a[href="/work"]').first().click();
    cy.url().should("include", "/work");
  });

  it("should navigate back to home", () => {
    cy.visit("/work");
    cy.get('a[href="/"]').first().click();
    cy.url().should("eq", Cypress.config().baseUrl + "/");
  });
});

describe("5. Responsive Layout", () => {
  const viewports = [
    { name: "Desktop", width: 1920, height: 1080 },
    { name: "Tablet", width: 768, height: 1024 },
    { name: "Mobile", width: 375, height: 667 },
  ];

  viewports.forEach(({ name, width, height }) => {
    it(`should display correctly on ${name} (${width}x${height})`, () => {
      cy.viewport(width, height);
      cy.visit("/");
      cy.get("body").should("be.visible");
      
      // No horizontal scroll
      cy.window().then((win) => {
        const scrollWidth = win.document.documentElement.scrollWidth;
        const clientWidth = win.document.documentElement.clientWidth;
        expect(scrollWidth).to.be.lte(clientWidth + 5);
      });
    });
  });
});

describe("6. Accessibility Basics", () => {
  it("should have alt text on images", () => {
    cy.visit("/");
    cy.get("img").each(($img) => {
      cy.wrap($img).should("have.attr", "alt");
    });
  });

  it("should have proper heading hierarchy", () => {
    cy.visit("/");
    cy.get("h1").should("have.length.at.least", 1);
  });

  it("should have focusable elements", () => {
    cy.visit("/");
    // Check that links and buttons are focusable
    cy.get("a, button").first().focus();
    cy.focused().should("exist");
  });
});

describe("7. Performance", () => {
  it("should load homepage within 5 seconds", () => {
    const startTime = Date.now();
    cy.visit("/");
    cy.get("body").should("be.visible").then(() => {
      const loadTime = Date.now() - startTime;
      expect(loadTime).to.be.lessThan(5000);
    });
  });
});
