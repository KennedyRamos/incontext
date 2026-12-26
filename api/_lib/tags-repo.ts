import { and, asc, eq, exists, lt, notExists, sql } from 'drizzle-orm'
import { db } from './db.js'
import { tags, wordTags } from './schema.js'

export async function listTags(userId: string) {
  return db
    .select({ id: tags.id, name: tags.name })
    .from(tags)
    .where(
      and(
        eq(tags.userId, userId),
        exists(
          db
            .select({ one: sql`1` })
            .from(wordTags)
            .where(eq(wordTags.tagId, tags.id)),
        ),
      ),
    )
    .orderBy(asc(tags.name))
}

export async function deleteTag(userId: string, id: string) {
  const [deleted] = await db
    .delete(tags)
    .where(and(eq(tags.id, id), eq(tags.userId, userId)))
    .returning({ id: tags.id })

  return deleted ?? null
}

export async function deleteOrphanTags(userId: string) {
  const threshold = new Date(Date.now() - 60_000).toISOString()

  try {
    await db
      .delete(tags)
      .where(
        and(
          eq(tags.userId, userId),
          lt(tags.createdAt, threshold),
          notExists(
            db
              .select({ one: sql`1` })
              .from(wordTags)
              .where(eq(wordTags.tagId, tags.id)),
          ),
        ),
      )
  } catch (error) {
    console.error(error)
  }
}