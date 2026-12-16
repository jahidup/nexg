import { MongoClient, ObjectId, type Filter, type Sort, type UpdateFilter, type Document } from 'mongodb'

// ─── In-Memory Fallback Store ────────────────────────────────────────────
// Used when MONGODB_URI is not configured (local dev / sandbox)

interface MemoryDoc extends Document {
  _id: string
  [key: string]: unknown
}

class MemoryCollection {
  private docs: Map<string, MemoryDoc> = new Map()
  private autoId = 0

  private nextId(): string {
    this.autoId++
    return `mem_${this.autoId}_${Date.now().toString(36)}`
  }

  async findOne(filter: Filter<MemoryDoc>): Promise<MemoryDoc | null> {
    for (const doc of this.docs.values()) {
      if (this.matchesFilter(doc, filter)) return { ...doc }
    }
    return null
  }

  async findMany(query: {
    filter?: Filter<MemoryDoc>
    sort?: Sort
    skip?: number
    take?: number
  }): Promise<MemoryDoc[]> {
    let results = Array.from(this.docs.values())

    if (query.filter) {
      results = results.filter((d) => this.matchesFilter(d, query.filter))
    }

    if (query.sort) {
      const sortEntries = Object.entries(query.sort)
      results.sort((a, b) => {
        for (const [key, order] of sortEntries) {
          const aVal = String(a[key] || '')
          const bVal = String(b[key] || '')
          const cmp = aVal.localeCompare(bVal)
          if (cmp !== 0) return order === 1 ? cmp : -cmp
        }
        return 0
      })
    }

    const skip = query.skip || 0
    const take = query.take || results.length
    return results.slice(skip, skip + take).map((d) => ({ ...d }))
  }

  async insertOne(doc: Omit<MemoryDoc, '_id'>): Promise<{ insertedId: string }> {
    const id = this.nextId()
    const newDoc = { ...doc, _id: id, createdAt: doc.createdAt || new Date(), updatedAt: doc.updatedAt || new Date() } as MemoryDoc
    this.docs.set(id, newDoc)
    return { insertedId: id }
  }

  async updateOne(filter: Filter<MemoryDoc>, update: UpdateFilter<MemoryDoc>): Promise<void> {
    for (const doc of this.docs.values()) {
      if (this.matchesFilter(doc, filter)) {
        if (update.$set) {
          Object.assign(doc, update.$set, { updatedAt: new Date() })
        }
        return
      }
    }
  }

  async updateMany(filter: Filter<MemoryDoc>, update: UpdateFilter<MemoryDoc>): Promise<void> {
    for (const doc of this.docs.values()) {
      if (this.matchesFilter(doc, filter)) {
        if (update.$set) {
          Object.assign(doc, update.$set, { updatedAt: new Date() })
        }
      }
    }
  }

  async countDocuments(filter?: Filter<MemoryDoc>): Promise<number> {
    if (!filter) return this.docs.size
    let count = 0
    for (const doc of this.docs.values()) {
      if (this.matchesFilter(doc, filter)) count++
    }
    return count
  }

  async deleteMany(filter?: Filter<MemoryDoc>): Promise<void> {
    if (!filter) {
      this.docs.clear()
      return
    }
    for (const [id, doc] of this.docs.entries()) {
      if (this.matchesFilter(doc, filter)) {
        this.docs.delete(id)
      }
    }
  }

  async aggregate(pipeline: Document[]): Promise<Document[]> {
    // Basic aggregate support for group operations
    let results = Array.from(this.docs.values()) as Document[]

    for (const stage of pipeline) {
      if (stage.$match) {
        results = results.filter((d) => this.matchesFilter(d as MemoryDoc, stage.$match as Filter<MemoryDoc>))
      }
      if (stage.$group) {
        const groupKey = stage.$group._id
        const groupField = stage.$group._count?.toString()
        if (typeof groupKey === 'string') {
          const grouped = new Map<string, number>()
          for (const doc of results) {
            const key = String(doc[groupKey] || 'unknown')
            grouped.set(key, (grouped.get(key) || 0) + 1)
          }
          results = Array.from(grouped.entries()).map(([k, v]) => ({
            [groupKey]: k,
            [groupField || 'count']: v,
          }))
        }
      }
      if (stage.$sort) {
        const [sortKey, sortDir] = Object.entries(stage.$sort)[0] as [string, number]
        results.sort((a, b) => {
          const aVal = a[sortKey] || ''
          const bVal = b[sortKey] || ''
          return sortDir === 1 ? String(aVal).localeCompare(String(bVal)) : String(bVal).localeCompare(String(aVal))
        })
      }
    }

    return results
  }

  private matchesFilter(doc: MemoryDoc, filter: Filter<MemoryDoc>): boolean {
    if (!filter || typeof filter !== 'object') return true

    for (const [key, value] of Object.entries(filter)) {
      if (key === '$or') {
        const conditions = value as Filter<MemoryDoc>[]
        if (!conditions.some((c) => this.matchesFilter(doc, c))) return false
        continue
      }
      if (key === '$and') {
        const conditions = value as Filter<MemoryDoc>[]
        if (!conditions.every((c) => this.matchesFilter(doc, c))) return false
        continue
      }
      if (key === '$in') {
        if (!Array.isArray(value) || !value.includes(doc[key] as never)) return false
        continue
      }
      if (key === '$ne') {
        if (doc[key] === value) return false
        continue
      }
      if (key === '$exists') {
        if (value) {
          if (doc[key] === undefined) return false
        } else {
          if (doc[key] !== undefined) return false
        }
        continue
      }

      const docVal = doc[key]
      const filterVal = value as Record<string, unknown>

      if (typeof filterVal === 'object' && filterVal !== null) {
        if ('$regex' in filterVal) {
          const regex = new RegExp(String(filterVal.$regex), String(filterVal.$options || 'i'))
          if (!regex.test(String(docVal || ''))) return false
        } else if ('$gte' in filterVal) {
          if (!(docVal instanceof Date) || docVal < (filterVal.$gte as Date)) return false
        } else if ('$gt' in filterVal) {
          if (!(docVal instanceof Date) || docVal <= (filterVal.$gt as Date)) return false
        } else if ('$lte' in filterVal) {
          if (!(docVal instanceof Date) || docVal > (filterVal.$lte as Date)) return false
        } else if ('$lt' in filterVal) {
          if (!(docVal instanceof Date) || docVal >= (filterVal.$lt as Date)) return false
        } else if ('$contains' in filterVal) {
          if (!String(docVal || '').toLowerCase().includes(String(filterVal.$contains).toLowerCase())) return false
        } else if ('$not' in filterVal) {
          if (this.matchesFilter(doc, filterVal.$not as Filter<MemoryDoc>)) return false
        } else if ('$nin' in filterVal) {
          const nin = filterVal.$nin as unknown[]
          if (nin.includes(docVal)) return false
        }
      } else {
        if (docVal !== filterVal) return false
      }
    }

    return true
  }
}

// ─── MongoDB Client Singleton ────────────────────────────────────────────

let client: MongoClient | null = null
let memoryCollections: Record<string, MemoryCollection> = {}

function getMemoryCollection(name: string): MemoryCollection {
  if (!memoryCollections[name]) {
    memoryCollections[name] = new MemoryCollection()
  }
  return memoryCollections[name]
}

export async function getDb(): Promise<{
  isMongo: boolean
  collection: (name: string) => {
    findOne: (filter: Filter<Document>) => Promise<Document | null>
    findMany: (query: { filter?: Filter<Document>; sort?: Sort; skip?: number; take?: number }) => Promise<Document[]>
    insertOne: (doc: Document) => Promise<{ insertedId: string }>
    updateOne: (filter: Filter<Document>, update: UpdateFilter<Document>) => Promise<void>
    updateMany: (filter: Filter<Document>, update: UpdateFilter<Document>) => Promise<void>
    countDocuments: (filter?: Filter<Document>) => Promise<number>
    deleteMany: (filter?: Filter<Document>) => Promise<void>
    aggregate: (pipeline: Document[]) => Promise<Document[]>
  }
}> {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    // No MongoDB URI configured — use in-memory fallback
    return {
      isMongo: false,
      collection: (name: string) => getMemoryCollection(name),
    }
  }

  if (!client) {
    try {
      client = new MongoClient(uri, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
      })
      await client.connect()
      console.log('[MongoDB] Connected successfully')
    } catch (err) {
      console.error('[MongoDB] Connection failed, using in-memory fallback:', err)
      client = null
      return {
        isMongo: false,
        collection: (name: string) => getMemoryCollection(name),
      }
    }
  }

  const db = client.db()

  return {
    isMongo: true,
    collection: (name: string) => {
      const col = db.collection(name)

      return {
        async findOne(filter: Filter<Document>) {
          const doc = await col.findOne(filter)
          if (!doc) return null
          // Convert ObjectId to string for JSON serialization
          return { ...doc, id: doc._id.toString(), _id: doc._id.toString() }
        },

        async findMany(query: { filter?: Filter<Document>; sort?: Sort; skip?: number; take?: number }) {
          let cursor = col.find(query.filter || {})
          if (query.sort) cursor = cursor.sort(query.sort)
          if (query.skip) cursor = cursor.skip(query.skip)
          if (query.take) cursor = cursor.limit(query.take)
          const docs = await cursor.toArray()
          return docs.map((d) => ({ ...d, id: d._id.toString(), _id: d._id.toString() }))
        },

        async insertOne(doc: Document) {
          const { _id, id, ...rest } = doc as Document & { _id?: unknown; id?: string }
          const result = await col.insertOne({ ...rest, createdAt: rest.createdAt || new Date(), updatedAt: rest.updatedAt || new Date() })
          return { insertedId: result.insertedId.toString() }
        },

        async updateOne(filter: Filter<Document>, update: UpdateFilter<Document>) {
          await col.updateOne(filter, { ...update, $set: { ...(update.$set || {}), updatedAt: new Date() } })
        },

        async updateMany(filter: Filter<Document>, update: UpdateFilter<Document>) {
          await col.updateMany(filter, { ...update, $set: { ...(update.$set || {}), updatedAt: new Date() } })
        },

        async countDocuments(filter?: Filter<Document>) {
          return col.countDocuments(filter || {})
        },

        async deleteMany(filter?: Filter<Document>) {
          await col.deleteMany(filter || {})
        },

        async aggregate(pipeline: Document[]) {
          const docs = await col.aggregate(pipeline).toArray()
          return docs.map((d) => ({ ...d, _id: d._id.toString() }))
        },
      }
    },
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────

export { ObjectId }

export function createObjectId(): string {
  return new ObjectId().toString()
}