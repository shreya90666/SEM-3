import {spawnSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const team='shreya-9426', project='hostelease'
function cli(args,capture=false){
 const cmd=['--yes','vercel@latest',...args,'--scope',team]
 const r=spawnSync(process.platform==='win32'?'npx.cmd':'npx',cmd,{shell:process.platform==='win32',encoding:'utf8',stdio:['inherit',capture?'pipe':'inherit','inherit']})
 if(r.error || r.status!==0) throw Error('Vercel command failed. Check the error above and your Vercel login.')
 return r.stdout?.trim()
}
try{
 console.log('Linking to '+team+'/'+project)
 cli(['link','--project',project,'--yes'])
 const info=JSON.parse(readFileSync('.vercel/project.json','utf8'))
 if(info.projectName && info.projectName!==project) throw Error('Incorrect project. Stopping.')
 if(!/^prj_[a-zA-Z0-9_-]+$/.test(info.projectId))throw Error('No valid project ID.')
 console.log('Building a staged production release. The existing public link stays in place during this check.')
 const release=cli(['deploy','--prod','--skip-domain','--yes'],true)
 const url=release.split(/\s+/).findLast(x=>/^https:\/\/[a-zA-Z0-9-]+\.vercel\.app\/?$/.test(x))
 if(!url)throw Error('No deployment URL returned. No promotion attempted.')
 console.log('Testing MongoDB at '+url+'/api/health')
 const result=cli(['curl','/api/health','--deployment',url,'--yes'],true)
 if(!result.includes('"ok":true') || !result.includes('"database":"MongoDB"'))throw Error('Database check failed. Connect Atlas to hostelease for Production with MONGODB_URI. Existing domain left unchanged.')
 console.log('Database check passed. Promoting the checked release.')
 cli(['promote',url,'--yes'])
 console.log('Open https://hostelease-ten.vercel.app and test the student and warden accounts.')
}catch(e){console.error(e.message);process.exitCode=1}
