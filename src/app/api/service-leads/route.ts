import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceLead, getServiceLeads } from '@/lib/models';
import { withAuth } from '@/lib/admin-auth';
import nodemailer from 'nodemailer';

const serviceLeadSchema = z.object({
  service: z.string().min(1).max(200),
  name: z.string().min(1, 'Name is required').max(200),
  email: z.string().email('Valid email is required').max(200),
  phone: z.string().max(50).optional(),
  businessType: z.string().max(200).optional(),
  budget: z.string().max(200).optional(),
  requirements: z.string().min(1, 'Requirements are required').max(5000),
});

function sanitize(str: string): string {
  return str.replace(/<[^>]*>/g, '').trim();
}

// POST — Public service lead submission
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = serviceLeadSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const { service, name, email, phone, businessType, budget, requirements } = result.data;
    const sanitized = {
      service: sanitize(service),
      name: sanitize(name),
      email: sanitize(email),
      phone: phone ? sanitize(phone) : null,
      businessType: businessType ? sanitize(businessType) : null,
      budget: budget ? sanitize(budget) : null,
      requirements: sanitize(requirements),
    };

    await createServiceLead(sanitized);

    // Email notifications
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587', 10),
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      // Admin notification
      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.ADMIN_EMAIL,
        subject: `🔥 New Service Inquiry: ${sanitized.service} from ${sanitized.name}`,
        html: `
          <div style="font-family:Inter,sans-serif;">
            <h2 style="color:#001E2B;border-bottom:3px solid #00ED64;padding-bottom:8px;">New Service Lead</h2>
            <table style="border-collapse:collapse;margin-top:12px;">
              <tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#374151;">Service:</td><td style="padding:6px 0;"><span style="background:#E6FFF0;color:#00684A;padding:2px 10px;border-radius:9999px;font-size:13px;font-weight:500;">${sanitized.service}</span></td></tr>
              <tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#374151;">Name:</td><td style="padding:6px 0;">${sanitized.name}</td></tr>
              <tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#374151;">Email:</td><td style="padding:6px 0;"><a href="mailto:${sanitized.email}">${sanitized.email}</a></td></tr>
              ${sanitized.phone ? `<tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#374151;">Phone:</td><td style="padding:6px 0;">${sanitized.phone}</td></tr>` : ''}
              ${sanitized.businessType ? `<tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#374151;">Business Type:</td><td style="padding:6px 0;">${sanitized.businessType}</td></tr>` : ''}
              ${sanitized.budget ? `<tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#374151;">Budget:</td><td style="padding:6px 0;">${sanitized.budget}</td></tr>` : ''}
            </table>
            <div style="margin-top:16px;padding:12px;background:#f9fafb;border-radius:8px;border-left:4px solid #00ED64;">
              <strong style="color:#374151;">Requirements:</strong>
              <p style="margin:8px 0 0;color:#4b5563;white-space:pre-wrap;">${sanitized.requirements.replace(/\n/g, '<br>')}</p>
            </div>
          </div>
        `,
      });

      // User confirmation
      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: sanitized.email,
        subject: `Thank you for your interest in ${sanitized.service}`,
        html: `
          <div style="font-family:Inter,sans-serif;max-width:560px;margin:0 auto;">
            <div style="background:#001E2B;padding:24px;border-radius:12px 12px 0 0;">
              <h1 style="color:#00ED64;margin:0;font-size:20px;">Inquiry Received! ✅</h1>
            </div>
            <div style="background:#f9fafb;padding:24px;border-radius:0 0 12px 12px;">
              <p>Hi <strong>${sanitized.name}</strong>,</p>
              <p>Thank you for your interest in <strong>${sanitized.service}</strong> at NexGenAiTech.</p>
              <p>We've received your inquiry and our team will get back to you within <strong>24 hours</strong> with:</p>
              <ul style="padding-left:20px;">
                <li>Detailed pricing information</li>
                <li>Project timeline estimate</li>
                <li>Relevant portfolio samples</li>
                <li>Development process overview</li>
              </ul>
              <p style="margin-top:16px;">Need an urgent response?</p>
              <a href="https://wa.me/918055698328?text=${encodeURIComponent(`Hi NexGenAiTech, I'm ${sanitized.name}. I just submitted an inquiry about ${sanitized.service}. Looking forward to your response!`)}" style="display:inline-block;background:#25D366;color:white;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:500;margin:8px 0;">
                💬 Chat on WhatsApp
              </a>
              <p style="margin-top:24px;color:#6b7280;font-size:13px;">Best regards,<br/><strong style="color:#001E2B;">NexGenAiTech Team</strong></p>
            </div>
          </div>
        `,
      });
    } catch (emailError) {
      console.error('Email notification failed:', emailError);
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been submitted. We'll get back to you within 24 hours.",
    });
  } catch (error) {
    console.error('Service lead error:', error);
    return NextResponse.json(
      { error: 'Failed to submit inquiry' },
      { status: 500 }
    );
  }
}

// GET — Admin only (protected)
async function listServiceLeads(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const service = searchParams.get('service') || '';
    const { data, total } = await getServiceLeads({ service });
    return NextResponse.json({ data, total });
  } catch (err) {
    console.error('Service leads GET error:', err);
    return NextResponse.json({ error: 'Failed to fetch service leads' }, { status: 500 });
  }
}

export const GET = withAuth(listServiceLeads);