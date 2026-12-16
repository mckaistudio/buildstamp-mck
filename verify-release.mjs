import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import vm from 'node:vm';
const html=readFileSync('BuildStamp_MCK.html','utf8');
new vm.Script(html.split('<script>')[1].split('</script>')[0]);
for(const file of ['test.mjs','release-audit.test.mjs','advanced.test.mjs','security.test.mjs','reports.test.mjs']){
 const r=spawnSync(process.execPath,[file],{stdio:'inherit'});
 if(r.status!==0)throw Error('Regression failed: '+file);
}
if(process.argv.includes('--checksums')){
 const lines=readFileSync('SHA256SUMS.txt','utf8').trim().split(/\r?\n/);
 const seen=new Set();
 for(const line of lines){
 const m=/^([a-f0-9]{64})  ([A-Za-z0-9_.-]+)$/.exec(line);
 if(!m||seen.has(m[2])||m[2]==='SHA256SUMS.txt')throw Error('Invalid checksum entry');
 seen.add(m[2]);
 if(createHash('sha256').update(readFileSync(m[2])).digest('hex')!==m[1])throw Error('Checksum mismatch: '+m[2]);
 }
 console.log('Verified '+seen.size+' listed checksums');
}
console.log('Regression gate passed; native Chrome acceptance is separate.');
