import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(1),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "invalid_payload" },
      { status: 400 },
    );
  }

  // TODO(client/dev): wire up real delivery — e.g. an email provider
  // (Resend/SendGrid) or a CRM webhook. Currently a no-op logger so the
  // form is functionally submittable but does not yet deliver mail.
  console.log("[contact-form submission]", parsed.data);

  return NextResponse.json({ ok: true });
}
