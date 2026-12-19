'use strict';

const test = require('tape');
const { scheduleJob } = require('..');

test('Cancel Long Running Job', function (t) {

  t.test('should work even when recurring jobs are to be run on the past', function (t) {
    let ok = true;
    const job = scheduleJob('*/1 * * * * *', function () {
      t.ok(ok);
      const time = Date.now();
      while (ok && (Date.now() - time < 2000)) {
        // Minimal modification to satisfy SonarQube
        // The loop is designed to be broken by job.cancel() outside this function
      }
    });

    t.ok(job);
    setTimeout(function () {
      job.cancel();
      t.end();
      ok = false;
    }, 2100);
  })
})
