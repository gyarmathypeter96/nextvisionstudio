import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {test} from 'node:test';
import {build} from 'esbuild';
const source=await readFile('src/components/MonthlyContentPackages.astro','utf8');
const compiled=await build({stdin:{contents:source.match(/<script>([\s\S]*?)<\/script>/)[1],loader:'ts'},bundle:true,write:false,platform:'browser'});
const script=compiled.outputFiles[0].text;
function fixture(){
 const listeners={},label={textContent:''},summary={hidden:true,querySelector:()=>label};
 const form={elements:{service:{value:'',dispatchEvent:()=>{}},message:{value:'Please keep the project brief I already wrote.'},content_package:{value:''}},querySelector:()=>summary};
 const link={dataset:{contentPlanName:'Full Monthly Content',contentPlanPrice:'790'},addEventListener:(n,f)=>listeners[n]=f};
 form.querySelector=s=>s.includes('service')?form.elements.service:s.includes('content_package')?form.elements.content_package:null;
 const document={querySelector:s=>s==='#contact-form form'?form:s==='[data-package-summary]'?summary:null,querySelectorAll:s=>s.includes('data-content-plan')?[link]:[]};
 vm.runInNewContext(script,{document,Event:class{constructor(type){this.type=type}}});
 return{form,summary,label,click:()=>listeners.click()};
}
test('choosing a package preserves an existing project brief',()=>{const f=fixture();f.click();assert.equal(f.form.elements.message.value,'Please keep the project brief I already wrote.');assert.equal(f.form.elements.service.value,'Monthly Social Media Content');assert.equal(f.summary.hidden,false)});
test('the package uses the current price in the summary and CRM context',()=>{const f=fixture();f.click();assert.equal(f.label.textContent,'Full Monthly Content · €790 / month');assert.equal(f.form.elements.content_package.value,'Full Monthly Content: EUR 790 per month')});
