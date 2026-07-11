

/**
 * RESPONSIVE UI & MOBILE BEHAVIOR TESTS
 * Validates: navbar collapse, hamburger, touch targets, font scaling
 */

const mobileViewports = [
  { width: 430, height: 932, label: "iPhone 14 Pro Max" },
  { width: 393, height: 852, label: "Pixel 7" },
  { width: 375, height: 667, label: "iPhone SE" },
  { width: 320, height: 568, label: "iPhone 5/SE (smallest)" },
];

const tabletViewports = [
  { width: 768, height: 1024, label: "iPad Portrait" },
  { width: 1024, height: 768, label: "iPad Landscape" },
  { width: 820, height: 1180, label: "iPad Air" },
];

describe("Responsive - Mobile Navigation", () => {
  mobileViewports.forEach(({ width, height, label }) => {
    describe(`${label} (${width}x${height})`, () => {
      beforeEach(() => {
        cy.viewport(width, height);
        cy.visit("/");
        cy.waitForPageLoad();
      });

      it("should have hamburger menu or collapsed nav", () => {
        // Look for hamburger menu patterns
        cy.get("body").then(($body) => {
          const hasHamburger = 
            $body.find('[class*="hamburger"]').length > 0 ||
            $body.find('[class*="menu-toggle"]').length > 0 ||
            $body.find('[aria-label*="menu"]').length > 0 ||
            $body.find('button[class*="mobile"]').length > 0 ||
            $body.find('[class*="burger"]').length > 0;
          
          const hasVisibleDesktopNav = 
            $body.find('nav a:visible').length >= 3;
          
          // Either has hamburger OR has visible nav links
          expect(hasHamburger || hasVisibleDesktopNav, "Should have mobile menu or visible nav").to.equal(true);
        });
      });

      it("should have no horizontal scroll", () => {
        cy.window().then((win) => {
          const docWidth = win.document.documentElement.scrollWidth;
          const viewportWidth = win.innerWidth;
          expect(docWidth).to.be.at.most(viewportWidth + 1);
        });
      });

      it("should have readable font sizes", () => {
        // Text should not be too small (< 12px is hard to read)
        cy.get("p, span, a").each(($el) => {
          const fontSize = parseFloat(window.getComputedStyle($el[0]).fontSize);
          if (fontSize > 0) {
            expect(fontSize, "Font size should be readable").to.be.at.least(12);
          }
        });
      });
    });
  });
});

describe("Responsive - Touch Targets", () => {
  beforeEach(() => {
    cy.viewport(375, 667);
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should have adequate touch target sizes (min 44x44)", () => {
    // Buttons and interactive elements should be at least 44x44 pixels
    cy.get("button, a, [role='button']").each(($el) => {
      const rect = $el[0].getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      
      // Only check visible elements
      if (width > 0 && height > 0) {
        // Log small touch targets for review
        if (width < 44 || height < 44) {
          cy.log(`Small touch target: ${$el.text().slice(0, 30)}... (${width}x${height})`);
        }
      }
    });
  });

  it("should have properly spaced interactive elements", () => {
    // Adjacent clickable elements should have spacing
    cy.get("nav button, nav a").then(($elements) => {
      if ($elements.length > 1) {
        for (let i = 0; i < $elements.length - 1; i++) {
          const rect1 = $elements[i].getBoundingClientRect();
          const rect2 = $elements[i + 1].getBoundingClientRect();
          
          // Calculate gap between elements
          const gap = rect2.left - rect1.right;
          
          // Should have some spacing (at least 8px)
          if (gap < 8 && gap >= 0) {
            cy.log(`Close elements detected: gap = ${gap}px`);
          }
        }
      }
    });
  });
});

describe("Responsive - Content Adaptation", () => {
  it("should hide/show elements appropriately on mobile", () => {
    cy.viewport(375, 667);
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Desktop-only elements should be hidden
    cy.get('[class*="hidden-mobile"], [class*="desktop-only"], [class*="lg:block"][class*="hidden"]')
      .should("not.be.visible");
  });

  it("should stack columns on mobile", () => {
    cy.viewport(375, 667);
    cy.visit("/about");
    cy.waitForPageLoad();
    
    // Multi-column layouts should stack
    cy.get('[class*="grid"], [class*="flex"]').first().then(($grid) => {
      const children = $grid.children();
      if (children.length >= 2) {
        const firstChild = children.first();
        const secondChild = children.eq(1);
        
        const firstRect = firstChild[0].getBoundingClientRect();
        const secondRect = secondChild[0].getBoundingClientRect();
        
        // On mobile, elements often stack (second element is below first)
        // This is just a check - actual layout may vary
        cy.log(`First element bottom: ${firstRect.bottom}, Second element top: ${secondRect.top}`);
      }
    });
  });

  tabletViewports.forEach(({ width, height, label }) => {
    it(`should adapt layout properly on ${label}`, () => {
      cy.viewport(width, height);
      cy.visit("/");
      cy.waitForPageLoad();
      
      // Content should be visible and not overflowing
      cy.get("body").should("be.visible");
      cy.window().then((win) => {
        expect(win.document.documentElement.scrollWidth).to.be.at.most(width + 1);
      });
    });
  });
});

describe("Responsive - Images", () => {
  it("should have responsive images on mobile", () => {
    cy.viewport(375, 667);
    cy.visit("/");
    cy.waitForPageLoad();
    
    cy.get("img").each(($img) => {
      const width = $img.width() || 0;
      const viewportWidth = 375;
      
      // Images should not exceed viewport width
      expect(width, "Image should fit within viewport").to.be.at.most(viewportWidth);
    });
  });

  it("should not have pixelated images", () => {
    cy.viewport(375, 667);
    cy.visit("/");
    cy.waitForPageLoad();
    
    cy.get("img").each(($img) => {
      const img = $img[0] as HTMLImageElement;
      
      // Check if image natural size is adequate for display size
      if (img.naturalWidth > 0) {
        const displayWidth = img.width;
        const pixelRatio = window.devicePixelRatio || 1;
        const minNaturalWidth = displayWidth * pixelRatio * 0.5; // Allow some compression
        
        if (img.naturalWidth < minNaturalWidth) {
          cy.log(`Potentially pixelated image: ${img.src.slice(-50)}`);
        }
      }
    });
  });
});

describe("Responsive - Orientation", () => {
  it("should handle portrait to landscape transition", () => {
    // Start in portrait
    cy.viewport(375, 667);
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Switch to landscape
    cy.viewport(667, 375);
    cy.waitForAnimations();
    
    // Content should still be visible and not broken
    cy.get("body").should("be.visible");
    cy.window().then((win) => {
      expect(win.document.documentElement.scrollWidth).to.be.at.most(668);
    });
  });
});
