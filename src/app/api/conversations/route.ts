import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/admin-auth';
import { getConversations } from '@/lib/models';

// All conversation endpoints are admin-only now

async function listConversations(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || '';
    const dateFrom = searchParams.get('dateFrom') || '';
    const dateTo = searchParams.get('dateTo') || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    const result = await getConversations({ search, dateFrom, dateTo, page, limit });
    return NextResponse.json({
      data: result.data,
      pagination: { page, limit, total: result.total, totalPages: result.totalPages },
    });
  } catch (err) {
    console.error('Conversations GET error:', err);
    return NextResponse.json({ error: 'Failed to fetch conversations' }, { status: 500 });
  }
}

export const GET = withAuth(listConversations);