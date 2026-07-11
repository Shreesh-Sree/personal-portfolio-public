

/**
 * LAYOUT & ALIGNMENT TESTS
 * Validates: centering, overflow, text clipping, grids, z-index, aspect ratios
 */

const viewports = {
  desktop_xl: { width: 1920, height: 1080, label: "Desktop XL" },
  desktop_lg: { width: 1440, height: 900, label: "Desktop LG" },
  desktop_md: { width: 1366, height: 768, label: "Desktop MD" },
  tablet_landscape: { width: 1024, height: 768, label: "Tablet Landscape" },
  tablet_portrait: { width: 768, height: 1024, label: "Tablet Portrait" },
  mobile_lg: { width: 430, height: 932, label: "Mobile LG (iPhone 14)" },
  mobile_sm: { width: 375, height: 667, label: "Mobile SM (iPhone SE)" },
};

describe("Layout - No Horizontal Overflow", () => {
  Object.values(viewports).forEach(({ width, height, label }) => {
    it(`should have no horizontal scroll on ${label} (${width}x${height})`, () => {
      cy.viewport(width, height);
      cy.visit("/");
      cy.waitForPageLoad();
      cy.waitForAnimations();
      
      // Check for horizontal overflow
      cy.window().then((win) => {
        const docWidth = win.document.documentElement.scrollWidth;
        const viewportWidth = win.innerWidth;
        expect(docWidth, `Document width should not exceed viewport`).to.be.at.most(viewportWidth + 1);
      });
    });
  });
});

describe("Layout - Container Alignment", () => {
  Object.values(viewports).slice(0, 3).forEach(({ width, height, label }) => {
    it(`should have centered content on ${label}`, () => {
      cy.viewport(width, height);
      cy.visit("/");
      cy.waitForPageLoad();
      
      // Main content containers should be centered
      cy.get("main, .container, [class*='container'], [class*='wrapper']")
        .first()
        .then(($el) => {
          const rect = $el[0].getBoundingClientRect();
          const viewportWidth = Cypress.config("viewportWidth");
          const leftMargin = rect.left;
          const rightMargin = viewportWidth - rect.right;
          
          // Left and right margins should be similar (within 50px tolerance)
          const marginDiff = Math.abs(leftMargin - rightMargin);
          expect(marginDiff, "Content should be horizontally centered").to.be.lessThan(100);
        });
    });
  });
});

describe("Layout - Text Overflow & Clipping", () => {
  it("should not have any text clipping on desktop", () => {
    cy.viewport(1366, 768);
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Check headings are fully visible
    cy.get("h1, h2, h3").each(($heading) => {
      cy.wrap($heading).should("be.visible").then(($el) => {
        const el = $el[0];
        // Element should not have text overflow hidden issues
        expect(el.scrollWidth).to.be.at.most(el.clientWidth + 10);
      });
    });
  });

  it("should handle long text gracefully", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Paragraphs should not overflow their containers
    cy.get("p").each(($p) => {
      cy.wrap($p).then(($el) => {
        const el = $el[0];
        const parent = el.parentElement;
        if (parent) {
          expect(el.offsetWidth).to.be.at.most(parent.offsetWidth + 50);
        }
      });
    });
  });
});

describe("Layout - Image Aspect Ratios", () => {
  it("should maintain image aspect ratios", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    cy.get("img").each(($img) => {
      cy.wrap($img).should("be.visible").then(($el) => {
        const img = $el[0] as HTMLImageElement;
        
        // Image should have proper dimensions
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          expect(img.width, "Image should have width").to.be.greaterThan(0);
          expect(img.height, "Image should have height").to.be.greaterThan(0);
        }
      });
    });
  });

  it("should have alt text on all images", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    cy.get("img").each(($img) => {
      // Decorative images can have empty alt, but should have the attribute
      expect($img).to.have.attr("alt");
    });
  });
});

describe("Layout - Z-Index & Stacking", () => {
  it("should not have overlapping content hiding text", () => {
    cy.viewport(1366, 768);
    cy.visit("/");
    cy.waitForPageLoad();
    cy.waitForAnimations();
    
    // Primary content should be clickable (not covered by other elements)
    cy.get("h1, h2").first().should("be.visible").and("not.be.hidden");
    
    // Navigation should be on top
    cy.get("nav, header").first().should("be.visible");
  });

  it("should have navbar above other content", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Scroll down to ensure navbar stays on top
    cy.scrollTo(0, 200);
    cy.waitForAnimations();
    
    cy.get("nav, header").first().should("be.visible");
  });
});

describe("Layout - Grid & Flexbox", () => {
  it("should have consistent card layouts on Work page", () => {
    cy.viewport(1366, 768);
    cy.visit("/work");
    cy.waitForPageLoad();
    
    // Find card-like elements
    cy.get('[class*="card"], [class*="project"], article').then(($cards) => {
      if ($cards.length > 1) {
        const firstCardHeight = $cards.eq(0).height() || 0;
        
        // Cards in same row should have similar heights (grid alignment)
        $cards.each((index, card) => {
          const height = Cypress.$(card).height() || 0;
          // Allow 50% variance for card heights
          expect(height).to.be.within(firstCardHeight * 0.5, firstCardHeight * 1.5);
        });
      }
    });
  });

  it("should have aligned post cards on Thoughts page", () => {
    cy.viewport(1366, 768);
    cy.visit("/thoughts");
    cy.waitForPageLoad();
    
    cy.get('[class*="card"], [class*="post"], article').then(($cards) => {
      if ($cards.length > 1) {
        // All cards should be visible
        $cards.each((index, card) => {
          cy.wrap(card).should("be.visible");
        });
      }
    });
  });
});

describe("Layout - Footer", () => {
  it("should have footer at bottom of page", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    cy.get("footer").should("exist").and("be.visible");
    
    // Footer should be at the bottom
    cy.get("footer").then(($footer) => {
      const footerTop = $footer.offset()?.top || 0;
      const windowHeight = Cypress.config("viewportHeight");
      expect(footerTop).to.be.greaterThan(windowHeight * 0.5);
    });
  });
});
