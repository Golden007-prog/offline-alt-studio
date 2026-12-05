(function () {
  const kinds=['bars','route','ticket'];
  const purposes=['informative','decorative','functional'];
  const text=v=>typeof v==='string' && v.trim().length>0;
  function validate(exercise) {
    if (!exercise || typeof exercise.id!=='string' || !/^[a-z][a-z0-9-]*$/.test(exercise.id) || !text(exercise.title)) throw Error('Invalid exercise identity.');
    const v=exercise.visual;
    if (!v || !kinds.includes(v.kind) || !text(v.title) || !text(v.description) || !Array.isArray(v.items) || v.items.length<2 || v.items.length>6) throw Error('Invalid visual.');
    for (const i of v.items) {
      if (!i || !text(i.label) || (v.kind==='bars' ? !Number.isFinite(i.value) || i.value<0 : !text(i.value))) throw Error('Invalid visual item.');
    }
    if(v.kind==='bars' && !v.items.some(i=>i.value>0))throw Error('Bar chart needs a positive value.');
    const contexts=exercise.contexts;
    if (!Array.isArray(contexts) || contexts.length<2 || new Set(contexts.map(c=>c.id)).size!==contexts.length) throw Error('Add distinct contexts.');
    for(const c of contexts) {
      if(!text(c.id)||!/^[a-z][a-z0-9-]*$/.test(c.id)||!text(c.name)||!text(c.placement)||!text(c.nearby)||!text(c.reason)||!purposes.includes(c.purpose))throw Error('Invalid context.');
      if(c.purpose==='decorative' ? c.reference!=='' : !text(c.reference)) throw Error('Reference must fit the image purpose.');
    }
    return exercise;
  }
  function describe(visual) {
    return visual.title+'. '+visual.description+' '+visual.items.map(i=>i.label+': '+i.value).join('; ')+'.';
  }
  function attribute(value) {
    const escapes={'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'};
    return 'alt="'+value.replace(/[&"<>]/g,ch=>escapes[ch])+'"';
  }
  function createNotebook() {
    const drafts=new Map();
    function draft(exerciseId,contextId){
      const key=JSON.stringify([exerciseId,contextId]);
      if(!drafts.has(key))drafts.set(key,{text:'',empty:false,revealed:false});
      return drafts.get(key);
    }
    return {draft};
  }
  const api={validate,describe,attribute,createNotebook};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.AltStudio=api;
})();
