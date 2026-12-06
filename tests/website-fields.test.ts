import test from "node:test";
import assert from "node:assert/strict";

import {
  isValidSiteUrl,
  pickWebsiteFields,
  validateWebsiteFieldTypes,
} from "../src/lib/server/website-fields.ts";

const VALID_PAYLOAD = {
  category_id: "cat-1",
  name: "GitHub",
  desc: "代码托管",
  url: "https://github.com",
  sort: 99,
  pinned: true,
  vpn: false,
  recommend: true,
  commonlyUsed: false,
  tags: ["代码", "托管"],
};

test("pickWebsiteFields 只保留白名单字段", () => {
  const fields = pickWebsiteFields({
    ...VALID_PAYLOAD,
    id: "forged-id",
    user_id: "forged-user",
    email: "forged@example.com",
    visitCount: 99999,
    logo: "forged/logo.png",
    created_at: "1970-01-01",
    updated_at: "1970-01-01",
  });

  assert.deepEqual(fields, VALID_PAYLOAD);
});

test("pickWebsiteFields 对空值与非对象入参返回空对象", () => {
  assert.deepEqual(pickWebsiteFields(null), {});
  assert.deepEqual(pickWebsiteFields(undefined), {});
  assert.deepEqual(pickWebsiteFields("not-an-object" as never), {});
  assert.deepEqual(pickWebsiteFields({ ...VALID_PAYLOAD, extra: 1 }), VALID_PAYLOAD);
});

test("pickWebsiteFields 不改写入参", () => {
  const body = { ...VALID_PAYLOAD, visitCount: 1 };
  const snapshot = structuredClone(body);

  pickWebsiteFields(body);

  assert.deepEqual(body, snapshot);
});

test("validateWebsiteFieldTypes 接受合法字段", () => {
  assert.equal(validateWebsiteFieldTypes(VALID_PAYLOAD), null);
  assert.equal(validateWebsiteFieldTypes({}), null);
});

test("validateWebsiteFieldTypes 拒绝类型不匹配的字段", () => {
  assert.equal(
    validateWebsiteFieldTypes({ ...VALID_PAYLOAD, sort: "99" }),
    "字段 sort 的类型不正确",
  );
  assert.equal(
    validateWebsiteFieldTypes({ ...VALID_PAYLOAD, sort: Number.NaN }),
    "字段 sort 的类型不正确",
  );
  assert.equal(
    validateWebsiteFieldTypes({ ...VALID_PAYLOAD, pinned: "true" }),
    "字段 pinned 的类型不正确",
  );
  assert.equal(
    validateWebsiteFieldTypes({ ...VALID_PAYLOAD, tags: "代码" }),
    "字段 tags 的类型不正确",
  );
  assert.equal(
    validateWebsiteFieldTypes({ ...VALID_PAYLOAD, tags: ["代码", 1] }),
    "字段 tags 的类型不正确",
  );
  assert.equal(
    validateWebsiteFieldTypes({ ...VALID_PAYLOAD, url: null }),
    "字段 url 的类型不正确",
  );
});

test("isValidSiteUrl 与后台表单一致，只放行 https", () => {
  assert.equal(isValidSiteUrl("https://github.com"), true);
  assert.equal(isValidSiteUrl("https://192.168.1.1:8443/admin"), true);

  assert.equal(isValidSiteUrl("http://github.com"), false);
  assert.equal(isValidSiteUrl("github.com"), false);
  assert.equal(isValidSiteUrl("javascript:alert(1)"), false);
  assert.equal(isValidSiteUrl(""), false);
  assert.equal(isValidSiteUrl(null), false);
  assert.equal(isValidSiteUrl(undefined), false);
});
