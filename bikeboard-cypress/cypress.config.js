const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on("after:spec", (spec, results) => {
        if (results && results.video && fs.existsSync(results.video)) {
          const status = results.stats.failures > 0 ? "failed" : "passed";
          const specName = path.basename(spec.name).replace(/\.cy\.[^.]+$/, "");
          const newPath = path.join(
            path.dirname(results.video),
            `${specName} (${status}).mp4`
          );

          fs.renameSync(results.video, newPath);
        }
      });
    },
    baseUrl: 'http://localhost:3000',
    viewportHeight: 1080,
    viewportWidth: 1920,
    video: true
  },
});
