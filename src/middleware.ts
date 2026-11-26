import { hasLocale } from "next-intl";
import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const handleLocale = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const locale = pathname.split("/")[1];

  if (pathname !== "/" && !hasLocale(routing.locales, locale)) {
    return NextResponse.next();
  }

  return handleLocale(request);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
