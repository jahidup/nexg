import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createContactForm } from '@/lib/models';
import nodemailer from 'nodemailer';

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(200),
  email: z.string().email('Valid email is required').max(200),
  phone: z.string().max(50).optional(),
  company: z.string().max(200).optional(),
  message: z.string().min(1, 'Message is required').max(5000),
  source: z.string().max(50).optional(),
  pageUrl: z.string().max(500).optional(),
});

function sanitize(str: string): string {
  return str.replace(/<[^>]*>/g, '').trim();
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const { name, email, phone, company, message, source, pageUrl } = result.data;

    const sanitized = {
      name: sanitize(name),
      email: sanitize(email),
      phone: phone ? sanitize(phone) : null,
      company: company ? sanitize(company) : null,
      message: sanitize(message),
      source: source || 'website',
      pageUrl: pageUrl || null,
    };

    await createContactForm(sanitized);

    // Try to send email notification (non-blocking)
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
        subject: `New Contact Form Submission from ${sanitized.name}`,
        html: `
          <h2 style="color:#001E2B;">New Contact Form Submission</h2>
          <table style="border-collapse:collapse;font-family:Inter,sans-serif;">
            <tr><td style="padding:8px 16px 8px 0;font-weight:600;">Name:</td><td style="padding:8px 0;">${sanitized.name}</td></tr>
            <tr><td style="padding:8px 16px 8px 0;font-weight:600;">Email:</td><td style="padding:8px 0;">${sanitized.email}</td></tr>
            ${sanitized.phone ? `<tr><td style="padding:8px 16px 8px 0;font-weight:600;">Phone:</td><td style="padding:8px 0;">${sanitized.phone}</td></tr>` : ''}
            ${sanitized.company ? `<tr><td style="padding:8px 16px 8px 0;font-weight:600;">Company:</td><td style="padding:8px 0;">${sanitized.company}</td></tr>` : ''}
            <tr><td style="padding:8px 16px 8px 0;font-weight:600;">Message:</td><td style="padding:8px 0;">${sanitized.message.replace(/\n/g, '<br>')}</td></tr>
          </table>
          <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0;" />
          <p style="color:#6b7280;font-size:12px;">Submitted via NexGenAiTech Contact Form</p>
        `,
      });

      // User confirmation
      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: sanitized.email,
        subject: `Thank you for contacting NexGenAiTech, ${sanitized.name}!`,
        html: `
          <div style="font-family:Inter,sans-serif;max-width:560px;margin:0 auto;">
            <div style="background:#001E2B;padding:24px;border-radius:12px 12px 0 0;">
              <h1 style="color:#00ED64;margin:0;font-size:22px;">Thank You!</h1>
            </div>
            <div style="background:#f9fafb;padding:24px;border-radius:0 0 12px 12px;">
              <p>Hi <strong>${sanitized.name}</strong>,</p>
              <p>Thank you for reaching out to NexGenAiTech. We've received your message and our team will get back to you within <strong>24 hours</strong>.</p>
              <p>In the meantime, you can:</p>
              <ul>
                <li>Chat with our AI Assistant: <a href="/ai-chat" style="color:#00684A;">Open AI Chat</a></li>
                <li>WhatsApp: <a href="https://wa.me/918055698328" style="color:#00684A;">+91 80556 98328</a></li>
                <li>Email: <a href="mailto:contact@nexgenaitech.online" style="color:#00684A;">contact@nexgenaitech.online</a></li>
              </ul>
              <p style="margin-top:24px;">Best regards,<br/><strong>NexGenAiTech Team</strong></p>
            </div>
          </div>
        `,
      });
    } catch (emailError) {
      console.error('Email notification failed:', emailError);
    }

    return NextResponse.json({
      success: true,
      message: 'Contact form submitted successfully',
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to submit contact form' },
      { status: 500 }
    );
  }
}