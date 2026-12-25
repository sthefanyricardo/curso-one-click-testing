const { defineConfig } = require("cypress");
const { beforeRunHook, afterRunHook } = require("cypress-mochawesome-reporter/lib");
const fs = require("fs");
const path = require("path");

module.exports = defineConfig({
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports/html",
    charts: true,
    reportPageTitle: "BikeBoard - Cypress E2E Report",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },
  e2e: {
    setupNodeEvents(on, config) {
      on("before:run", async (details) => {
        await beforeRunHook(details);
      });

      on("after:run", async (results) => {
        await afterRunHook();

        if (!results || !results.runs) return;

        const browser = results.browserName || "browser";
        const date = new Intl.DateTimeFormat("en-CA", {
          timeZone: "America/Sao_Paulo",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).format(new Date());

        for (const run of results.runs) {
          if (
            run.video &&
            fs.existsSync(run.video) &&
            fs.statSync(run.video).size > 0
          ) {
            const status = run.stats.failures > 0 ? "failed" : "passed";
            const specName = path.basename(run.spec.name).replace(/\.cy\.[^.]+$/, "");
            const newPath = path.join(
              path.dirname(run.video),
              `${specName} - ${browser} - ${date} (${status}).mp4`
            );

            fs.renameSync(run.video, newPath);
          }
        }

        const removeEmptyVideos = (dir) => {
          if (!fs.existsSync(dir)) return;
          for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
              removeEmptyVideos(fullPath);
            } else if (
              entry.name.endsWith(".mp4") &&
              fs.statSync(fullPath).size === 0
            ) {
              fs.unlinkSync(fullPath);
            }
          }
        };

        removeEmptyVideos(config.videosFolder);
      });
    },
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
    viewportHeight: 1080,
    viewportWidth: 1920,
    video: true
  },
});
