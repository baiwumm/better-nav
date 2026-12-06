import { revalidatePath } from "next/cache";

/**
 * @description: 公开内容变更后刷新布局与 SEO 路由。
 *
 * HTML 页面由根布局按请求动态渲染；写库后调用这里刷新 sitemap.xml 与 llms.txt。
 */
export function revalidatePublicPages() {
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");
}
