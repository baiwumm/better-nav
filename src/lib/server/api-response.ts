import { NextResponse } from "next/server";

import { responseMessage } from "@/lib/utils";

/** 统一 API 错误响应：HTTP 状态与响应体 code 保持一致，内部错误不暴露原始异常。 */
export function errorResponse(message: string, status: number) {
  return NextResponse.json(responseMessage(null, message, status), { status });
}

export function badRequest(message = "参数错误") {
  return errorResponse(message, 400);
}

export function unauthorized(message = "登录已过期，请重新登录") {
  return errorResponse(message, 401);
}

export function conflict(message: string) {
  return errorResponse(message, 409);
}

export function internalError(message = "服务器内部错误，请稍后重试") {
  return errorResponse(message, 500);
}
