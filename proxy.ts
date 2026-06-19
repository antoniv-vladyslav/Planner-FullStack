export { auth as proxy } from "@/lib/auth/auth.edge";

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
