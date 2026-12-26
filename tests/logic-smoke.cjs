const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const code=fs.readFileSync(require('node:path').join(__dirname,'../app.js'),'utf8');
const elements=new Map(),storage={};
function attrs(s){return Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]))}
class El{constructor(id){this.id=id;this.value='';this.min='';this.max='';this.checked=false;this.events={};this.dataset={};this.classList={remove(){},contains(){return false},toggle(){return false}};this._html='';this._checks=[]}
 set innerHTML(v){this._html=v;this._checks=[];for(const m of v.matchAll(/<([\w-]+)\b([^>]*?)>/g)){const [tag,a]=[m[1],attrs(m[2])];let e=a.id?new El(a.id):new El('');if(a.id)elements.set(a.id,e);if(a.value!==undefined)e.value=a.value;if(a.min!==undefined)e.min=a.min;if(a.max!==undefined)e.max=a.max;if(tag==='select')e.value=a.id==='instrument'?'cash':'USD';if(a['data-sop']!==undefined){e.dataset.sop=a['data-sop'];e.checked=/\bchecked\b/.test(m[2]);e.type='sop';this._checks.push(e)}else if(/\bdata-risk\b/.test(m[2])){e.type='risk';this._checks.push(e)}}}
 get innerHTML(){return this._html}addEventListener(k,fn){this.events[k]=fn}querySelectorAll(s){let xs=this._checks.filter(x=>s.includes(x.type));return s.includes(':checked')?xs.filter(x=>x.checked):xs}setAttribute(){}contains(){return false}showModal(){}close(){}}
for(const id of ['page','navigation','progress','progressText','progressCaption','crumb','menuButton','resetBtn','resetDialog','cancelReset','confirmReset'])elements.set(id,new El(id));
const document={getElementById:id=>elements.get(id)||null,querySelector:()=>new El('sidebar'),addEventListener(){},createElement:()=>new El(''),body:{appendChild(){}}};
const loc={hash:'#home'};const ctx={console,document,location:loc,window:{addEventListener(){},scrollTo(){},print(){}},localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v},navigator:{},Intl,Math,Number,JSON,Set,FormData:class {get(){return String(ctx.answer)}}};vm.createContext(ctx);vm.runInContext(code,ctx);
const run=s=>vm.runInContext(s,ctx);const el=id=>elements.get(id);const set=(id,v)=>el(id).value=String(v);const tool=(id)=>{loc.hash='#tool-'+id;run('render()');return el('exercise')};
assert.equal((el('page').innerHTML.match(/class="module-card"/g)||[]).length,6);
assert.equal(Math.round(run('fv(100,7,42)')),304371);assert.equal(Math.round(run('fv(100,7,30)')),121997);assert.equal(run('fv(100,0,42)'),50400);assert(run('fv(100,-5,42)')<50400);
let e=tool('waiting');assert.match(el('wResult').innerHTML,/\$304,371/);set('rate',0);e.events.input();assert.match(el('wResult').innerHTML,/\$14,400/);set('rate',-5);e.events.input();assert.match(el('wResult').innerHTML,/Loss/);
e=tool('planner');assert.match(el('pResult').innerHTML,/\$180/);set('income',100);e.events.input();assert.match(el('pResult').innerHTML,/exceeds income/);set('pc','INR');e.events.input();assert.match(el('pResult').innerHTML,/₹/);
e=tool('reserve');assert.match(el('rResult').innerHTML,/\$5,400/);set('contrib',0);e.events.input();assert.match(el('rResult').innerHTML,/No contribution set/);
e=tool('career');assert.match(el('cResult').innerHTML,/\$6,900/);assert.match(el('cResult').innerHTML,/\$9,900/);
e=tool('invest');set('instrument','private');e.events.input();assert.match(el('iResult').innerHTML,/Property, leverage/);e._checks[0].checked=true;e.events.input();assert.match(el('iResult').innerHTML,/1\/5/);
e=tool('sop');assert.equal(el('sopCount').textContent,'0/15');e._checks[0].checked=true;e._checks[0].events.change();assert.equal(el('sopCount').textContent,'1/15');assert.match(storage['fls-v1-progress'],/"0-0":true/);
for(let i=1;i<=6;i++){loc.hash='#module-'+i;run('render()');assert(el('page').innerHTML.includes('Check your understanding'));ctx.answer=[1,0,1,2,1,2][i-1];el('quiz').events.submit({preventDefault(){},target:{}});assert.match(el('feedback').textContent,/Correct/)}assert.equal(el('progressText').textContent,'6/6');
loc.hash='#resources';run('render()');assert.equal((el('page').innerHTML.match(/class="resource-card"/g)||[]).length,6);
console.log('PASS: 6 module routes and quizzes, 6 exercises, compounding (positive/zero/negative), stipend deficit/currency, emergency target, offer comparisons, investment checklist, SOP progress and local persistence. DOM shim; browser UI not exercised.');
assert.match(run('buildPrintReport("resources")'),/Resource directory/);
loc.hash='#home';run('render()');assert.match(el('page').innerHTML,/Print learning record/);assert.match(run('buildPrintReport("progress")'),/6 \/ 6/);
for(let i=1;i<=6;i++){loc.hash='#module-'+i;run('render()');assert.match(el('page').innerHTML,/Print module study sheet/);const report=run('buildPrintReport("module")');assert.match(report,/Knowledge check/);assert.match(report,/Core concepts/);assert.match(report,/pr-note-lines/)}
for(const [id,expected] of [['waiting','304,371'],['planner','180'],['reserve','5,400'],['career','6,900'],['invest','Return source'],['sop','1 / 15']]){tool(id);assert.match(el('exercise').innerHTML,/Print \/ save PDF/);assert(run('buildPrintReport("exercise")').includes(expected),id+' report')}
e=tool('planner');set('income',100);e.events.input();assert.match(run('buildPrintReport("exercise")'),/exceeds income/);
e=tool('invest');e._checks[0].checked=true;e.events.input();assert.match(run('buildPrintReport("exercise")'),/pr-square">✓/);
console.log('PASS: all six exercise print reports, six module study sheets, resource guide and progress record, live amounts, deficit and checklist state.');
