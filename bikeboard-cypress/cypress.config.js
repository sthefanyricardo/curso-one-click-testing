const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on("after:run", (results) => {
        if (!results || !results.runs) return;

        const browser = results.browserName || "browser";
        const date = new Intl.DateTimeFormat("en-CA", {
          timeZone: "America/Sao_Paulo",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).format(new Date());

        for (const run of results.runs) {
          if (run.video && fs.existsSync(run.video)) {
            const status = run.stats.failures > 0 ? "failed" : "passed";
            const specName = path.basename(run.spec.name).replace(/\.cy\.[^.]+$/, "");
            const newPath = path.join(
              path.dirname(run.video),
              `${specName} - ${browser} - ${date} (${status}).mp4`
            );

            fs.renameSync(run.video, newPath);
          }
        }
      });
    },
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
    viewportHeight: 1080,
    viewportWidth: 1920,
    video: true
  },
});
