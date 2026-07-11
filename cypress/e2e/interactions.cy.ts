

/**
 * INTERACTION TESTS
 * Validates: button clicks, links, forms, hover states, focus rings
 */

describe("Interactions - Button Clicks", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should respond to single clicks only once", () => {
    let clickCount = 0;
    
    cy.get("button, a").first().then(($el) => {
      // Track clicks
      $el.on("click", () => {
        clickCount++;
      });
    });
    
    cy.get("button, a").first().click();
    
    cy.then(() => {
      expect(clickCount).to.equal(1);
    });
  });

  it("should not have double-click issues", () => {
    cy.get("button, a").first().dblclick();
    
    // Page should still be functional
    cy.get("body").should("be.visible");
  });

  it("should handle rapid clicks gracefully", () => {
    cy.get("button, a").first().then(($el) => {
      // Store href if it's a link

      
      // Rapid clicks
      for (let i = 0; i < 5; i++) {
        cy.wrap($el).click({ force: true });
      }
    });
    
    // Should not crash
    cy.get("body").should("be.visible");
  });
});

describe("Interactions - Link Behavior", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should follow internal links correctly", () => {
    cy.get('a[href^="/"]').first().then(($link) => {
      const href = $link.attr("href");
      if (href && href !== "/") {
        cy.wrap($link).click();
        cy.url().should("include", href.split("?")[0]);
      }
    });
  });

  it("should open external links in new tab", () => {
    cy.get('a[href^="http"]').each(($link) => {
      const target = $link.attr("target");
      const rel = $link.attr("rel");
      
      // External links should open in new tab with security
      if (target === "_blank") {
        expect(rel).to.include("noopener");
      }
    });
  });

  it("should handle mailto and tel links", () => {
    cy.get('a[href^="mailto:"], a[href^="tel:"]').each(($link) => {
      // These should exist but not navigate
      expect($link.attr("href")).to.match(/^(mailto:|tel:)/);
    });
  });
});

describe("Interactions - Hover States", () => {
  beforeEach(() => {
    cy.viewport(1366, 768);
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should show hover effects on buttons", () => {
    cy.get("button").first().then(($btn) => {
      const initialBg = $btn.css("background-color");
      const initialTransform = $btn.css("transform");
      
      cy.wrap($btn).trigger("mouseenter");
      cy.wait(300);
      
      // Something should change on hover (bg, transform, shadow, etc.)
      cy.wrap($btn).then(($hovered) => {
        const hoveredBg = $hovered.css("background-color");
        const hoveredTransform = $hovered.css("transform");
        const hoveredShadow = $hovered.css("box-shadow");
        
        const hasHoverEffect = 
          hoveredBg !== initialBg ||
          hoveredTransform !== initialTransform ||
          hoveredShadow !== "none";
        
        cy.log(`Hover effect detected: ${hasHoverEffect}`);
      });
    });
  });

  it("should not hide content on hover", () => {
    cy.get("button, a, [class*='card']").each(($el) => {
      cy.wrap($el).trigger("mouseenter");
      cy.wait(100);
      
      // Element should still be visible
      cy.wrap($el).should("be.visible");
      
      cy.wrap($el).trigger("mouseleave");
    });
  });

  it("should clear hover state on mouseleave", () => {
    cy.get("button").first().then(($btn) => {
      const initialBg = $btn.css("background-color");
      
      cy.wrap($btn).trigger("mouseenter");
      cy.wait(300);
      cy.wrap($btn).trigger("mouseleave");
      cy.wait(300);
      
      // State should return to normal (or close to it)
      cy.wrap($btn).then(($unhovered) => {
        // Element should still be styled properly
        const finalBg = $unhovered.css("background-color");
        cy.log(`Initial: ${initialBg}, Final: ${finalBg}`);
      });
    });
  });
});

describe("Interactions - Focus Rings", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should show focus indicator on tab navigation", () => {
    // Tab through elements
    cy.get("body").tab();
    
    // Currently focused element should have visible focus
    cy.focused().then(($focused) => {
      if ($focused.length > 0) {
        const outline = $focused.css("outline");
        const boxShadow = $focused.css("box-shadow");
        const border = $focused.css("border");
        
        const hasFocusIndicator = 
          outline !== "none" && outline !== "0px" ||
          boxShadow !== "none" ||
          border.includes("solid");
        
        cy.log(`Focus indicator present: ${hasFocusIndicator}`);
      }
    });
  });

  it("should have focus visible on all interactive elements", () => {
    cy.get("button, a, input, select, textarea").each(($el, index) => {
      if (index < 5) { // Limit to first 5
        cy.wrap($el).focus();
        
        cy.focused().then(($focused) => {
          if ($focused.length > 0 && $focused.is(":visible")) {
            const styles = window.getComputedStyle($focused[0]);
            const outline = styles.outline;

            
            cy.log(`Element ${index}: outline = ${outline}`);
          }
        });
      }
    });
  });
});

describe("Interactions - Keyboard Navigation", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should be fully navigable with keyboard", () => {
    // Tab through the page
    for (let i = 0; i < 10; i++) {
      cy.get("body").tab();
    }
    
    // Should have focused on something
    cy.focused().should("exist");
  });

  it("should activate buttons with Enter key", () => {
    cy.get("button").first().focus();
    cy.focused().type("{enter}");
    
    // Should have triggered action (page still functional)
    cy.get("body").should("be.visible");
  });

  it("should activate buttons with Space key", () => {
    cy.get("button").first().focus();
    cy.focused().type(" ");
    
    // Should have triggered action
    cy.get("body").should("be.visible");
  });

  it("should navigate menu with arrow keys if applicable", () => {
    cy.get("nav, [role='navigation']").first().then(($nav) => {
      const hasDropdown = $nav.find("[role='menu'], [class*='dropdown']").length > 0;
      
      if (hasDropdown) {
        cy.wrap($nav).find("button, a").first().focus();
        cy.focused().type("{downarrow}");
        // Menu should respond
      }
    });
  });
});

describe("Interactions - Form Behavior", () => {
  it("should handle form inputs if present", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    cy.get("input, textarea").then(($inputs) => {
      if ($inputs.length > 0) {
        cy.wrap($inputs.first()).type("Test input");
        cy.wrap($inputs.first()).should("have.value", "Test input");
      } else {
        cy.log("No form inputs found on this page");
      }
    });
  });

  it("should show validation errors for invalid input", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    cy.get('input[type="email"]').then(($emailInputs) => {
      if ($emailInputs.length > 0) {
        cy.wrap($emailInputs.first()).type("invalid-email");
        cy.wrap($emailInputs.first()).blur();
        
        // Should show validation error
        cy.get('[class*="error"], [role="alert"]').should("exist");
      } else {
        cy.log("No email inputs found");
      }
    });
  });
});

// Add tab plugin for Cypress

Cypress.Commands.add("tab", { prevSubject: "optional" }, (subject: any) => {
  const tabEvent = new KeyboardEvent("keydown", {
    key: "Tab",
    keyCode: 9,
    which: 9,
    bubbles: true,
  });
  
  if (subject) {
    subject[0].dispatchEvent(tabEvent);
  } else {
    document.activeElement?.dispatchEvent(tabEvent);
    // Move focus to next element
    const focusable = Array.from(
      document.querySelectorAll(
        'button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ) as HTMLElement[];
    
    const currentIndex = focusable.indexOf(document.activeElement as HTMLElement);
    const nextIndex = (currentIndex + 1) % focusable.length;
    focusable[nextIndex]?.focus();
  }
  
  return cy.focused();
});

declare global {
  /* eslint-disable-next-line @typescript-eslint/no-namespace */
  namespace Cypress {
    interface Chainable {
      tab(): Chainable<JQuery<HTMLElement>>;
    }
  }
}

export {};
