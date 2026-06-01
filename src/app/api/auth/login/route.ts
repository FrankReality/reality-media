import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Default admin credentials (change in production)
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@realitymedia.com";
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const { signToken } = await import("@/lib/auth");
    const token = signToken({
      id: "1",
      email: ADMIN_EMAIL,
      role: "admin",
    });

    const response = NextResponse.json({
      success: true,
      user: { email: ADMIN_EMAIL, role: "admin", name: "Admin" },
    });

    response.cookies.set("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
