import fs from 'fs';

import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const URL = 'http://localhost:3000';
const RUNS = 1;

// Configs for different scenarios
const SCENARIOS = {
  'mobile-slow-4g': {
    extends: 'lighthouse:default',
    settings: {
      formFactor: 'mobile',
      throttling: {
        rttMs: 150,
        throughputKbps: 1638.4,
        cpuSlowdownMultiplier: 4,
        requestLatencyMs: 0, 
        downloadThroughputKbps: 0,
        uploadThroughputKbps: 0,
      },
      screenEmulation: {
        mobile: true,
        width: 360,
        height: 640,
        deviceScaleFactor: 2.625,
        disabled: false,
      },
      emulatedUserAgent: 'Mozilla/5.0 (Linux; Android 7.0; Moto G (4)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.72 Mobile Safari/537.36 Chrome-Lighthouse',
    },
  },
  'desktop-fast-4g': {
    extends: 'lighthouse:default',
    settings: {
      formFactor: 'desktop',
      throttling: {
        rttMs: 40,
        throughputKbps: 10240,
        cpuSlowdownMultiplier: 1,
      },
      screenEmulation: {
        mobile: false,
        width: 1920,
        height: 1080,
        deviceScaleFactor: 1,
        disabled: false,
      },
      emulatedUserAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.72 Safari/537.36 Chrome-Lighthouse',
    },
  }
};

async function runAudit() {
  const chrome = await chromeLauncher.launch({chromeFlags: ['--headless']});
  const results = {};

  for (const [scenarioName, config] of Object.entries(SCENARIOS)) {
    console.log(`\nStarting scenario: ${scenarioName}`);
    results[scenarioName] = [];

    for (let i = 0; i < RUNS; i++) {
        console.log(`  Run ${i + 1}/${RUNS}...`);
        const options = {
            logLevel: 'info',
            output: 'json',
            onlyCategories: ['performance'],
            port: chrome.port,
        };
        
        let runnerResult;
        try {
             runnerResult = await lighthouse(URL, options, config);
        } catch (e) {
            console.error(`Generic Error in run ${i}:`, e);
            continue;
        }

        const lhr = runnerResult.lhr;
        const result = {
            lcp: lhr.audits['largest-contentful-paint']?.numericValue || 0,
            fcp: lhr.audits['first-contentful-paint']?.numericValue || 0,
            cls: lhr.audits['cumulative-layout-shift']?.numericValue || 0,
            si: lhr.audits['speed-index']?.numericValue || 0,
            tbt: lhr.audits['total-blocking-time']?.numericValue || 0,
            score: lhr.categories.performance.score * 100,
            ttfb: lhr.audits['server-response-time']?.numericValue || 0,
            inp: lhr.audits['interactive']?.numericValue || 0 // Proxy for INP/TTI in lab
        };
        
        results[scenarioName].push(result);
        
        // Save partial
         fs.writeFileSync('scripts/audit-results-partial.json', JSON.stringify(results, null, 2));
    }
  }

  await chrome.kill();

  const finalReport = {};
  for (const [scenario, runs] of Object.entries(results)) {
      if (runs.length === 0) continue;
      runs.sort((a, b) => a.score - b.score);
      const medianRun = runs[Math.floor(runs.length / 2)];
      finalReport[scenario] = medianRun;
  }

  console.log('FINAL REPORT:', JSON.stringify(finalReport, null, 2));
  fs.writeFileSync('scripts/audit-results.json', JSON.stringify(finalReport, null, 2));
}

runAudit();
