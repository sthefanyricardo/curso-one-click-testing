const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on("after:run", (results) => {
        if (!results || !results.runs) return;

        for (const run of results.runs) {
          if (run.video && fs.existsSync(run.video)) {
            const status = run.stats.failures > 0 ? "failed" : "passed";
            const specName = path.basename(run.spec.name).replace(/\.cy\.[^.]+$/, "");
            const newPath = path.join(
              path.dirname(run.video),
              `${specName} (${status}).mp4`
            );

            fs.renameSync(run.video, newPath);
          }
        }
      });
    },
    baseUrl: 'http://localhost:3000',
    viewportHeight: 1080,
    viewportWidth: 1920,
    video: true
  },
});
