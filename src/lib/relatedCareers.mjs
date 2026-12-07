const common = (left = [], right = []) => left.filter(value => right.includes(value)).length;

/**
 * 全体を通して紹介回数を分散し、別職種の体験へつなぐ。
 * 回答や適性は使用しない。入力順に依存せず、同じ公開原稿なら同じ結果になる。
 * @template {{slug:string,name:string,cardTheme:string,interests:string[],learningIds:string[]}} T
 * @param {T[]} careers
 * @returns {Map<string, T[]>}
 */
export function buildRelatedCareers(careers) {
  const ordered = [...careers].sort((a,b) => a.slug.localeCompare(b.slug));
  const uses = new Map(ordered.map(c => [c.slug, 0]));
  const result = new Map();
  for (const career of ordered) {
    const related = [];
    const candidates = ordered.filter(c => c.slug !== career.slug && c.name !== career.name);
    const relevance = c => common(c.interests, career.interests) + common(c.learningIds, career.learningIds) * 2 + Number(c.cardTheme === career.cardTheme);
    for (let slot = 0; slot < 2; slot++) {
      const available = candidates.filter(c => !related.some(r => r.name === c.name));
      const matching = available.filter(c => relevance(c) > 0);
      const pool = matching.length ? matching : available;
      // 興味・学びに接点のある候補内で、掲載順ではなく紹介回数を先に均す。
      pool.sort((a,b) => uses.get(a.slug) - uses.get(b.slug) || relevance(b) - relevance(a) || a.slug.localeCompare(b.slug));
      if (!pool.length) break;
      related.push(pool[0]);
      uses.set(pool[0].slug, uses.get(pool[0].slug) + 1);
    }
    result.set(career.slug, related);
  }
  return result;
}
