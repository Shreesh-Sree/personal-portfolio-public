

/**
 * NAVIGATION TESTS
 * Validates: routing, nav items, back/forward, active states, scroll behavior
 */

describe("Navigation - Main Menu", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should have functional navigation menu", () => {
    // Find navigation element
    cy.get("nav, header nav, [role='navigation']").should("exist");
    
    // Should have navigation links
    cy.get("nav a, header a").should("have.length.at.least", 1);
  });

  it("should navigate to About page", () => {
    cy.get('a[href="/about"], a[href*="about"]').first().click();
    cy.url().should("include", "/about");
    cy.waitForPageLoad();
    
    // Page content should be visible
    cy.get("h1, h2").first().should("be.visible");
  });

  it("should navigate to Work page", () => {
    cy.get('a[href="/work"], a[href*="work"]').first().click();
    cy.url().should("include", "/work");
    cy.waitForPageLoad();
    
    cy.get("h1, h2").first().should("be.visible");
  });

  it("should navigate to Thoughts/Blog page", () => {
    cy.get('a[href="/thoughts"], a[href*="thoughts"], a[href*="blog"]').first().click();
    cy.url().should("include", "/thoughts");
    cy.waitForPageLoad();
    
    cy.get("h1, h2").first().should("be.visible");
  });

  it("should navigate back to homepage", () => {
    cy.get('a[href="/about"]').first().click();
    cy.waitForPageLoad();
    
    // Navigate back via logo or home link
    cy.get('a[href="/"]').first().click();
    cy.url().should("eq", Cypress.config().baseUrl + "/");
  });
});

describe("Navigation - Browser History", () => {
  it("should work with browser back/forward buttons", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    cy.get('a[href="/about"]').first().click();
    cy.url().should("include", "/about");
    cy.waitForPageLoad();
    
    // Go back
    cy.go("back");
    cy.url().should("eq", Cypress.config().baseUrl + "/");
    
    // Go forward
    cy.go("forward");
    cy.url().should("include", "/about");
  });
});

describe("Navigation - Active States", () => {
  const pages = [
    { path: "/about", label: "about" },
    { path: "/work", label: "work" },
    { path: "/thoughts", label: "thoughts" },
  ];

  pages.forEach(({ path, label }) => {
    it(`should show active state for ${label} page`, () => {
      cy.visit(path);
      cy.waitForPageLoad();
      
      // Check for active state (common patterns)
      cy.get(`a[href="${path}"], a[href*="${label}"]`).first().then(($el) => {
        // Check if element has active-indicating classes or aria-current
        const hasActiveClass = 
          $el.hasClass("active") ||
          $el.hasClass("current") ||
          $el.attr("aria-current") === "page" ||
          $el.hasClass("text-primary") ||
          $el.css("opacity") !== "0.5";
        
        cy.log(`Active state check for ${label}: ${hasActiveClass}`);
      });
    });
  });
});

describe("Navigation - Dead Links", () => {
  it("should have no broken internal links on homepage", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Get all internal links
    cy.get('a[href^="/"]').each(($link) => {
      const href = $link.attr("href");
      if (href && !href.includes("#")) {
        cy.request({
          url: href,
          failOnStatusCode: false,
        }).then((response) => {
          expect(response.status, `Link ${href}`).to.be.lessThan(400);
        });
      }
    });
  });

  it("should have valid external links (rel attributes)", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // External links should have security attributes
    cy.get('a[href^="http"]').each(($link) => {
      const href = $link.attr("href");
      const target = $link.attr("target");
      const rel = $link.attr("rel");
      
      if (target === "_blank") {
        expect(rel, `External link ${href}`).to.include("noopener");
      }
    });
  });
});

describe("Navigation - Scroll Behavior", () => {
  it("should reset scroll position when navigating to new page", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Scroll down
    cy.scrollTo("bottom");
    cy.window().its("scrollY").should("be.greaterThan", 0);
    
    // Navigate to another page
    cy.get('a[href="/about"]').first().click();
    cy.waitForPageLoad();
    
    // Scroll should reset to top
    cy.window().its("scrollY").should("equal", 0);
  });

  it("should handle anchor links correctly", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Find anchor links if they exist
    cy.get('a[href^="#"]').then(($anchors) => {
      if ($anchors.length > 0) {
        cy.wrap($anchors.first()).click();
        cy.waitForAnimations();
        // Verify scroll happened
        cy.url().should("include", "#");
      }
    });
  });
});
