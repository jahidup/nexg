import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/admin-auth';
import { findDocs, COLLECTIONS } from '@/lib/models';

function escapeCsv(val: unknown): string {
  const str = val === null || val === undefined ? '' : String(val);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

async function exportData(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type') || 'leads';

    let csvContent = '';
    let filename = 'export.csv';

    if (type === 'leads') {
      filename = 'leads-export.csv';
      const leads = await findDocs(COLLECTIONS.LEADS, { sort: { createdAt: -1 }, take: 10000 });
      const headers = ['ID', 'Name', 'Email', 'Phone', 'Organization', 'Interest', 'Status', 'Intent Score', 'Budget', 'Requirements', 'Notes', 'Created At'];
      const rows = leads.map((l: any) => [
        l.id, l.name, l.email, l.phone, l.organization, l.interest, l.status, l.intentScore, l.budget, l.requirements, l.notes, l.createdAt instanceof Date ? l.createdAt.toISOString() : l.createdAt,
      ]);
      csvContent = [headers.map(escapeCsv).join(','), ...rows.map((r: any[]) => r.map(escapeCsv).join(','))].join('\n');
    } else if (type === 'conversations') {
      filename = 'conversations-export.csv';
      const conversations = await findDocs(COLLECTIONS.CONVERSATIONS, { sort: { createdAt: -1 }, take: 10000 });
      const headers = ['Conversation ID', 'Session ID', 'Lead ID', 'Created At'];
      const rows = conversations.map((c: any) => [
        c.id, c.sessionId, c.leadId || '', c.createdAt instanceof Date ? c.createdAt.toISOString() : c.createdAt,
      ]);
      csvContent = [headers.map(escapeCsv).join(','), ...rows.map((r: any[]) => r.map(escapeCsv).join(','))].join('\n');
    } else if (type === 'contact-forms') {
      filename = 'contact-forms-export.csv';
      const forms = await findDocs(COLLECTIONS.CONTACT_FORMS, { sort: { createdAt: -1 }, take: 10000 });
      const headers = ['ID', 'Name', 'Email', 'Phone', 'Company', 'Message', 'Source', 'Read', 'Page URL', 'Created At'];
      const rows = forms.map((f: any) => [
        f.id, f.name, f.email, f.phone, f.company, f.message, f.source, f.read ? 'Yes' : 'No', f.pageUrl || '', f.createdAt instanceof Date ? f.createdAt.toISOString() : f.createdAt,
      ]);
      csvContent = [headers.map(escapeCsv).join(','), ...rows.map((r: any[]) => r.map(escapeCsv).join(','))].join('\n');
    } else if (type === 'service-leads') {
      filename = 'service-leads-export.csv';
      const sLeads = await findDocs(COLLECTIONS.SERVICE_LEADS, { sort: { createdAt: -1 }, take: 10000 });
      const headers = ['ID', 'Service', 'Name', 'Email', 'Phone', 'Business Type', 'Budget', 'Requirements', 'Status', 'Created At'];
      const rows = sLeads.map((l: any) => [
        l.id, l.service, l.name, l.email, l.phone, l.businessType, l.budget, l.requirements, l.status, l.createdAt instanceof Date ? l.createdAt.toISOString() : l.createdAt,
      ]);
      csvContent = [headers.map(escapeCsv).join(','), ...rows.map((r: any[]) => r.map(escapeCsv).join(','))].join('\n');
    } else {
      return NextResponse.json({ error: 'Invalid export type' }, { status: 400 });
    }

    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json({ error: 'Failed to export data' }, { status: 500 });
  }
}

export const GET = withAuth(exportData);