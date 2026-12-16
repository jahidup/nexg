// ─── Data Access Layer for MongoDB / In-Memory ────────────────────────────
// Provides typed CRUD operations for all collections

import { getDb, createObjectId } from './mongodb'
import type { Filter, Sort, Document } from 'mongodb'

// ─── Collection Names ────────────────────────────────────────────────────

export const COLLECTIONS = {
  CONTACT_FORMS: 'contact_forms',
  LEADS: 'leads',
  CONVERSATIONS: 'conversations',
  MESSAGES: 'messages',
  SERVICE_LEADS: 'service_leads',
  ANALYTICS: 'analytics',
  OFFERS: 'offers',
  BLOGS: 'blogs',
  PROJECTS: 'projects',
  KNOWLEDGE_BASE: 'knowledge_base',
} as const

// ─── Types ────────────────────────────────────────────────────────────────

export interface ContactFormDoc {
  id?: string
  name: string
  email: string
  phone?: string | null
  company?: string | null
  message: string
  source?: string
  pageUrl?: string | null
  read?: boolean
  createdAt?: Date
  updatedAt?: Date
}

export interface LeadDoc {
  id?: string
  sessionId?: string
  name?: string | null
  email?: string | null
  phone?: string | null
  businessType?: string | null
  organization?: string | null
  interest?: string | null
  leadSource?: string
  status?: string
  intentScore?: number
  notes?: string | null
  budget?: string | null
  requirements?: string | null
  createdAt?: Date
  updatedAt?: Date
}

export interface ConversationDoc {
  id?: string
  sessionId: string
  leadId?: string | null
  createdAt?: Date
  updatedAt?: Date
}

export interface MessageDoc {
  id?: string
  conversationId: string
  role: 'user' | 'assistant'
  content: string
  createdAt?: Date
}

export interface ServiceLeadDoc {
  id?: string
  service: string
  name: string
  email: string
  phone?: string | null
  businessType?: string | null
  budget?: string | null
  requirements: string
  status?: string
  createdAt?: Date
  updatedAt?: Date
}

export interface BlogDoc {
  id?: string
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage?: string
  author: string
  category: string
  tags: string[]
  published: boolean
  createdAt?: Date
  updatedAt?: Date
}

export interface ProjectDoc {
  id?: string
  title: string
  description: string
  industry: string
  technologies: string[]
  imageUrl?: string
  websiteUrl?: string
  caseStudyUrl?: string
  category: string
  featured: boolean
  createdAt?: Date
  updatedAt?: Date
}

export interface KnowledgeBaseDoc {
  id?: string
  category: string // 'company' | 'founder' | 'services' | 'technologies' | 'pricing' | 'faqs' | 'portfolio' | 'offers' | 'consultation' | 'contact' | 'industries'
  question: string  // The question/topic this entry addresses
  answer: string    // The detailed answer/content
  keywords: string[] // Search keywords for matching
  priority: number  // Higher = more important, default 0
  active: boolean   // Whether this entry is active
  createdAt?: Date
  updatedAt?: Date
}

// ─── Generic CRUD Helpers ────────────────────────────────────────────────

async function getCollection(name: string) {
  const db = await getDb()
  return db.collection(name)
}

export async function insertDoc<T extends Document>(collection: string, doc: T): Promise<string> {
  const col = await getCollection(collection)
  const result = await col.insertOne(doc)
  return result.insertedId
}

export async function findDoc<T extends Document>(
  collection: string,
  filter: Filter<Document>,
): Promise<T | null> {
  const col = await getCollection(collection)
  return (await col.findOne(filter)) as T | null
}

export async function findDocs<T extends Document>(
  collection: string,
  query: {
    filter?: Filter<Document>
    sort?: Sort
    skip?: number
    take?: number
  } = {},
): Promise<T[]> {
  const col = await getCollection(collection)
  return (await col.findMany(query)) as T[]
}

export async function updateDoc(
  collection: string,
  filter: Filter<Document>,
  update: Record<string, unknown>,
): Promise<void> {
  const col = await getCollection(collection)
  await col.updateOne(filter, { $set: update })
}

export async function updateDocs(
  collection: string,
  filter: Filter<Document>,
  update: Record<string, unknown>,
): Promise<void> {
  const col = await getCollection(collection)
  await col.updateMany(filter, { $set: update })
}

export async function countDocs(
  collection: string,
  filter?: Filter<Document>,
): Promise<number> {
  const col = await getCollection(collection)
  return col.countDocuments(filter)
}

export async function deleteDocs(
  collection: string,
  filter?: Filter<Document>,
): Promise<void> {
  const col = await getCollection(collection)
  await col.deleteMany(filter)
}

export async function aggregateDocs(
  collection: string,
  pipeline: Document[],
): Promise<Document[]> {
  const col = await getCollection(collection)
  return col.aggregate(pipeline)
}

// ─── Contact Forms ───────────────────────────────────────────────────────

export async function createContactForm(data: Omit<ContactFormDoc, 'id'>): Promise<string> {
  return insertDoc(COLLECTIONS.CONTACT_FORMS, {
    ...data,
    read: false,
    source: data.source || 'website',
    createdAt: new Date(),
    updatedAt: new Date(),
  })
}

export async function getContactForms(query: {
  search?: string
  unread?: boolean
  dateFrom?: string
  dateTo?: string
  page?: number
  limit?: number
} = {}): Promise<{ data: ContactFormDoc[]; total: number; totalPages: number }> {
  const { search, unread, dateFrom, dateTo, page = 1, limit = 20 } = query
  const filter: Filter<Document> = {}

  if (search) {
    filter.$or = [
      { name: { $regex: search } },
      { email: { $regex: search } },
      { message: { $regex: search } },
    ]
  }

  if (unread) filter.read = false

  if (dateFrom || dateTo) {
    filter.createdAt = {} as Record<string, unknown>
    if (dateFrom) (filter.createdAt as Record<string, unknown>).$gte = new Date(dateFrom)
    if (dateTo) {
      const d = new Date(dateTo)
      d.setHours(23, 59, 59, 999)
      ;(filter.createdAt as Record<string, unknown>).$lte = d
    }
  }

  const [data, total] = await Promise.all([
    findDocs<ContactFormDoc>(COLLECTIONS.CONTACT_FORMS, {
      filter,
      sort: { createdAt: -1 } as Sort,
      skip: (page - 1) * limit,
      take: limit,
    }),
    countDocs(COLLECTIONS.CONTACT_FORMS, filter),
  ])

  return { data, total, totalPages: Math.ceil(total / limit) }
}

// ─── Leads ───────────────────────────────────────────────────────────────

export async function createLead(data: Omit<LeadDoc, 'id'>): Promise<string> {
  return insertDoc(COLLECTIONS.LEADS, {
    ...data,
    status: data.status || 'new',
    intentScore: data.intentScore || 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  })
}

export async function getLeads(query: {
  search?: string
  status?: string
  interest?: string
  dateFrom?: string
  dateTo?: string
  page?: number
  limit?: number
} = {}): Promise<{ data: LeadDoc[]; total: number; totalPages: number }> {
  const { search, status, interest, dateFrom, dateTo, page = 1, limit = 20 } = query
  const filter: Filter<Document> = {}

  if (search) {
    filter.$or = [
      { name: { $regex: search } },
      { email: { $regex: search } },
      { phone: { $regex: search } },
      { organization: { $regex: search } },
    ]
  }

  if (status) filter.status = status
  if (interest) filter.interest = interest

  if (dateFrom || dateTo) {
    filter.createdAt = {} as Record<string, unknown>
    if (dateFrom) (filter.createdAt as Record<string, unknown>).$gte = new Date(dateFrom)
    if (dateTo) (filter.createdAt as Record<string, unknown>).$lte = new Date(dateTo)
  }

  const [data, total] = await Promise.all([
    findDocs<LeadDoc>(COLLECTIONS.LEADS, {
      filter,
      sort: { createdAt: -1 } as Sort,
      skip: (page - 1) * limit,
      take: limit,
    }),
    countDocs(COLLECTIONS.LEADS, filter),
  ])

  return { data, total, totalPages: Math.ceil(total / limit) }
}

export async function updateLead(id: string, data: Record<string, unknown>): Promise<void> {
  await updateDoc(COLLECTIONS.LEADS, { id } as Filter<Document>, data)
}

// ─── Conversations & Messages ────────────────────────────────────────────

export async function createConversation(data: { sessionId: string; leadId?: string }): Promise<string> {
  return insertDoc(COLLECTIONS.CONVERSATIONS, {
    ...data,
    createdAt: new Date(),
    updatedAt: new Date(),
  })
}

export async function addMessage(data: { conversationId: string; role: string; content: string }): Promise<string> {
  return insertDoc(COLLECTIONS.MESSAGES, {
    ...data,
    createdAt: new Date(),
  })
}

export async function getConversationWithMessages(id: string) {
  const conversation = await findDoc<ConversationDoc>(COLLECTIONS.CONVERSATIONS, {
    id,
  } as Filter<Document>)

  if (!conversation) return null

  const messages = await findDocs<MessageDoc>(COLLECTIONS.MESSAGES, {
    filter: { conversationId: id } as Filter<Document>,
    sort: { createdAt: 1 } as Sort,
  })

  let lead: LeadDoc | null = null
  if (conversation.leadId) {
    lead = await findDoc<LeadDoc>(COLLECTIONS.LEADS, {
      id: conversation.leadId,
    } as Filter<Document>)
  }

  return { ...conversation, messages, lead }
}

export async function getConversations(query: {
  search?: string
  dateFrom?: string
  dateTo?: string
  page?: number
  limit?: number
} = {}): Promise<{ data: Document[]; total: number; totalPages: number }> {
  const { search, dateFrom, dateTo, page = 1, limit = 20 } = query
  const filter: Filter<Document> = {}

  if (dateFrom || dateTo) {
    filter.createdAt = {} as Record<string, unknown>
    if (dateFrom) (filter.createdAt as Record<string, unknown>).$gte = new Date(dateFrom)
    if (dateTo) (filter.createdAt as Record<string, unknown>).$lte = new Date(dateTo)
  }

  const [conversations, total] = await Promise.all([
    findDocs<ConversationDoc>(COLLECTIONS.CONVERSATIONS, {
      filter,
      sort: { createdAt: -1 } as Sort,
      skip: (page - 1) * limit,
      take: limit,
    }),
    countDocs(COLLECTIONS.CONVERSATIONS, filter),
  ])

  // Enrich with lead info and last message
  const enriched = await Promise.all(
    conversations.map(async (conv) => {
      const messages = await findDocs<MessageDoc>(COLLECTIONS.MESSAGES, {
        filter: { conversationId: conv.id } as Filter<Document>,
        sort: { createdAt: -1 } as Sort,
        take: 1,
      })

      let lead: LeadDoc | null = null
      if (conv.leadId) {
        lead = await findDoc<LeadDoc>(COLLECTIONS.LEADS, {
          id: conv.leadId,
        } as Filter<Document>)
      }

      const allMessages = await findDocs<MessageDoc>(COLLECTIONS.MESSAGES, {
        filter: { conversationId: conv.id } as Filter<Document>,
        sort: { createdAt: 1 } as Sort,
      })

      return {
        id: conv.id,
        sessionId: conv.sessionId,
        leadName: lead?.name || 'Unknown',
        leadEmail: lead?.email || null,
        lastMessage: messages[0]?.content || null,
        messageCount: allMessages.length,
        createdAt: conv.createdAt,
      }
    }),
  )

  // Apply search filter on enriched data
  let filtered = enriched
  if (search) {
    const s = search.toLowerCase()
    filtered = enriched.filter(
      (c) =>
        c.sessionId?.toLowerCase().includes(s) ||
        c.leadName?.toLowerCase().includes(s) ||
        c.leadEmail?.toLowerCase().includes(s) ||
        c.lastMessage?.toLowerCase().includes(s),
    )
  }

  return {
    data: filtered,
    total,
    totalPages: Math.ceil(total / limit),
  }
}

// ─── Service Leads ───────────────────────────────────────────────────────

export async function createServiceLead(data: Omit<ServiceLeadDoc, 'id'>): Promise<string> {
  return insertDoc(COLLECTIONS.SERVICE_LEADS, {
    ...data,
    status: data.status || 'new',
    createdAt: new Date(),
    updatedAt: new Date(),
  })
}

export async function getServiceLeads(query: {
  service?: string
  page?: number
  limit?: number
} = {}): Promise<{ data: ServiceLeadDoc[]; total: number }> {
  const filter: Filter<Document> = {}
  if (query.service) filter.service = { $regex: query.service, $options: 'i' }

  const data = await findDocs<ServiceLeadDoc>(COLLECTIONS.SERVICE_LEADS, {
    filter,
    sort: { createdAt: -1 } as Sort,
    take: 100,
  })

  return { data, total: data.length }
}

// ─── Dashboard Analytics ─────────────────────────────────────────────────

export async function getDashboardStats() {
  const [totalLeads, totalConversations, totalContactForms, serviceLeads] = await Promise.all([
    countDocs(COLLECTIONS.LEADS),
    countDocs(COLLECTIONS.CONVERSATIONS),
    countDocs(COLLECTIONS.CONTACT_FORMS),
    countDocs(COLLECTIONS.SERVICE_LEADS),
  ])

  const now = new Date()
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

  const [newLeadsToday, unreadContactForms, newLeadsWeek] = await Promise.all([
    countDocs(COLLECTIONS.LEADS, { createdAt: { $gte: startOfDay } as Filter<Document> }),
    countDocs(COLLECTIONS.CONTACT_FORMS, { read: false }),
    countDocs(COLLECTIONS.LEADS, { createdAt: { $gte: sevenDaysAgo } as Filter<Document> }),
  ])

  return {
    totalLeads,
    totalConversations,
    totalContactForms,
    totalServiceLeads: serviceLeads,
    newLeadsToday,
    unreadContactForms,
    newLeadsWeek,
  }
}

export async function getLeadsByStatus() {
  const leads = await findDocs<LeadDoc>(COLLECTIONS.LEADS, { take: 10000 })
  const grouped: Record<string, number> = {}
  for (const lead of leads) {
    const status = lead.status || 'new'
    grouped[status] = (grouped[status] || 0) + 1
  }
  return Object.entries(grouped).map(([name, value]) => ({ name, value }))
}

export async function getLeadsByInterest() {
  const leads = await findDocs<LeadDoc>(COLLECTIONS.LEADS, { take: 10000 })
  const grouped: Record<string, number> = {}
  for (const lead of leads) {
    const interest = lead.interest || 'Unknown'
    if (interest) grouped[interest] = (grouped[interest] || 0) + 1
  }
  return Object.entries(grouped).map(([name, value]) => ({ name, value }))
}

export async function getConversationsOverTime() {
  const now = new Date()
  const result: { date: string; count: number }[] = []

  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
    const dateStr = d.toISOString().split('T')[0]
    const start = new Date(d.getFullYear(), d.getMonth(), d.getDate())
    const end = new Date(start.getTime() + 24 * 60 * 60 * 1000)

    const count = await countDocs(COLLECTIONS.CONVERSATIONS, {
      createdAt: { $gte: start, $lt: end } as Filter<Document>,
    })

    result.push({ date: dateStr, count })
  }

  return result
}

export async function getRecentLeads(take: number = 5) {
  return findDocs<LeadDoc>(COLLECTIONS.LEADS, {
    sort: { createdAt: -1 } as Sort,
    take,
  })
}

export async function getRecentContacts(take: number = 5) {
  return findDocs<ContactFormDoc>(COLLECTIONS.CONTACT_FORMS, {
    sort: { createdAt: -1 } as Sort,
    take,
  })
}

export async function getRecentServiceLeads(take: number = 5) {
  return findDocs<ServiceLeadDoc>(COLLECTIONS.SERVICE_LEADS, {
    sort: { createdAt: -1 } as Sort,
    take,
  })
}

// ─── Blog ────────────────────────────────────────────────────────────────

export async function createBlog(data: Omit<BlogDoc, 'id'>): Promise<string> {
  return insertDoc(COLLECTIONS.BLOGS, {
    ...data,
    createdAt: new Date(),
    updatedAt: new Date(),
  })
}

export async function getPublishedBlogs() {
  return findDocs<BlogDoc>(COLLECTIONS.BLOGS, {
    filter: { published: true } as Filter<Document>,
    sort: { createdAt: -1 } as Sort,
  })
}

export async function getBlogBySlug(slug: string) {
  return findDoc<BlogDoc>(COLLECTIONS.BLOGS, {
    slug,
  } as Filter<Document>)
}

// ─── Projects ────────────────────────────────────────────────────────────

export async function getProjects() {
  return findDocs<ProjectDoc>(COLLECTIONS.PROJECTS, {
    sort: { createdAt: -1 } as Sort,
  })
}

export async function getFeaturedProjects() {
  return findDocs<ProjectDoc>(COLLECTIONS.PROJECTS, {
    filter: { featured: true } as Filter<Document>,
    sort: { createdAt: -1 } as Sort,
  })
}

// ─── Knowledge Base ──────────────────────────────────────────────────────

export async function createKnowledgeEntry(
  data: Omit<KnowledgeBaseDoc, 'id' | 'createdAt' | 'updatedAt'>,
): Promise<string> {
  return insertDoc(COLLECTIONS.KNOWLEDGE_BASE, {
    ...data,
    createdAt: new Date(),
    updatedAt: new Date(),
  })
}

export async function getKnowledgeEntries(filter?: {
  category?: string
  active?: boolean
  search?: string
}): Promise<KnowledgeBaseDoc[]> {
  const query: { filter?: Filter<Document>; sort: Sort } = {
    sort: { priority: -1, createdAt: -1 } as Sort,
  }

  const conditions: Filter<Document>[] = []

  if (filter?.category) {
    conditions.push({ category: filter.category } as Filter<Document>)
  }
  if (filter?.active !== undefined) {
    conditions.push({ active: filter.active } as Filter<Document>)
  }
  if (filter?.search) {
    const s = filter.search
    conditions.push({
      $or: [
        { question: { $regex: s, $options: 'i' } },
        { answer: { $regex: s, $options: 'i' } },
        { keywords: { $regex: s, $options: 'i' } },
      ],
    } as Filter<Document>)
  }

  if (conditions.length > 0) {
    query.filter = conditions.length === 1 ? conditions[0] : ({ $and: conditions } as Filter<Document>)
  }

  return findDocs<KnowledgeBaseDoc>(COLLECTIONS.KNOWLEDGE_BASE, query)
}

export async function updateKnowledgeEntry(
  id: string,
  data: Partial<KnowledgeBaseDoc>,
): Promise<void> {
  await updateDoc(
    COLLECTIONS.KNOWLEDGE_BASE,
    { id } as Filter<Document>,
    { ...data, updatedAt: new Date() },
  )
}

export async function deleteKnowledgeEntry(id: string): Promise<void> {
  const col = await getCollection(COLLECTIONS.KNOWLEDGE_BASE)
  await col.deleteOne({ id })
}

export async function getActiveKnowledge(): Promise<KnowledgeBaseDoc[]> {
  return findDocs<KnowledgeBaseDoc>(COLLECTIONS.KNOWLEDGE_BASE, {
    filter: { active: true } as Filter<Document>,
    sort: { priority: -1, createdAt: -1 } as Sort,
  })
}

export async function searchKnowledge(query: string): Promise<KnowledgeBaseDoc[]> {
  return findDocs<KnowledgeBaseDoc>(COLLECTIONS.KNOWLEDGE_BASE, {
    filter: {
      $and: [
        { active: true } as Filter<Document>,
        {
          $or: [
            { question: { $regex: query, $options: 'i' } },
            { answer: { $regex: query, $options: 'i' } },
            { keywords: { $regex: query, $options: 'i' } },
          ],
        } as Filter<Document>,
      ],
    } as Filter<Document>,
    sort: { priority: -1 } as Sort,
  })
}