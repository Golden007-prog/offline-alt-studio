(() => {
  const api=globalThis.AltStudio, entries=globalThis.EXAMPLES, notebook=api.createNotebook();
  const el=id=>document.getElementById(id);
  function node(tag,text){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;}
  function container(cls){const d=node('div');d.className=cls;return d;}
  let item,context,draft;
  function draw(v) {
    const parts=[node('h3',v.title)];
    if(v.kind==='bars'){
      const bars=container('bars'), labels=container('labels'), max=Math.max(...v.items.map(i=>i.value));
      for(const row of v.items){const bar=node('span',row.value);bar.className='bar';bar.style.height=(100*row.value/max)+'%';bars.append(bar);labels.append(node('span',row.label));}
      parts.push(bars,labels);
    } else if(v.kind==='route'){
      const route=container('route');
      v.items.forEach((i,index)=>{if(index)route.append(node('span','→'));const stop=container('stop');stop.append(node('b',i.label),node('span',i.value));route.append(stop);});
      parts.push(route);
    } else {
      const ticket=container('ticket');for(const i of v.items)ticket.append(node('span',i.label),node('b',i.value));parts.push(ticket);
    }
    el('art').replaceChildren(...parts);
    el('description').textContent=api.describe(v);
  }
  function feedback() {
    el('feedback').hidden=!draft.revealed;if(!draft.revealed)return;
    el('purpose').textContent='Image purpose · '+context.purpose;
    el('your-version').textContent=draft.empty?api.attribute(''):draft.text.trim()?api.attribute(draft.text):'No alternative drafted.';
    el('reference').textContent=api.attribute(context.reference);
    el('reason').textContent=context.reason;
  }
  function showContext(){
    context=item.contexts.find(c=>c.id===el('context').value);
    draft=notebook.draft(item.id,context.id);
    el('placement').textContent=context.placement;el('nearby').textContent=context.nearby;
    el('draft').value=draft.text;el('empty').checked=draft.empty;el('draft').disabled=draft.empty;
    feedback();
  }
  function showExercise(){
    item=entries.find(c=>c.id===el('exercise').value);el('visual-title').textContent=item.title;draw(item.visual);
    el('context').replaceChildren(...item.contexts.map(c=>new Option(c.name,c.id)));
    showContext();
  }
  for(const e of entries)el('exercise').add(new Option(e.title,e.id));
  el('exercise').addEventListener('change',showExercise);el('context').addEventListener('change',showContext);
  el('draft').addEventListener('input',()=>{draft.text=el('draft').value;feedback();});
  el('empty').addEventListener('change',()=>{draft.empty=el('empty').checked;el('draft').disabled=draft.empty;feedback();});
  el('review').addEventListener('click',()=>{draft.revealed=true;feedback();el('purpose').focus();});
  el('next').addEventListener('click',()=>{const next=(el('context').selectedIndex+1)%item.contexts.length;el('context').selectedIndex=next;showContext();el('context').focus();});
  showExercise();
})();
