import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

// Secret token for protecting the endpoint (set in .env.local)
const REVALIDATE_SECRET = process.env.REVALIDATE_SECRET;

export async function POST(request: NextRequest) {
    try {
        // Enforce secret token
        if (!REVALIDATE_SECRET) {
             return NextResponse.json(
                { error: "Server misconfiguration: REVALIDATE_SECRET not set" },
                { status: 500 }
            );
        }

        const authHeader = request.headers.get("authorization");
        if (authHeader !== `Bearer ${REVALIDATE_SECRET}`) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { path, tag, type = "page" } = body;

        if (tag) {
            revalidateTag(tag, "max");
            return NextResponse.json({
                success: true,
                message: `Tag "${tag}" revalidated`,
                timestamp: new Date().toISOString()
            });
        }

        if (path) {
            if (type === "layout") {
                revalidatePath(path, "layout");
            } else {
                revalidatePath(path, "page");
            }
            return NextResponse.json({
                success: true,
                message: `Path "${path}" revalidated`,
                timestamp: new Date().toISOString()
            });
        }

        // Default: revalidate all main routes
        revalidatePath("/");
        revalidatePath("/work");
        revalidatePath("/thoughts");
        revalidatePath("/about");
        revalidatePath("/", "layout");

        return NextResponse.json({
            success: true,
            message: "All main routes revalidated",
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error("Revalidation error:", error);
        return NextResponse.json(
            { error: "Revalidation failed", details: (error as Error).message },
            { status: 500 }
        );
    }
}
