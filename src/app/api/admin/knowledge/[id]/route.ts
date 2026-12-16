import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { withAuth } from '@/lib/admin-auth';
import {
  getKnowledgeEntries,
  updateKnowledgeEntry,
  deleteKnowledgeEntry,
} from '@/lib/models';

const VALID_CATEGORIES = [
  'company',
  'founder',
  'services',
  'technologies',
  'pricing',
  'faqs',
  'portfolio',
  'offers',
  'consultation',
  'contact',
  'industries',
] as const;

const knowledgeUpdateSchema = z.object({
  category: z.enum(VALID_CATEGORIES).optional(),
  question: z.string().min(1).max(500).optional(),
  answer: z.string().min(1).max(5000).optional(),
  keywords: z.array(z.string().min(1)).min(1).optional(),
  priority: z.number().int().min(0).max(100).optional(),
  active: z.boolean().optional(),
});

type KnowledgeEntry = {
  id?: string;
  category: string;
  question: string;
  answer: string;
  keywords: string[];
  priority: number;
  active: boolean;
  createdAt?: string | Date;
  updatedAt?: string | Date;
};

// Helper to extract id from the URL
function getIdFromUrl(req: NextRequest): string {
  const url = new URL(req.url);
  const parts = url.pathname.split('/');
  return parts[parts.length - 1] || '';
}

async function getKnowledgeById(req: NextRequest) {
  try {
    const id = getIdFromUrl(req);
    const entries = await getKnowledgeEntries({});
    const entry = entries.find((e: KnowledgeEntry) => e.id === id);

    if (!entry) {
      return NextResponse.json({ error: 'Knowledge entry not found' }, { status: 404 });
    }

    return NextResponse.json({ data: entry });
  } catch (error) {
    console.error('Knowledge get error:', error);
    return NextResponse.json({ error: 'Failed to load knowledge entry' }, { status: 500 });
  }
}

async function updateKnowledgeById(req: NextRequest) {
  try {
    const id = getIdFromUrl(req);
    const body = await req.json();
    const parsed = knowledgeUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 });
    }

    // Verify entry exists
    const entries = await getKnowledgeEntries({});
    const exists = entries.find((e: KnowledgeEntry) => e.id === id);

    if (!exists) {
      return NextResponse.json({ error: 'Knowledge entry not found' }, { status: 404 });
    }

    await updateKnowledgeEntry(id, parsed.data);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Knowledge update error:', error);
    return NextResponse.json({ error: 'Failed to update knowledge entry' }, { status: 500 });
  }
}

async function deleteKnowledgeById(req: NextRequest) {
  try {
    const id = getIdFromUrl(req);

    // Verify entry exists
    const entries = await getKnowledgeEntries({});
    const exists = entries.find((e: KnowledgeEntry) => e.id === id);

    if (!exists) {
      return NextResponse.json({ error: 'Knowledge entry not found' }, { status: 404 });
    }

    await deleteKnowledgeEntry(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Knowledge delete error:', error);
    return NextResponse.json({ error: 'Failed to delete knowledge entry' }, { status: 500 });
  }
}

export const GET = withAuth(getKnowledgeById);
export const PUT = withAuth(updateKnowledgeById);
export const DELETE = withAuth(deleteKnowledgeById);
