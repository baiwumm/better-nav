import assert from "node:assert/strict";
import { test } from "node:test";

import { createSwrProgressTracker } from "../src/lib/swr-progress.ts";

test("并行请求只启动一次进度条，全部结束后才停止", () => {
  let starts = 0;
  let stops = 0;
  const tracker = createSwrProgressTracker(
    () => {
      starts += 1;
    },
    () => {
      stops += 1;
    },
  );

  tracker.start();
  tracker.start();
  tracker.start();

  assert.equal(starts, 1);
  assert.equal(stops, 0);

  tracker.stop();
  tracker.stop();

  assert.equal(starts, 1);
  assert.equal(stops, 0);

  tracker.stop();

  assert.equal(starts, 1);
  assert.equal(stops, 1);
});

test("没有请求时重复 stop 不会触发停止", () => {
  let stops = 0;
  const tracker = createSwrProgressTracker(
    () => {},
    () => {
      stops += 1;
    },
  );

  tracker.stop();
  tracker.stop();

  assert.equal(stops, 0);
});

test("全部结束后可以重新启动下一批请求", () => {
  let starts = 0;
  let stops = 0;
  const tracker = createSwrProgressTracker(
    () => {
      starts += 1;
    },
    () => {
      stops += 1;
    },
  );

  tracker.start();
  tracker.stop();
  tracker.start();
  tracker.stop();

  assert.equal(starts, 2);
  assert.equal(stops, 2);
});
