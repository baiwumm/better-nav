/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2026-01-22 09:42:15
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2026-08-04 17:51:27
 * @Description: 上下文提供者
 */
"use client";
import type { FC, PropsWithChildren, ReactNode } from "react";

import { AppProgressProvider as ProgressProvider } from "@bprogress/next";
import { SWRConfig } from "swr";

import BackTop from "@/components/BackTop";
import Header from "@/components/Header";
import { swrConfig } from "@/lib/swr";

// footer 由服务端布局渲染后传入（异步服务端组件不能进客户端包）
const Providers: FC<PropsWithChildren<{ footer: ReactNode }>> = ({
  children,
  footer,
}) => {
  return (
    <ProgressProvider
      shallowRouting
      color="var(--accent)"
      options={{ showSpinner: true }}
    >
      <SWRConfig value={swrConfig}>
        {/* 顶部 */}
        <Header />
        {/* 主体内容 */}
        <main className="flex-1 min-h-0 container mx-auto p-4 flex flex-col gap-4">
          {children}
        </main>
        {/* 底部版权 */}
        {footer}
        <BackTop />
      </SWRConfig>
    </ProgressProvider>
  );
};

export default Providers;
