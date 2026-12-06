/**
 * @description: 页脚备案链接（纯函数，便于单测）。
 *
 * 备案号未配置时不返回对应链接：此前无条件渲染，没配环境变量的部署会输出
 * 指向备案网站的空链接；fork 项目照抄 .env.example 时还可能挂上他人的备案号。
 */

export interface IcpLink {
  image: string;
  url: string;
  label: string;
}

const ICP_SOURCES = [
  {
    key: "NEXT_PUBLIC_ICP",
    image: "/icp.png",
    url: "https://beian.miit.gov.cn/#/Integrated/index",
  },
  {
    key: "NEXT_PUBLIC_GUAN_ICP",
    image: "/gongan.png",
    url: "https://beian.mps.gov.cn/#/query/webSearch",
  },
] as const;

/**
 * @description: 按环境变量生成备案链接，值为空或纯空白的项直接省略
 */
export function buildIcpLinks(
  env: Record<string, string | undefined>,
): IcpLink[] {
  return ICP_SOURCES.flatMap(({ key, image, url }) => {
    const label = env[key]?.trim();

    return label ? [{ image, url, label }] : [];
  });
}
