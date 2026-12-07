const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const h=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
const start=h.indexOf('function createSignature('),end=h.indexOf('(function(){',start);assert.ok(start>=0&&end>start);
const core=h.slice(start,end);
const tests=`
const timeIso='2026-12-07T08:00:00.000Z',text='窗外的光。',deck=legacyCards.slice(),signature=createSignature(text,deck,timeIso);
const r={id:'LOOK-20261207-160000-'+signature.slice(0,6),text,deck,timeIso,signature};
const raw=JSON.stringify([r,{...r,text:'tampered'}]);
const checks={valid:legacyValid(r),tampered:!legacyValid({...r,text:'tampered'}),duplicateCard:!legacyValid({...r,deck:[...deck.slice(0,51),deck[0]]}),invalidDate:!legacyValid({...r,timeIso:'bad'}),mixed:inspectLegacy(raw).valid.length===1&&inspectLegacy(raw).invalid===1,rawPreserved:inspectLegacy(raw).raw===raw,malformed:inspectLegacy('{').error,empty:inspectLegacy(null).valid.length===0,converted:legacyDeck(r).length===52&&legacyDeck(r)[0]==='A♠'&&legacyDeck(r).every((c,i)=>c===deck[i].slice(1)+deck[i][0])};
checks;`;
const checks=vm.runInNewContext(core+tests,{}, {timeout:1000});for(const [name,ok] of Object.entries(checks)){assert.ok(ok,name);console.log('PASS',name)}
