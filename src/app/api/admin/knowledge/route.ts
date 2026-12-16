import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { withAuth } from '@/lib/admin-auth';
import {
  createKnowledgeEntry,
  getKnowledgeEntries,
} from '@/lib/models';
import type { KnowledgeBaseDoc } from '@/lib/models';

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

const knowledgeCreateSchema = z.object({
  category: z.enum(VALID_CATEGORIES),
  question: z.string().min(1, 'Question is required').max(500, 'Question is too long'),
  answer: z.string().min(1, 'Answer is required').max(5000, 'Answer is too long'),
  keywords: z.array(z.string().min(1)).min(1, 'At least one keyword is required'),
  priority: z.number().int().min(0).max(100).default(0),
  active: z.boolean().default(true),
});

async function listKnowledge(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || '';
    const search = searchParams.get('search') || '';
    const activeStr = searchParams.get('active') || '';

    const filter: { category?: string; active?: boolean; search?: string } = {};
    if (category) filter.category = category;
    if (search) filter.search = search;
    if (activeStr !== '') filter.active = activeStr === 'true';

    const data = await getKnowledgeEntries(
      Object.keys(filter).length > 0 ? filter : undefined,
    );

    return NextResponse.json({ data });
  } catch (error) {
    console.error('Knowledge list error:', error);
    return NextResponse.json(
      { error: 'Failed to load knowledge entries' },
      { status: 500 },
    );
  }
}

async function createKnowledge(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = knowledgeCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 },
      );
    }

    const id = await createKnowledgeEntry(parsed.data);
    return NextResponse.json(
      { success: true, id },
      { status: 201 },
    );
  } catch (error) {
    console.error('Knowledge create error:', error);
    return NextResponse.json(
      { error: 'Failed to create knowledge entry' },
      { status: 500 },
    );
  }
}

export const GET = withAuth(listKnowledge);
export const POST = withAuth(createKnowledge);
