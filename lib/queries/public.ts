import { createClient } from '@/lib/supabase/server'

export async function getPublicStats() {
  const supabase = await createClient()

  const [
    issues,
    articles,
  ] = await Promise.all([
    supabase.from('issues').select('id', { count: 'exact', head: true }).eq('is_published', true),
    supabase.from('articles').select('id', { count: 'exact', head: true }).eq('is_published', true),
  ])

  return {
    publishedIssues: issues.count ?? 0,
    publishedArticles: articles.count ?? 0,
  }
}
