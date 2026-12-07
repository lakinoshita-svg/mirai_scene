import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { filterCatalog } from '../src/lib/catalogFilter.mjs';

test('occupation aliases preserve AND search and category boundaries', () => {
 const items = ['電車運転士','路線バス運転士','トラック運転手','タクシー運転手','宅配便配達員','スーパー店員（売場担当）','スーパーレジ係','ネットワークエンジニア']
  .map(name=>({name,category:name.includes('スーパー')?'販売・接客':'その他',entryTitle:'仕事の場面',description:'仕事体験',learningIds:['business'],cardTheme:'support'}));
 assert.equal(filterCatalog(items,{query:'運転手'}).length,5);
 assert.equal(filterCatalog(items,{query:'小売'}).length,2);
 assert.equal(filterCatalog(items,{query:'小売 レジ打ち'})[0].name,'スーパーレジ係');
 assert.equal(filterCatalog(items,{query:'運転手',category:'販売・接客'}).length,0);
 assert.equal(filterCatalog(items,{query:'ＩＴインフラ 通信'})[0].name,'ネットワークエンジニア');
 assert.equal(filterCatalog(items,{query:'林業'}).length,0);
});
test('300 entries preserve theme, learning and normalized AND search', () => {
 const items = Array.from({length:300},(_,i)=>({slug:`job-${i}`,name:`Web担当${i}`,category:'IT',cardTheme:i%2?'make':'solve',entryTitle:'仕組みを考える',description:'予約サイト',learningIds:i%3?['it']:['business']}));
 assert.equal(filterCatalog(items).length,300);
 assert.equal(filterCatalog(items,{interest:'solve'}).length,150);
 assert.equal(filterCatalog(items,{learning:'it',interest:'solve',query:'ＷＥＢ 予約'}).length,100);
 assert.equal(filterCatalog(items,{query:'存在しない語'}).length,0);
 for (const size of [8,9]) {
   const result=filterCatalog(items);
   const loaded=[];
   for(let start=0;start<result.length;start+=size) loaded.push(...result.slice(start,start+size));
   assert.equal(new Set(loaded.map(c=>c.slug)).size,300);
 }
});
test('HTML holds at most nine cards; index contains metadata only and every fragment exists', () => {
 const root=process.env.TEST_DIST || 'dist';
 const index=JSON.parse(fs.readFileSync(`${root}/catalog/index.json`,'utf8'));
 for(const page of ['index.html',...fs.readdirSync(`${root}/explore`,{withFileTypes:true}).filter(e=>e.isDirectory()).map(e=>`explore/${e.name}/index.html`)]) {
   const html=fs.readFileSync(`${root}/${page}`,'utf8');
   assert.ok((html.match(/data-career=/g)||[]).length<=9,page);
   assert.ok(html.includes('data-search'),page);
 }
 for(const c of index) {
   assert.ok(!('scenes' in c));
   assert.ok(fs.existsSync(`${root}/catalog/cards/${c.slug}/index.html`));
 }
});

test('field pages select their single category and scope multi-category all labels', () => {
 const root=process.env.TEST_DIST || 'dist';
 const index=JSON.parse(fs.readFileSync(`${root}/catalog/index.json`,'utf8'));
 for(const field of fs.readdirSync(`${root}/explore`,{withFileTypes:true}).filter(e=>e.isDirectory())) {
  const html=fs.readFileSync(`${root}/explore/${field.name}/index.html`,'utf8');
  const categories=[...new Set(index.filter(c=>c.learningIds.includes(field.name)).map(c=>c.category))];
  const expected=categories.length===1?categories[0]:'すべて';
  assert.ok(html.includes(`data-default-category="${expected}"`),field.name);
  const buttons=[...html.matchAll(/<button\b([^>]*data-category-filter[^>]*)>(.*?)<\/button>/g)];
  const selected=buttons.filter(b=>b[1].includes('aria-pressed="true"'));
  assert.equal(selected.length,1,field.name);
  assert.ok(selected[0][1].includes(`data-category-filter="${expected}"`));
  if(categories.length===1) assert.equal(buttons.length,1,field.name);
  else assert.equal(selected[0][2],'この学びの分野のすべて');
 }
 const home=fs.readFileSync(`${root}/index.html`,'utf8');
 assert.ok(home.includes('data-default-category="すべて"'));
});
