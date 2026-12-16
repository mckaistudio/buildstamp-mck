import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
// Run only against your trusted local checkout. No external dependencies.
const html = readFileSync(new URL('./BuildStamp_MCK.html',import.meta.url),'utf8');
const source = html.match(/const Core=\(\(\)=>\{[\s\S]*?\n\}\)\(\);/);
assert.ok(source,'Review the Core extraction boundary after a refactor');
const core = runInNewContext(source[0]+'\nCore', {crypto,Blob,TextEncoder,TextDecoder,structuredClone,console,setTimeout,clearTimeout});
const tests=await core.selfTests();
assert.ok(tests.length>=21);
for(const t of tests) assert.ok(t.pass,t.name+' '+(t.error||''));
const {report,current}=await core.demo();
const saved=await core.parse(await core.serialize(report));
assert.equal((await core.compare(saved.before,saved.after)).status,'Files match');
const diff=await core.compare(saved.after,current);
assert.equal(diff.status,'Files changed');
assert.deepEqual([...diff.modified],['popup.js']);
assert.deepEqual(Array.from(saved.checks,c=>c.status),['Pass','Fail','Not run']);
console.log(tests.length+' core checks passed. Demo round trip and later change verified.');
