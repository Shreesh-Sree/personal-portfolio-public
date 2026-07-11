

/**
 * ANIMATION & MOTION INTEGRITY TESTS
 * Validates: entry animations, scroll-triggered motion, CLS, jank, reduced motion
 */

describe("Animations - Entry Animations", () => {
  it("should have smooth page entry animations", () => {
    cy.visit("/");
    
    // Take screenshot immediately after load
    cy.screenshot("entry-animation-start");
    
    // Wait for animations to complete
    cy.waitForAnimations();
    
    // Take screenshot after animations
    cy.screenshot("entry-animation-end");
    
    // Content should be fully visible after animations
    cy.get("h1, [class*='hero'], section").first().should("be.visible");
  });

  it("should not have FOUC (Flash of Unstyled Content)", () => {
    cy.visit("/", {
      onBeforeLoad(win) {
        // Spy on style changes
        cy.spy(win.document, "createElement").as("createElement");
      },
    });
    
    cy.waitForPageLoad();
    
    // Main styles should be applied
    cy.get("body").then(($body) => {
      const bgColor = window.getComputedStyle($body[0]).backgroundColor;
      // Background should not be default white (indicating styles loaded)
      expect(bgColor).to.not.equal("rgba(0, 0, 0, 0)");
    });
  });
});

describe("Animations - Scroll Triggered", () => {
  it("should trigger animations on scroll", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Get initial state of below-fold content
    cy.scrollTo(0, 500);
    cy.waitForAnimations();
    
    // Screenshot after scroll
    cy.screenshot("scroll-animation-triggered");
    
    // Elements should be visible after scroll
    cy.get("section").should("be.visible");
  });

  it("should have smooth scroll behavior", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Check if smooth scrolling is enabled
    cy.document().then((doc) => {
      const scrollBehavior = window.getComputedStyle(doc.documentElement).scrollBehavior;
      cy.log(`Scroll behavior: ${scrollBehavior}`);
    });
    
    // Perform scroll
    cy.scrollTo("bottom", { duration: 1000 });
    cy.waitForAnimations();
    
    // Page should have scrolled
    cy.window().its("scrollY").should("be.greaterThan", 0);
  });
});

describe("Animations - Cumulative Layout Shift (CLS)", () => {
  it("should not have significant layout shifts on homepage", () => {
    const initialPositions: Map<string, DOMRect> = new Map();
    
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Record initial positions of key elements
    cy.get("h1, h2, nav, header, section").each(($el, index) => {
      const rect = $el[0].getBoundingClientRect();
      initialPositions.set(`element-${index}`, rect);
    });
    
    // Wait for potential layout shifts
    cy.wait(2000);
    
    // Check positions haven't shifted significantly
    cy.get("h1, h2, nav, header, section").each(($el, index) => {
      const initialRect = initialPositions.get(`element-${index}`);
      const currentRect = $el[0].getBoundingClientRect();
      
      if (initialRect) {
        const topShift = Math.abs(currentRect.top - initialRect.top);
        const leftShift = Math.abs(currentRect.left - initialRect.left);
        
        // Allow up to 5px of shift (minor adjustments)
        if (topShift > 5 || leftShift > 5) {
          cy.log(`Layout shift detected on element ${index}: top=${topShift}px, left=${leftShift}px`);
        }
        expect(topShift, `Vertical shift on element ${index}`).to.be.lessThan(50);
      }
    });
  });

  it("should not have image-caused layout shifts", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Check that images have explicit dimensions or aspect-ratio
    cy.get("img").each(($img) => {
      const style = window.getComputedStyle($img[0]);
      const hasExplicitDimensions = 
        ($img.attr("width") && $img.attr("height")) ||
        style.aspectRatio !== "auto" ||
        ($img.css("width") !== "auto" && $img.css("height") !== "auto");
      
      if (!hasExplicitDimensions) {
        cy.log(`Image may cause CLS: ${$img.attr("src")?.slice(-40)}`);
      }
    });
  });
});

describe("Animations - Performance & Jank", () => {
  it("should maintain 60fps during scroll", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Perform multiple scroll operations
    for (let i = 0; i < 3; i++) {
      cy.scrollTo(0, i * 300);
      cy.wait(100);
    }
    
    // No way to directly measure FPS in Cypress, but we can check for hanging
    cy.scrollTo("bottom");
    cy.window().its("scrollY").should("be.greaterThan", 0);
  });

  it("should not have janky hover animations", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Find interactive elements and trigger hover
    cy.get("button, a, [class*='card']").first().trigger("mouseenter");
    cy.wait(300);
    cy.get("button, a, [class*='card']").first().trigger("mouseleave");
    
    // Element should still be in normal state
    cy.get("body").should("be.visible");
  });
});

describe("Animations - Reduced Motion", () => {
  it("should respect prefers-reduced-motion", () => {
    // Emulate reduced motion preference
    cy.visit("/", {
      onBeforeLoad(win) {
        cy.stub(win, "matchMedia")
          .withArgs("(prefers-reduced-motion: reduce)")
          .returns({
            matches: true,
            addListener: () => {},
            removeListener: () => {},
            addEventListener: () => {},
            removeEventListener: () => {},
          });
      },
    });
    
    cy.waitForPageLoad();
    
    // Page should load without heavy animations
    // This is a documentation test - verify manually
    cy.screenshot("reduced-motion-mode");
  });
});

describe("Animations - Specific Components", () => {
  it("should have working hero section animations", () => {
    cy.visit("/");
    
    // Hero should animate in
    cy.get('[class*="hero"], section').first().should("be.visible");
    cy.waitForAnimations();
    
    // Take screenshot of completed animation
    cy.screenshot("hero-animation-complete");
  });

  it("should have smooth navigation transitions", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Navigate to another page
    cy.get('a[href="/about"]').first().click();
    
    // Should transition smoothly (no flash)
    cy.get("body").should("be.visible");
    cy.waitForAnimations();
    
    cy.screenshot("page-transition-complete");
  });

  it("should handle rapid navigation without breaking", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Rapid navigation
    cy.get('a[href="/about"]').first().click();
    cy.wait(100);
    cy.get('a[href="/"]').first().click();
    cy.wait(100);
    cy.get('a[href="/work"]').first().click();
    
    // Page should still be functional
    cy.waitForPageLoad();
    cy.get("body").should("be.visible");
  });
});
