/**
 * SELENIUM WEBDRIVER REALITY CHECK
 * Real browser testing for Chrome, Firefox, Edge
 */
/* eslint-disable @typescript-eslint/no-require-imports */

const { Builder, By, until, Browser } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const firefox = require("selenium-webdriver/firefox");
const edge = require("selenium-webdriver/edge");

const BASE_URL = "http://localhost:3000";
const TIMEOUT = 10000;

// Test results storage
const results = {
  passed: [],
  failed: [],
  warnings: [],
};

function log(type, browser, test, message) {
  const entry = { browser, test, message, timestamp: new Date().toISOString() };
  results[type].push(entry);
  const prefix = type === "passed" ? "✓" : type === "failed" ? "✗" : "⚠";
  console.log(`${prefix} [${browser}] ${test}: ${message}`);
}

async function createDriver(browserName) {
  let driver;
  
  try {
    switch (browserName) {
      case "chrome":
        const chromeOptions = new chrome.Options();
        chromeOptions.addArguments("--headless");
        chromeOptions.addArguments("--no-sandbox");
        chromeOptions.addArguments("--disable-dev-shm-usage");
        driver = await new Builder()
          .forBrowser(Browser.CHROME)
          .setChromeOptions(chromeOptions)
          .build();
        break;
        
      case "firefox":
        const firefoxOptions = new firefox.Options();
        firefoxOptions.addArguments("-headless");
        driver = await new Builder()
          .forBrowser(Browser.FIREFOX)
          .setFirefoxOptions(firefoxOptions)
          .build();
        break;
        
      case "edge":
        const edgeOptions = new edge.Options();
        edgeOptions.addArguments("--headless");
        driver = await new Builder()
          .forBrowser(Browser.EDGE)
          .setEdgeOptions(edgeOptions)
          .build();
        break;
        
      default:
        throw new Error(`Unknown browser: ${browserName}`);
    }
    
    await driver.manage().setTimeouts({ implicit: TIMEOUT, pageLoad: 30000 });
    await driver.manage().window().setRect({ width: 1366, height: 768 });
    
    return driver;
  } catch (error) {
    console.error(`Failed to create ${browserName} driver:`, error.message);
    return null;
  }
}

async function testPageLoad(driver, browserName) {
  const testName = "Page Load";
  try {
    await driver.get(BASE_URL);
    await driver.wait(until.elementLocated(By.tagName("body")), TIMEOUT);
    
    const body = await driver.findElement(By.tagName("body"));
    const isDisplayed = await body.isDisplayed();
    
    if (isDisplayed) {
      log("passed", browserName, testName, "Page loaded successfully");
    } else {
      log("failed", browserName, testName, "Body not visible");
    }
  } catch (error) {
    log("failed", browserName, testName, error.message);
  }
}

async function testTitle(driver, browserName) {
  const testName = "Page Title";
  try {
    await driver.get(BASE_URL);
    await driver.sleep(1000); // Allow title to stabilize
    const title = await driver.getTitle();
    
    if (title && title.length > 0) {
      log("passed", browserName, testName, `Title: "${title}"`);
    } else {
      log("failed", browserName, testName, "No title found");
    }
  } catch (error) {
    log("failed", browserName, testName, error.message);
  }
}

async function testNavigation(driver, browserName) {
  const testName = "Navigation";
  try {
    await driver.get(BASE_URL);
    await driver.wait(until.elementLocated(By.tagName("body")), TIMEOUT);
    
    // Find navigation links
    const aboutLink = await driver.findElement(By.css('a[href="/about"]'));
    await aboutLink.click();
    await driver.wait(until.urlContains("/about"), TIMEOUT);
    
    const currentUrl = await driver.getCurrentUrl();
    if (currentUrl.includes("/about")) {
      log("passed", browserName, testName, "Navigation to /about works");
    } else {
      log("failed", browserName, testName, `Unexpected URL: ${currentUrl}`);
    }
  } catch (error) {
    log("failed", browserName, testName, error.message);
  }
}

async function testResponsive(driver, browserName) {
  const testName = "Responsive Layout";
  try {
    await driver.get(BASE_URL);
    await driver.wait(until.elementLocated(By.tagName("body")), TIMEOUT);
    
    // Check for horizontal overflow
    const scrollWidth = await driver.executeScript(
      "return document.documentElement.scrollWidth"
    );
    const clientWidth = await driver.executeScript(
      "return document.documentElement.clientWidth"
    );
    
    if (scrollWidth <= clientWidth + 1) {
      log("passed", browserName, testName, "No horizontal overflow");
    } else {
      log("failed", browserName, testName, `Overflow: ${scrollWidth - clientWidth}px`);
    }
  } catch (error) {
    log("failed", browserName, testName, error.message);
  }
}

async function testConsoleErrors(driver, browserName) {
  const testName = "Console Errors";
  try {
    await driver.get(BASE_URL);
    await driver.wait(until.elementLocated(By.tagName("body")), TIMEOUT);
    
    // Wait for page to settle
    await driver.sleep(2000);
    
    // Get browser logs (Chrome only)
    if (browserName === "chrome") {
      const logs = await driver.manage().logs().get("browser");
      const errors = logs.filter((log) => log.level.name === "SEVERE");
      
      if (errors.length === 0) {
        log("passed", browserName, testName, "No console errors");
      } else {
        log("failed", browserName, testName, `${errors.length} console errors found`);
        errors.forEach((err) => console.log(`  - ${err.message}`));
      }
    } else {
      log("warnings", browserName, testName, "Console log check not available for this browser");
    }
  } catch (error) {
    log("warnings", browserName, testName, error.message);
  }
}

async function testHeadingStructure(driver, browserName) {
  const testName = "Heading Structure";
  try {
    await driver.get(BASE_URL);
    await driver.wait(until.elementLocated(By.tagName("body")), TIMEOUT);
    
    const h1Elements = await driver.findElements(By.tagName("h1"));
    
    if (h1Elements.length >= 1) {
      log("passed", browserName, testName, `Found ${h1Elements.length} h1 element(s)`);
    } else {
      log("failed", browserName, testName, "No h1 element found");
    }
  } catch (error) {
    log("failed", browserName, testName, error.message);
  }
}

async function testImages(driver, browserName) {
  const testName = "Image Alt Text";
  try {
    await driver.get(BASE_URL);
    await driver.wait(until.elementLocated(By.tagName("body")), TIMEOUT);
    
    const images = await driver.findElements(By.tagName("img"));
    let missingAlt = 0;
    
    for (const img of images) {
      const alt = await img.getAttribute("alt");
      if (alt === null) {
        missingAlt++;
      }
    }
    
    if (missingAlt === 0) {
      log("passed", browserName, testName, `All ${images.length} images have alt text`);
    } else {
      log("failed", browserName, testName, `${missingAlt} images missing alt text`);
    }
  } catch (error) {
    log("failed", browserName, testName, error.message);
  }
}

async function testPerformance(driver, browserName) {
  const testName = "Page Load Time";
  try {
    const startTime = Date.now();
    await driver.get(BASE_URL);
    await driver.wait(until.elementLocated(By.tagName("body")), TIMEOUT);
    const loadTime = Date.now() - startTime;
    
    if (loadTime < 3000) {
      log("passed", browserName, testName, `Loaded in ${loadTime}ms`);
    } else if (loadTime < 5000) {
      log("warnings", browserName, testName, `Slow load: ${loadTime}ms`);
    } else {
      log("failed", browserName, testName, `Very slow: ${loadTime}ms`);
    }
  } catch (error) {
    log("failed", browserName, testName, error.message);
  }
}

async function runTestsForBrowser(browserName) {
  console.log(`\n========== Testing ${browserName.toUpperCase()} ==========\n`);
  
  const driver = await createDriver(browserName);
  if (!driver) {
    log("failed", browserName, "Driver Setup", "Could not create driver");
    return;
  }
  
  try {
    await testPageLoad(driver, browserName);
    await testTitle(driver, browserName);
    await testNavigation(driver, browserName);
    await testResponsive(driver, browserName);
    await testConsoleErrors(driver, browserName);
    await testHeadingStructure(driver, browserName);
    await testImages(driver, browserName);
    await testPerformance(driver, browserName);
  } finally {
    await driver.quit();
  }
}

async function main() {
  console.log("╔════════════════════════════════════════════════════════════╗");
  console.log("║           SELENIUM WEBDRIVER REALITY CHECK                 ║");
  console.log("║         Testing: http://localhost:3000                     ║");
  console.log("╚════════════════════════════════════════════════════════════╝");
  
  const browsers = ["chrome", "firefox", "edge"];
  
  for (const browser of browsers) {
    await runTestsForBrowser(browser);
  }
  
  // Summary
  console.log("\n╔════════════════════════════════════════════════════════════╗");
  console.log("║                      TEST SUMMARY                          ║");
  console.log("╚════════════════════════════════════════════════════════════╝");
  console.log(`\n✓ Passed:   ${results.passed.length}`);
  console.log(`✗ Failed:   ${results.failed.length}`);
  console.log(`⚠ Warnings: ${results.warnings.length}`);
  
  if (results.failed.length > 0) {
    console.log("\n--- FAILURES ---");
    results.failed.forEach((f) => {
      console.log(`  [${f.browser}] ${f.test}: ${f.message}`);
    });
  }
  
  // Exit with error code if tests failed
  process.exit(results.failed.length > 0 ? 1 : 0);
}

main().catch(console.error);
