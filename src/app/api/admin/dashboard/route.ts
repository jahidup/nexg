import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/admin-auth';
import {
  getDashboardStats,
  getLeadsByStatus,
  getLeadsByInterest,
  getConversationsOverTime,
  getRecentLeads,
  getRecentContacts,
  getRecentServiceLeads,
} from '@/lib/models';

async function getDashboard(req: NextRequest) {
  try {
    const [
      stats,
      leadsByStatus,
      leadsByInterest,
      conversationsOverTime,
      recentLeads,
      recentContacts,
      recentServiceLeads,
    ] = await Promise.all([
      getDashboardStats(),
      getLeadsByStatus(),
      getLeadsByInterest(),
      getConversationsOverTime(),
      getRecentLeads(5),
      getRecentContacts(5),
      getRecentServiceLeads(5),
    ]);

    return NextResponse.json({
      stats,
      leadsByStatus,
      leadsByInterest,
      conversationsOverTime,
      recentLeads,
      recentContacts,
      recentServiceLeads,
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    return NextResponse.json({ error: 'Failed to load dashboard' }, { status: 500 });
  }
}

export const GET = withAuth(getDashboard);