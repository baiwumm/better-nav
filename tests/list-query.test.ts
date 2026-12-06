import test from "node:test";
import assert from "node:assert/strict";

import {
  DEFAULT_PAGE_INDEX,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  containsPattern,
  escapeLike,
  parseListSort,
  parsePagination,
} from "../src/lib/list-query.ts";

function query(params: Record<string, string | number>) {
  return new URLSearchParams(
    Object.entries(params).map(([key, value]) => [key, String(value)]),
  );
}

test("parsePagination 缺省或空串时回落到默认分页", () => {
  const fallback = {
    pageIndex: DEFAULT_PAGE_INDEX,
    pageSize: DEFAULT_PAGE_SIZE,
  };

  assert.deepEqual(parsePagination(query({})), fallback);
  assert.deepEqual(
    parsePagination(query({ pageIndex: "", pageSize: "" })),
    fallback,
  );
});

test("parsePagination 接受合法分页参数", () => {
  assert.deepEqual(parsePagination(query({ pageIndex: 3, pageSize: 50 })), {
    pageIndex: 3,
    pageSize: 50,
  });
});

test("parsePagination 把超过上限的条数截断到 MAX_PAGE_SIZE", () => {
  // 回归测试：修复前 pageSize 无上限，匿名请求可传 100000
  assert.equal(MAX_PAGE_SIZE, 100);
  assert.deepEqual(parsePagination(query({ pageIndex: 2, pageSize: 100000 })), {
    pageIndex: 2,
    pageSize: MAX_PAGE_SIZE,
  });
});

test("parsePagination 拒绝非法分页参数", () => {
  assert.equal(parsePagination(query({ pageIndex: -1 })), null);
  assert.equal(parsePagination(query({ pageSize: 0 })), null);
  assert.equal(parsePagination(query({ pageSize: -10 })), null);
  assert.equal(parsePagination(query({ pageIndex: "abc" })), null);
  assert.equal(parsePagination(query({ pageSize: "abc" })), null);
  assert.equal(parsePagination(query({ pageSize: "1.5" })), null);
  assert.equal(parsePagination(query({ pageIndex: "Infinity" })), null);
});

test("escapeLike 转义通配符与转义符", () => {
  assert.equal(escapeLike("abc"), "abc");
  assert.equal(escapeLike("100%"), "100\\%");
  assert.equal(escapeLike("a_b"), "a\\_b");
  assert.equal(escapeLike("a\\b"), "a\\\\b");
  assert.equal(escapeLike("a%b_c\\d"), "a\\%b\\_c\\\\d");
});

test("containsPattern 包成包含匹配且保留字面量语义", () => {
  assert.equal(containsPattern("git"), "%git%");
  assert.equal(containsPattern("50%_off"), "%50\\%\\_off%");
});

test("parseListSort 未提供排序时返回 undefined", () => {
  assert.equal(parseListSort(query({}), ["name", "sort"]), undefined);
});

test("parseListSort 接受白名单字段与方向", () => {
  assert.deepEqual(
    parseListSort(query({ sort: "name", order: "asc" }), ["name", "sort"]),
    { field: "name", ascending: true },
  );
  assert.deepEqual(parseListSort(query({ sort: "sort" }), ["name", "sort"]), {
    field: "sort",
    ascending: false,
  });
});

test("parseListSort 拒绝非法字段与方向", () => {
  assert.equal(
    parseListSort(query({ sort: "user_id" }), ["name", "sort"]),
    null,
  );
  assert.equal(
    parseListSort(query({ sort: "name", order: "sideways" }), ["name", "sort"]),
    null,
  );
  assert.equal(parseListSort(query({ order: "asc" }), ["name", "sort"]), null);
});
