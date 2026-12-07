import test from 'node:test';
import assert from 'node:assert/strict';
import {createTaskQueue} from '../src/lib/taskQueue.mjs';
import {buildRelatedCareers} from '../src/lib/relatedCareers.mjs';
import {filterCatalog} from '../src/lib/catalogFilter.mjs';

test('school-age search names locate the intended occupations without mixing roles',()=>{
 const names=['医師（内科医）','小学校教諭','Webエンジニア','保育士','看護師'];
 const items=names.map(name=>({name,category:'仕事',entryTitle:'ひと場面',description:'仕事体験',learningIds:[],cardTheme:'support'}));
 for(const [query,name] of [['医者',names[0]],['お医者さん',names[0]],['小学校の先生',names[1]],['プログラマー',names[2]],['保育園の先生',names[3]]])assert.deepEqual(filterCatalog(items,{query}).map(c=>c.name),[name]);
 assert.equal(filterCatalog(items,{query:'幼稚園の先生'}).length,0);
});

test('queued requests keep the global limit across batches and recover from failure',async()=>{
 const run=createTaskQueue(6);let active=0,peak=0;
 const work=i=>run(async()=>{active++;peak=Math.max(peak,active);try{await new Promise(resolve=>setTimeout(resolve,1));if(i===12)throw Error('offline');return i;}finally{active--;}});
 const first=Array.from({length:30},(_,i)=>work(i));
 const second=Array.from({length:30},(_,i)=>work(i+30));
 const result=await Promise.allSettled([...first,...second]);
 assert.equal(peak,6);assert.equal(active,0);
 assert.equal(result[12].status,'rejected');assert.equal(result[59].value,59);
 assert.equal(await run(()=>42),42);
});

test('related experiences spread exposure, exclude the same role and are deterministic',()=>{
 const careers=Array.from({length:344},(_,i)=>({slug:`career-${String(i).padStart(3,'0')}`,name:`職種${i%84}`,cardTheme:`theme${i%4}`,interests:[`theme${i%4}`],learningIds:[`field${i%8}`]}));
 const result=buildRelatedCareers(careers),reverse=buildRelatedCareers([...careers].reverse()),uses=new Map();
 for(const career of careers){
   const related=result.get(career.slug);assert.equal(related.length,2);
   assert.equal(new Set(related.map(c=>c.name)).size,2);
   assert.ok(related.every(c=>c.name!==career.name&&c.interests.some(t=>career.interests.includes(t))));
   assert.deepEqual(related.map(c=>c.slug),reverse.get(career.slug).map(c=>c.slug));
   for(const c of related)uses.set(c.slug,(uses.get(c.slug)||0)+1);
 }
 assert.equal(uses.size,344);assert.ok(Math.max(...uses.values())<=4);
 assert.deepEqual(buildRelatedCareers([careers[0]]).get(careers[0].slug),[]);
});
