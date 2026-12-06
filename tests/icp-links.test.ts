import test from "node:test";
import assert from "node:assert/strict";

import { buildIcpLinks } from "../src/lib/icp-links.ts";

const ICP = "粤ICP备00000000号";
const GUAN_ICP = "粤公网安备00000000000000号";

test("buildIcpLinks 两项都配置时按顺序返回", () => {
  assert.deepEqual(
    buildIcpLinks({ NEXT_PUBLIC_ICP: ICP, NEXT_PUBLIC_GUAN_ICP: GUAN_ICP }),
    [
      {
        image: "/icp.png",
        url: "https://beian.miit.gov.cn/#/Integrated/index",
        label: ICP,
      },
      {
        image: "/gongan.png",
        url: "https://beian.mps.gov.cn/#/query/webSearch",
        label: GUAN_ICP,
      },
    ],
  );
});

test("buildIcpLinks 未配置时不渲染对应链接", () => {
  const icpOnly = [
    {
      image: "/icp.png",
      url: "https://beian.miit.gov.cn/#/Integrated/index",
      label: ICP,
    },
  ];

  // 回归测试：修复前无条件渲染，未配置时会输出空链接
  assert.deepEqual(buildIcpLinks({}), []);
  assert.deepEqual(
    buildIcpLinks({ NEXT_PUBLIC_ICP: ICP, NEXT_PUBLIC_GUAN_ICP: undefined }),
    icpOnly,
  );
  assert.deepEqual(
    buildIcpLinks({ NEXT_PUBLIC_ICP: ICP, NEXT_PUBLIC_GUAN_ICP: "" }),
    icpOnly,
  );
  assert.equal(
    buildIcpLinks({ NEXT_PUBLIC_ICP: undefined, NEXT_PUBLIC_GUAN_ICP: GUAN_ICP })
      .length,
    1,
  );
});

test("buildIcpLinks 忽略纯空白并去掉首尾空格", () => {
  assert.deepEqual(buildIcpLinks({ NEXT_PUBLIC_ICP: "   " }), []);
  assert.deepEqual(buildIcpLinks({ NEXT_PUBLIC_ICP: `  ${ICP}  ` })[0]?.label, ICP);
});
