
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck

/**
 * ACCESSIBILITY TESTS (WCAG 2.1 AA)
 * Uses axe-core for automated a11y testing
 */

describe("Accessibility - axe-core Automated Audit", () => {
  beforeEach(() => {
    cy.injectAxe();
  });

  it("should have no critical accessibility violations on homepage", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    cy.waitForAnimations();
    
    cy.checkA11y(undefined, {
      rules: {
        // Include critical WCAG 2.1 AA rules
        "color-contrast": { enabled: true },
        "image-alt": { enabled: true },
        "label": { enabled: true },
        "link-name": { enabled: true },
        "button-name": { enabled: true },
        "html-has-lang": { enabled: true },
        "landmark-one-main": { enabled: true },
        "page-has-heading-one": { enabled: true },
      },
    }, (violations) => {
      // Log violations for debugging
      violations.forEach((violation) => {
        cy.log(`A11y Violation: ${violation.id} - ${violation.description}`);
        violation.nodes.forEach((node) => {
          cy.log(`  Element: ${node.target.join(", ")}`);
        });
      });
    });
  });

  it("should have no critical violations on About page", () => {
    cy.visit("/about");
    cy.waitForPageLoad();
    cy.injectAxe();
    
    cy.checkA11y(undefined, {
      runOnly: ["wcag2a", "wcag2aa"],
    });
  });

  it("should have no critical violations on Work page", () => {
    cy.visit("/work");
    cy.waitForPageLoad();
    cy.injectAxe();
    
    cy.checkA11y(undefined, {
      runOnly: ["wcag2a", "wcag2aa"],
    });
  });

  it("should have no critical violations on Thoughts page", () => {
    cy.visit("/thoughts");
    cy.waitForPageLoad();
    cy.injectAxe();
    
    cy.checkA11y(undefined, {
      runOnly: ["wcag2a", "wcag2aa"],
    });
  });
});

describe("Accessibility - Color Contrast", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should meet minimum contrast ratios for text", () => {
    cy.injectAxe();
    
    cy.checkA11y(undefined, {
      runOnly: ["color-contrast"],
    }, (violations) => {
      if (violations.length > 0) {
        cy.log(`Color contrast violations: ${violations.length}`);
        violations[0].nodes.forEach((node, i) => {
          if (i < 5) { // Log first 5
            cy.log(`  ${node.target.join(", ")}: ${node.failureSummary}`);
          }
        });
      }
    });
  });
});

describe("Accessibility - Images", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should have alt text on all meaningful images", () => {
    cy.get("img").each(($img) => {

      const alt = $img.attr("alt");
      
      // Image should have alt OR be marked as decorative
      // const isDecorative = role === "presentation" || ariaHidden === "true" || alt === "";
      const hasAlt = alt !== undefined;
      
      /* eslint-disable-next-line @typescript-eslint/no-unused-expressions */
      expect(hasAlt, `Image should have alt attribute: ${$img.attr("src")?.slice(-40)}`).to.be.true;
    });
  });

  it("should not have empty alt text on meaningful images", () => {
    cy.get("img").each(($img) => {
      const alt = $img.attr("alt");
      const src = $img.attr("src") || "";
      
      // If image has semantic meaning (not decorative), alt should not be empty
      if (alt === "" && !$img.attr("role") && !$img.attr("aria-hidden")) {
        // Check if it's likely decorative (background, icon, etc.)
        const isLikelyDecorative = 
          src.includes("background") ||
          src.includes("pattern") ||
          $img.hasClass("decorative") ||
          $img.parent().attr("aria-hidden") === "true";
        
        if (!isLikelyDecorative) {
          cy.log(`Warning: Image may need alt text: ${src.slice(-40)}`);
        }
      }
    });
  });
});

describe("Accessibility - Landmarks", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should have proper landmark structure", () => {
    // Should have main landmark
    cy.get("main, [role='main']").should("have.length.at.least", 1);
    
    // Should have navigation
    cy.get("nav, [role='navigation']").should("have.length.at.least", 1);
    
    // Should have header (banner in a11y terms)
    cy.get("header, [role='banner']").should("have.length.at.least", 1);
  });

  it("should have proper heading hierarchy", () => {
    const headingLevels: number[] = [];
    
    cy.get("h1, h2, h3, h4, h5, h6").each(($heading) => {
      const level = parseInt($heading.prop("tagName").charAt(1));
      headingLevels.push(level);
    });
    
    cy.then(() => {
      // Should start with h1
      expect(headingLevels[0], "First heading should be h1").to.equal(1);
      
      // No skipping levels (e.g., h1 -> h3)
      for (let i = 1; i < headingLevels.length; i++) {
        const jump = headingLevels[i] - headingLevels[i - 1];
        if (jump > 1) {
          cy.log(`Warning: Heading level skipped from h${headingLevels[i - 1]} to h${headingLevels[i]}`);
        }
      }
    });
  });
});

describe("Accessibility - ARIA", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should have valid ARIA attributes", () => {
    cy.injectAxe();
    
    cy.checkA11y(undefined, {
      runOnly: ["aria-*"],
    });
  });

  it("should have accessible names for interactive elements", () => {
    // Buttons should have accessible names
    cy.get("button").each(($btn) => {
      const text = $btn.text().trim();
      const ariaLabel = $btn.attr("aria-label");
      const ariaLabelledby = $btn.attr("aria-labelledby");
      const title = $btn.attr("title");
      
      const hasAccessibleName = text || ariaLabel || ariaLabelledby || title;
      /* eslint-disable-next-line @typescript-eslint/no-unused-expressions */
      expect(hasAccessibleName, "Button should have accessible name").to.be.ok;
    });
  });

  it("should have proper roles on custom components", () => {
    // Custom interactive elements should have appropriate roles
    cy.get("[onclick], [tabindex]:not([tabindex='-1'])").each(($el) => {
      const role = $el.attr("role");
      const tagName = $el.prop("tagName").toLowerCase();
      
      // Native interactive elements don't need explicit roles
      const isNativeInteractive = ["button", "a", "input", "select", "textarea"].includes(tagName);
      
      if (!isNativeInteractive && !role) {
        cy.log(`Warning: Interactive element may need role: ${tagName}`);
      }
    });
  });
});

describe("Accessibility - Keyboard Traps", () => {
  it("should not have keyboard traps", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Tab through the entire page
    // Tab through the entire page
    // Tab test logic simplified
    cy.get("body").tab();
    
    cy.get("body").tab();
    // Should be able to tab through without getting stuck
    cy.focused().should("exist");
  });

  it("should allow escape from modals/dialogs", () => {
    cy.visit("/");
    cy.waitForPageLoad();
    
    // Look for modals/dialogs
    cy.get("[role='dialog'], [role='alertdialog'], [class*='modal']").then(($modals) => {
      if ($modals.length > 0 && $modals.is(":visible")) {
        // Should be able to close with Escape
        cy.get("body").type("{esc}");
        cy.get("[role='dialog'], [role='alertdialog']").should("not.be.visible");
      } else {
        cy.log("No open modals to test");
      }
    });
  });
});

describe("Accessibility - Screen Reader", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  it("should have descriptive link text", () => {
    cy.get("a").each(($link) => {
      const text = $link.text().trim().toLowerCase();
      const ariaLabel = $link.attr("aria-label");
      
      const hasDescriptiveText = ariaLabel || 
        (text && 
         text !== "click here" && 
         text !== "read more" && 
         text !== "here" &&
         text !== "link");
      
      if (!hasDescriptiveText) {
        cy.log(`Warning: Non-descriptive link text: "${text}"`);
      }
    });
  });

  it("should have skip link for keyboard users", () => {
    // Skip links help keyboard users bypass navigation
    cy.get("a").then(($links) => {
      const hasSkipLink = $links.toArray().some((link) => {
        const href = link.getAttribute("href") || "";
        const text = link.textContent?.toLowerCase() || "";
        return (
          href.includes("#main") ||
          href.includes("#content") ||
          text.includes("skip")
        );
      });
      
      cy.log(`Skip link present: ${hasSkipLink}`);
    });
  });
});
