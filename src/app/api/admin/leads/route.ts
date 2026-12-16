import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/admin-auth';
import { getLeads, updateLead } from '@/lib/models';

async function listLeads(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const interest = searchParams.get('interest') || '';
    const dateFrom = searchParams.get('dateFrom') || '';
    const dateTo = searchParams.get('dateTo') || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    const result = await getLeads({ search, status, interest, dateFrom, dateTo, page, limit });
    return NextResponse.json({
      data: result.data,
      pagination: { page, limit, total: result.total, totalPages: result.totalPages },
    });
  } catch (error) {
    console.error('Leads list error:', error);
    return NextResponse.json({ error: 'Failed to load leads' }, { status: 500 });
  }
}

async function updateLeadHandler(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, notes, intentScore } = body;

    if (!id) {
      return NextResponse.json({ error: 'Lead id is required' }, { status: 400 });
    }

    const validStatuses = ['new', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost'];
    const updateData: Record<string, unknown> = {};
    if (status !== undefined) {
      if (!validStatuses.includes(status)) {
        return NextResponse.json({ error: `Invalid status. Must be: ${validStatuses.join(', ')}` }, { status: 400 });
      }
      updateData.status = status;
    }
    if (notes !== undefined) updateData.notes = notes;
    if (intentScore !== undefined) updateData.intentScore = intentScore;

    await updateLead(id, updateData);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Lead update error:', error);
    return NextResponse.json({ error: 'Failed to update lead' }, { status: 500 });
  }
}

export const GET = withAuth(listLeads);
export const PUT = withAuth(updateLeadHandler);