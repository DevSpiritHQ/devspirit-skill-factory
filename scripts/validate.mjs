import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
const reg=JSON.parse(readFileSync('registry.json','utf8'));
let failures=0;
const required=['name','description'];
const seen=new Set();
for(const s of reg.skills){
 if(seen.has(s.id)){console.error('Duplicate skill:',s.id);failures++;}seen.add(s.id);
 for(const p of ['SKILL.md','README.md']){const path=join(s.path,p);if(!existsSync(path)){console.error('Missing',path);failures++;}}
 const path=join(s.path,'SKILL.md');if(!existsSync(path))continue;
 const content=readFileSync(path,'utf8');
 if(!content.startsWith('---\\n') && !content.startsWith('---\n')){console.error('Missing frontmatter',path);failures++;}
 const match=content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
 if(!match){console.error('Invalid frontmatter',path);failures++;continue;}
 for(const k of required){if(!new RegExp('^'+k+':\\s*\\S+','m').test(match[1])){console.error('Missing',k,path);failures++;}}
 if(!match[1].includes('name: '+s.id)){console.error('Name mismatch',path);failures++;}
 if(!content.includes('DevSpirit')){console.error('Missing attribution',path);failures++;}
}
if(failures){console.error(failures+' validation failure(s)');process.exitCode=1;}else{console.log('Validated '+reg.skills.length+' skills');}
