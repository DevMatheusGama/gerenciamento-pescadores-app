import { NextRequest, NextResponse } from "next/server";

const privateRoutes = [
    "/home",
    "/pescadores",
    "/parcelas",
    "/usuarios",
    "/configuracoes",
    "/cadastrar",
    "/pescador",
];

const adminOnlyRoutes = [
    "/usuarios",
    "/configuracoes",
    "/cadastrar",
];

export async function middleware(request: NextRequest) {

    const token = request.cookies.get("access_token")?.value;
    const pathname = request.nextUrl.pathname;

    const isPrivateRoute = privateRoutes.some(
        (route) =>
            pathname === route || pathname.startsWith(`${route}/`)
    );

    const isAdminRoute = adminOnlyRoutes.some(
        (route) =>
            pathname === route || pathname.startsWith(`${route}/`)
    );

    if (!token && isPrivateRoute) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    if (token && pathname === "/") {
        return NextResponse.redirect(new URL("/home", request.url));
    }

    if (token && isAdminRoute) {

        try {
            const response = await fetch(
                `${process.env.API_URL}/usuarios/me`,
                {
                    method: "GET",
                    headers: {
                        Cookie: request.headers.get("cookie") ?? "",
                    },
                    cache: "no-store",
                }
            );

            if (!response.ok) {
                return NextResponse.redirect(
                    new URL("/", request.url)
                );
            }

            const usuario = await response.json();

            const isAdmin = usuario.roles?.includes("ROLE_ADMIN");

            if (!isAdmin) {
                return NextResponse.redirect(
                    new URL("/home", request.url)
                );
            }

        } catch {
            return NextResponse.redirect(
                new URL("/home", request.url)
            );
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico).*)"
    ]
};
