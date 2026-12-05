const {test}=require('node:test'), assert=require('node:assert/strict');
const a=require('./core'), bike=require('./examples/bicycle-count.json'), route=require('./examples/gallery-route.json'), ticket=require('./examples/screening-pass.json');
test('authored records cover three distinct image purposes for each visual',()=>{
 for(const ex of [bike,route,ticket]){
  assert.equal(a.validate(ex),ex);
  assert.deepEqual(new Set(ex.contexts.map(c=>c.purpose)),new Set(['informative','functional','decorative']));
  for(const i of ex.visual.items)assert.ok(a.describe(ex.visual).includes(i.label+': '+i.value));
 }
});
test('an explicit empty attribute is serialised and quotes are escaped',()=>{
 assert.equal(a.attribute(''),'alt=""');
 assert.equal(a.attribute('Mary & "Lee" <3'),'alt="Mary &amp; &quot;Lee&quot; &lt;3"');
});
test('drafts are isolated by exercise and context and restored on return',()=>{
 const n=a.createNotebook();n.draft('bike','story').text='Peak on Wednesday';
 n.draft('bike','label').empty=true;
 assert.equal(n.draft('bike','story').text,'Peak on Wednesday');
 assert.equal(n.draft('route','story').text,'');assert.equal(n.draft('bike','label').empty,true);
 assert.equal(n.draft('bike','story').empty,false);
});
test('invalid blank functional references or inconsistent charts fail validation',()=>{
 const copy=structuredClone(bike);copy.contexts[2].reference='';assert.throws(()=>a.validate(copy));
 const chart=structuredClone(bike);chart.visual.items[0].value=-1;assert.throws(()=>a.validate(chart));
});
