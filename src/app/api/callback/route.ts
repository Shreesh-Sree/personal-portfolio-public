import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

// Initialize Supabase client
// Use Service Role Key to ensure we can write to the table regardless of RLS policies for Anon.
// But we MUST NOT expose this client in any way to the client-side or in GET requests (which we won't have).
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY; 

if (!supabaseKey) {
    console.error("SUPABASE_SERVICE_ROLE_KEY is missing!");
}

// Fallback to Anon key is dangerous if RLS isn't set up to allow anon inserts. 
// We'll proceed with what we have, but log warning if Service Key is missing.
const supabase = createClient(supabaseUrl, supabaseKey || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

// Initialize Resend (only if API key is provided)
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Email to receive notifications
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || "hello@shreesh.dev";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, phone, preferredTime, message } = body;

        // Validate required fields
        if (!name || !phone) {
            return NextResponse.json(
                { error: "Name and phone are required" },
                { status: 400 }
            );
        }

        // Save to Supabase
        const { data, error: dbError } = await supabase
            .from("callback_requests")
            .insert([
                {
                    name,
                    phone,
                    preferred_time: preferredTime || "anytime",
                    message: message || null,
                    status: "pending",
                },
            ])
            .select()
            .single();

        if (dbError) {
            console.error("Database error:", dbError);
            return NextResponse.json(
                { error: `Database error: ${dbError.message}` },
                { status: 500 }
            );
        }

        // Send email notification (if Resend is configured)
        if (resend) {
            try {
                await resend.emails.send({
                    from: "Portfolio <onboarding@resend.dev>", // Use your verified domain
                    to: NOTIFICATION_EMAIL,
                    subject: `🔔 New Callback Request from ${name}`,
                    html: `
                        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
                            <h2 style="color: #c15f3c;">New Callback Request</h2>
                            <div style="background: #f5f5f5; padding: 20px; border-radius: 10px;">
                                <p><strong>Name:</strong> ${name}</p>
                                <p><strong>Phone:</strong> ${phone}</p>
                                <p><strong>Preferred Time:</strong> ${preferredTime || "Anytime"}</p>
                                ${message ? `<p><strong>Message:</strong> ${message}</p>` : ""}
                            </div>
                            <p style="color: #666; font-size: 12px; margin-top: 20px;">
                                Received at ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
                            </p>
                        </div>
                    `,
                });
            } catch (emailError) {
                console.error("Email error:", emailError);
                // Don't fail the request if email fails
            }
        }

        return NextResponse.json({
            success: true,
            message: "Callback request submitted successfully",
            id: data?.id,
        });
    } catch (error) {
        console.error("API error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}