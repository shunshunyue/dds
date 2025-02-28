import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// 配置对象
export const config = {
  noTokenRequiredPaths: [
    "/login",
    "/register",
    "/privacy",
    "/loginTest",
  ], // 不需要 Token 认证的路径
  staticAsset: ['.png', "/_next/", "/static/", "/api", "/ds", '/favicon.ico']
};

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sbt_token = request.cookies.get('token');

  // 1. 排除不需要处理的路径，如静态资源
  if (isStaticAsset(pathname)) {
    return NextResponse.next();
  }
  // 如果有 token 并且访问的是 /login 或 /register，重定向到 /
  if (sbt_token && (pathname === '/login' || pathname === '/register')) {
    return NextResponse.redirect(new URL(getUrl(`/`), request.url));
  }

  // 2. 处理认证逻辑
  if (isTokenRequired(pathname)) {
    return handleAuthentication(request);
  }

  // 如果不需要 Token 验证，继续处理请求
  return NextResponse.next();
}

export const middlewareConfig = {
  matcher: ['/:path*'], // 匹配所有路径
};

// 判断是否为静态资源路径的函数
function isStaticAsset(pathname: string): boolean {
  return config.staticAsset.some((item) => pathname.includes(item));
}

// 判断当前路径是否需要 Token 验证
function isTokenRequired(pathname: string): boolean {
  return !config.noTokenRequiredPaths.includes(pathname);

}

// 处理认证逻辑的函数
function handleAuthentication(request: NextRequest): NextResponse {
  const sbt_token = request.cookies.get('token');

  // 如果没有 token，重定向到登录页
  if (!sbt_token) {
    const response = NextResponse.redirect(new URL(getUrl(`/login`), request.url));
    response.headers.set('x-middleware-cache', 'no-cache')
    return response
  }

  // 如果有 token，继续处理请求
  return NextResponse.next();
}

const getUrl = (pathname: any) => {
  return `${pathname}`;
}
