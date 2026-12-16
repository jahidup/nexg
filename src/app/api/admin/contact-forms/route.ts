import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/admin-auth';
import { getContactForms, updateDocs } from '@/lib/models';
import { COLLECTIONS } from '@/lib/models';

async function listContactForms(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || '';
    const dateFrom = searchParams.get('dateFrom') || '';
    const dateTo = searchParams.get('dateTo') || '';
    const unread = searchParams.get('unread') || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    const result = await getContactForms({
      search,
      unread: unread === 'true',
      dateFrom,
      dateTo,
      page,
      limit,
    });

    return NextResponse.json({
      data: result.data,
      pagination: { page, limit, total: result.total, totalPages: result.totalPages },
    });
  } catch (error) {
    console.error('Contact forms list error:', error);
    return NextResponse.json({ error: 'Failed to load contact forms' }, { status: 500 });
  }
}

async function markAsRead(req: NextRequest) {
  try {
    const body = await req.json();
    const { ids } = body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ error: 'ids array is required' }, { status: 400 });
    }

    await updateDocs(
      COLLECTIONS.CONTACT_FORMS,
      { id: { $in: ids } } as never,
      { read: true }
    );

    return NextResponse.json({ success: true, updated: ids.length });
  } catch (error) {
    console.error('Mark as read error:', error);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}

export const GET = withAuth(listContactForms);
export const PUT = withAuth(markAsRead);