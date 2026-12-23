import QRCode from 'qrcode-terminal/vendor/QRCode/index.js'
function SelfieQR({call}){
 const [ticket,T]=useState(null),[err,E]=useState('')
 const canvas=useRef()
 useEffect(()=>{if(!ticket)return
 const q=new QRCode(-1,1);q.addData(ticket);q.make()
 const n=q.getModuleCount(),c=canvas.current;c.width=c.height=(n+8)*6
 const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.fillStyle='black'
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))g.fillRect((j+4)*6,(i+4)*6,6,6)
 const t=setTimeout(()=>T(null),300000);return()=>clearTimeout(t)},[ticket])
 return <div><button onClick={async()=>{try{let v=await call('ticket');E('');T(location.origin+'/'+location.search+'#selfie='+v.pass)}catch(e){E(e.message)}}}>{ticket?'Refresh private QR':'Take a selfie on your phone'}</button>
 {err}{ticket&&<><p>Scan with your phone within 5 minutes. Keep this QR private.</p><canvas ref={canvas} style={{display:'block',width:240,maxWidth:'100%',margin:'auto'}}/><button onClick={()=>T(null)}>Hide QR</button></>}</div>
}
function TieReveal({s}){
 const names=s.award.tied.map(i=>s.roster[i])
 const [index,I]=useState(0)
 useEffect(()=>{const t=setInterval(()=>I(i=>i+1),140);return()=>clearInterval(t)},[])
 return <div style={{padding:24,background:'#fff6ce',color:'#282348',borderRadius:20}}><b>Equal votes · Random draw</b><p>{names.join(' · ')}</p><h2>{names[index%names.length]}</h2></div>
}
import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Volume2,VolumeX,ArrowRight,ArrowLeft,Download} from 'lucide-react'
function save(name,data){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function poster(name,copy,tag,votes,inline=false){
 const c=document.createElement('canvas'),g=c.getContext('2d'),ink='#173c42',gold='#ebac43',ivory='#fff9eb'
 c.width=1080;c.height=1920
 function box(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function text(t,x,y,font,color=ink,max=900){g.fillStyle=color;g.font=font;g.textAlign='center';g.fillText(t,x,y,max)}
 function wrap(t,w,font){
 g.font=font;let lines=['']
 for(const token of t.split(/(\s+)/)){
 if(token.includes('\n')){lines.push('');continue}
 if(g.measureText(lines.at(-1)+token).width>w&&lines.at(-1))lines.push('')
 for(let ch of token){if(g.measureText(lines.at(-1)+ch).width>w)lines.push('');if(lines.at(-1)||ch.trim())lines[lines.length-1]+=ch}
 }
 return lines
 }
 if(Array.isArray(copy)){
 if(!copy.length)return alert('No published notes yet.')
 const cols=copy.length<4?1:copy.length<=10?2:3,w=960/cols,rows=Math.ceil(copy.length/cols)
 const notes=copy.flatMap((m,i)=>{
 const font= (cols===1?48:cols===2?31:24)+'px Georgia,serif',lh=cols===1?61:cols===2?41:32
 const lines=wrap(m.msg,w-90,font)
 const capacity=Math.floor(1350/lh)
 return Array.from({length:Math.ceil(lines.length/capacity)},(_,j)=>{
 const part=lines.slice(j*capacity,(j+1)*capacity)
 return {...m,font,lh,lines:part,h:Math.max(180,Math.min(620,1460/rows-45),part.length*lh+130)}
 })
 })
 const pages=[]
 for(let start=0;start<notes.length;){
 const heights=Array.from({length:Math.ceil((notes.length-start)/cols)},(_,i)=>Math.max(...notes.slice(start+i*cols,start+i*cols+cols).map(m=>m.h))+58)
 let all=0,n=0
 while(n<heights.length&&all+heights[n]<=1580)all+=heights[n++]
 const batch=notes.slice(start,start+n*cols)
 start+=batch.length
 box(0,0,1080,c.height,'#efece2')
 for(let x=10;x<1080;x+=26)for(let y=12;y<c.height;y+=26)box(x,y,2,2,'#d3cfc3')
 text('One last message',540,163,'italic 92px Georgia')
 text('23 DECEMBER 2026',540,227,'bold 26px monospace')
 let top=280+(c.height-340-all)/2
 batch.forEach((m,i)=>{
 const row=Math.floor(i/cols),col=i%cols,h=heights[row]-58
 g.save();g.translate(540+(col-(Math.min(cols,batch.length-row*cols)-1)/2)*w,top+h/2);g.rotate((i%3-1)*.026)
 g.shadowColor='#3b251839';g.shadowBlur=20;g.shadowOffsetY=13
 box(-w/2+18,-h/2,w-36,h,['#e2efd8','#fff2b7','#f7dfd9'][i%3]);g.shadowColor='transparent'
 box(-65,-h/2-14,130,37,'#fffdf3c9')
 m.lines.forEach((l,j)=>text(l,0,-m.lines.length*m.lh/2+j*m.lh+8,m.font,ink,w-76))
 text(m.by==='Anonim'?'Anonymous':m.by,0,h/2-28,'bold 22px system-ui',ink,w-74)
 g.restore();if(col===cols-1)top+=heights[row]
 })
 pages.push(c.toDataURL())
 }
 return previewPages(pages,'One last message')
 }
 if(tag==='U21 WRAPPED'){
 const cats=['Future CEO','Walking Calendar','Emergency Contact','Silent Powerhouse','Mood Booster','Future Mentor','Main Character'],i=cats.indexOf(copy)
 const bg=['#133954','#442762','#803342','#233854','#9c4828','#104b49','#542545'][i]||ink
 box(0,0,1080,1920,bg)
 for(let j=0;j<110;j++){g.save();g.translate((j*431)%1080,(j*677)%1920);g.rotate(j);box(0,0,8,24,j%2?gold:'#fff4c4');g.restore()}
 box(72,108,936,1704,gold);box(78,114,924,1692,ivory)
 text('U21 WRAPPED    /    2026',540,246,'bold 35px monospace',bg)
 text('Congratulations!',540,426,'italic 113px Georgia',bg)
 for(let j=0;j<36;j++){g.save();g.translate(540,770);g.rotate(j*Math.PI/18);box(-4,205,8,j%2?36:66,gold);g.restore()}
 for(let [r,color] of [[190,bg],[178,gold],[158,ivory]]){g.fillStyle=color;g.beginPath();g.arc(540,770,r,0,7);g.fill()}
 text(['♛','◷','☎','♜','☀','✎','★'][i]||'★',540,829,'166px serif',bg)
 text(name,540,1174,'bold 88px Georgia',bg,820)
 text(copy,540,1304,'italic 104px Georgia',bg,825)
 text(['Your vision brings people together.','You make time for what matters.','Everyone knows who to call.','Quiet work. Remarkable results.','You light up the room.','You make it easier to grow.','You make every scene memorable.'][i],540,1430,'italic 43px Georgia',bg,805)
 text(votes+' VOTE'+(votes===1?'':'S'),540,1580,'bold 38px monospace',bg)
 text('BSI Scholarship Unggulan   ·   23 December 2026',540,1710,'28px Arial',bg)
 return inline?c:preview(c,copy)
 }
 const future=tag.toLowerCase().includes('future')
 const groups=copy.split('\u001e').map((part,i)=>{
 const [title,...body]=part.split('\n')
 return {title,i,body:body.join('\n').trim()}
 }).filter(p=>p.body)
 if(!groups.length)return alert('Write a note first.')
 let pages=[]
 for(let size=60;size>=40;size-=4){
 const font='italic '+size+'px Georgia,serif',lh=Math.ceil(size*1.26)
 pages=[{items:[],used:0}]
 for(const p of groups){
 let lines=wrap(p.body,853,font)
 while(lines.length){
 let page=pages.at(-1)
 if(page.used+115+Math.min(lines.length,Math.floor(1200/lh))*lh>1260&&page.items.length){
 page={items:[],used:0};pages.push(page)
 }
 const chunk=lines.splice(0,Math.floor((1260-page.used-115)/lh))
 page.items.push({...p,chunk,font,lh})
 page.used+=115+chunk.length*lh
 }
 }
 if(pages.length===1)break
 }
 const prints=[]
 pages.forEach(({items,used},index)=>{
 box(0,0,1080,1920,'#00625d');box(20,20,1040,1880,ivory)
 g.textAlign='left';g.fillStyle='#00625d';g.font='bold 26px Arial'
 g.fillText('U21   |   BSI Scholarship Unggulan',80,135)
 g.textAlign='right';g.font='27px Georgia';g.fillText('23 December 2026',1000,135)
 if(future){
 g.textAlign='left';g.font='bold 110px Georgia,serif';g.fillStyle=ink;g.fillText('Dear',74,319,298)
 const x=100+Math.min(298,g.measureText('Dear').width)
 g.font='italic 121px Georgia,serif';g.fillStyle='#00766b';g.fillText('future me,',x,319,998-x)
 }else text('Bridging the Gap',540,315,'italic 112px Georgia')
 box(80,390,920,2,'#ddccad')
 const gap=(1260-used)/items.length
 let y=445+gap*.45
 for(const item of items){
 g.fillStyle='#00645f';g.beginPath();g.roundRect(80,y,68,46,12);g.fill()
 text(String(item.i+1).padStart(2,'0'),114,y+32,'bold 25px Arial',ivory)
 g.textAlign='left';g.fillStyle='#00645f';g.font='bold 32px Arial'
 g.fillText(item.title.toUpperCase(),168,y+34,830)
 y+=120
 g.font=item.font;g.fillStyle='#282b32'
 for(const line of item.chunk){g.fillText(line,106,y,853);y+=item.lh}
 y+=gap-5
 }
 box(80,1715,920,2,'#ddccad')
 if(pages.length>1)text((index+1)+' / '+pages.length,156,1813,'26px monospace')
 g.textAlign='right';g.fillStyle=ink;g.font='italic 58px Georgia,serif';g.fillText(name,995,1813,760)
 prints.push(c.toDataURL())
 })
 previewPages(prints,future?'Dear future me':'Reflection')
}
function letterCanvas(message,ink){
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=1080
 let [title,...paras]=message.trim().split(/\n\s*\n/)
 
 if(paras.at(-1)?.startsWith('—'))paras.pop()
 if(!paras.length){paras.push(title);title='A note for you'}
 let rows=[],y,size=48
 do{
 rows=[];y=390;g.font=size+'px Georgia,serif'
 for(let para of paras){
 let line=''
 function push(){rows.push([line,y]);y+=size*1.42;line=''}
 for(let word of para.split(/\s+/)){
 if(line&&g.measureText(line+' '+word).width>978)push()
 if(line)line+=' '
 for(const ch of word){if(g.measureText(line+ch).width>978)push();line+=ch}
 }
 if(line)push()
 y+=size*.52
 }
 if(y<1810||size<=32)break
 size-=2
 }while(size>16)
 const pages=[]
 for(let start=0;start<rows.length||!start;){
 const offset=(rows[start]?.[1]||390)-390
 let end=start
 while(end<rows.length&&rows[end][1]-offset<1800)end++
 const chunk=rows.slice(start,end)
 c.height=1920;g.scale(.9,.9)
 const H=1920/.9,blue='#005953',red='#b77311',cream='#fff8e6'
 function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function type(t,x,y,font,color=blue,w=980){g.fillStyle=color;g.font=font;g.fillText(t,x,y,w)}
 function circle(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 rect(0,0,1200,H,cream)
 g.save();g.transform(1,0,-.65,1,0,0)
 for(let i=0;i<1200+H;i+=154){rect(i,0,46,H,red);rect(i+77,0,46,H,blue)}
 g.restore();rect(24,24,1152,H-48,cream)
 for(let i=0;i<27000;i++)rect(Math.random()*1200,Math.random()*H,2,2,'#7956290d')
 type('U21   |   BSI Scholarship Unggulan',108,110,'bold 29px Arial')
 type('A Postcard for the Road Ahead',108,173,'italic 46px Georgia,serif',red,680)
 type(title,106,298,'italic 82px Georgia,serif',blue,800)
 g.save();g.translate(948,79);g.rotate(.08)
 rect(0,0,168,201,red)
 for(let i=0;i<10;i++)for(let x of [0,168])circle(x,10+i*20,5,cream)
 for(let i=0;i<8;i++)for(let y of [0,201])circle(13+i*20,y,5,cream)
 rect(14,14,140,173,cream);rect(19,19,130,120,'#bcebe4')
 circle(85,82,42,'#ffbc45')
 for(let [x,y,c] of [[133,164,'#009d96'],[34,175,blue]]){g.save();g.beginPath();g.rect(19,19,130,120);g.clip();circle(x,y,84,c);g.restore()}
 type('BSI',60,174,'bold 22px Arial')
 g.restore()
 g.strokeStyle='#253b6488';g.lineWidth=4
 for(let i=0;i<3;i++){let y=180+i*16;g.beginPath();g.moveTo(805,y);g.bezierCurveTo(865,y-40,905,y+40,987,y);g.stroke()}
 for(const [line,pos] of chunk)type(line,110,pos-offset,size+'px Georgia,serif','#302839')
 if(ink){g.save();g.globalCompositeOperation='multiply';g.drawImage(ink,795,H-297,282,165);g.restore()}
 type('23 December 2026',110,H-111,'italic 35px Georgia,serif',red)
 g.textAlign='right';type('Zaki',1030,H-83,'italic 52px Georgia,serif',blue)
 pages.push(c.toDataURL());start=end;if(end>=rows.length)break
 }
 return pages
}
function asset(r,act,n){
 return fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({act,token:r.token,host:r.host,stage:r.stage,demo:r.demo,n})}).then(res=>{if(!res.ok)throw Error();return res.json()})
}
function Letter({text,r}){
 const [card,set]=useState(null),[retry,again]=useState(0)
 useEffect(()=>{let active=true;set(null)
 async function render(){
 let ink
 {const v=await asset(r,'signature',r.n);if(!v.pic)throw Error();ink=new Image();ink.src=v.pic;await ink.decode()}
 if(active){set(letterCanvas(text,ink))}
 }
 render().catch(()=>active&&set(false));return()=>{active=false}
 },[text,r.token,retry,r.n])
 return <details className="lesson envelope"><summary>{r.host?'Preview signed postcard':'Open your postcard from Zaki'}</summary>
 {card?<>{card.map((url,i)=><img key={i} src={url} style={{display:'block',width:'100%',maxWidth:660,margin:'22px auto',boxShadow:'0 9px 24px #34255225'}} alt={text}/>)}<button onClick={()=>previewPages(card,'Postcard')}>Save postcard PNG</button></>:<div style={{whiteSpace:'pre-line',textAlign:'left'}}>{text}<br/>{card===false?<button onClick={()=>again(retry+1)}>Retry postcard</button>:'Preparing postcard…'}</div>}
 <button onClick={()=>navigator.clipboard.writeText(text).then(()=>alert('Letter copied'),()=>alert('Copy is unavailable in this browser'))}>Copy text</button></details>
}
function Memory({r}){
 const [photos,set]=useState([]),[retry,again]=useState(0),el=useRef(null),zoom=useRef(null)
 useEffect(()=>{let active=true
 asset(r,'memory',33).then(v=>{if(active)set(v.photos?.length?v.photos:null)}).catch(()=>active&&set(null))
 return()=>{active=false}},[r.token,retry])
 useEffect(()=>{
 if(!photos?.length||!window.IntersectionObserver||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const watcher=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 watcher.unobserve(target)
 target.animate?.([{opacity:.6,transform:'perspective(900px) translateY(30px) rotateX(9deg) scale(.96)'},{opacity:1,transform:'perspective(900px) translateY(0) rotateX(0) scale(1)'}],{duration:580,easing:'cubic-bezier(.16,1,.3,1)'})
 }),{threshold:.06})
 el.current.querySelectorAll('figure').forEach(item=>watcher.observe(item))
 return()=>watcher.disconnect()
 },[photos])
 function openPhoto(v){
 const d=zoom.current,img=d.querySelector('img')
 img.src=v.pic;img.alt='Mentoring U21 bulan '+v.month;d.showModal()
 }
 return <div className="u21album" ref={el}>
 <style>{`
 .u21album{width:100%;max-width:960px;margin:36px auto;text-align:left;container-type:inline-size}
 .u21album .prints{display:grid;grid-template-columns:minmax(0,1fr);gap:30px 22px;align-items:center;padding:28px 9px}
 @container (min-width:650px){.u21album .prints{grid-template-columns:repeat(2,minmax(0,1fr))}}
 .u21album figure{margin:0;min-width:0}
 .u21album .print{display:block;position:relative;width:100%;margin:0;padding:12px 12px 15px;border:0;border-radius:4px;background:#fffbef;color:#243653;box-shadow:0 9px 24px #31284222,0 1px 3px #34233a21;transform:rotate(-1deg);transition:transform .32s,box-shadow .32s;cursor:zoom-in}
 .u21album figure:nth-child(even) .print{transform:rotate(1deg)}
 .u21album .print:before{content:'';position:absolute;top:-8px;left:36%;width:28%;height:22px;background:#ffcf77cc;transform:rotate(4deg)}
 .u21album figure:nth-child(3n+2) .print:before{background:#acdbcfe0;transform:rotate(-5deg)}
 .u21album figure:nth-child(3n) .print:before{background:#ffb7a5dd}
 .u21album .print img{display:block;width:100%;height:auto;max-height:55svh;object-fit:contain;background:#f4efdf}
 .u21album .print span{display:flex;align-items:center;justify-content:space-between;margin:14px 4px 0;font:italic 25px Georgia,serif}
 .u21album .print small{font:600 13px system-ui;color:#934328}
 .u21album dialog{width:min(96vw,1020px);padding:8px}.u21album dialog img{width:100%;object-fit:contain;height:auto;max-width:100%;max-height:75svh}
 @media(hover:hover){.u21album figure .print:hover{transform:translateY(-5px) rotate(0) scale(1.015);box-shadow:0 15px 30px #31284233}}
 @media(prefers-reduced-motion:reduce){.u21album figure .print{transform:none!important;transition:none}}
 `}</style>
 <div style={{font:'italic 36px Georgia,serif'}}>Our memories</div>
 {!photos?<button onClick={()=>again(retry+1)}>Reload album</button>:!photos.length?<p>Loading memories…</p>:<>
 <div style={{marginTop:8,font:'500 15px system-ui'}}>{photos.length} photos · 2026 · Tap to enlarge</div>
 <div className="prints">{photos.map((v,j)=><figure key={v.month}>
 <button className="print" onClick={()=>openPhoto(v)} aria-label={'Perbesar foto '+v.month}>
 <img alt={'Mentoring U21 bulan '+v.month} src={v.pic}/>
 <span>{v.month}<small>{String(j+1).padStart(2,'0')} / {photos.length}</small></span>
 </button></figure>)}</div>
 <div style={{textAlign:'center',font:'italic 23px/1.45 Georgia,serif'}}>Thanks for being part of this chapter.<br/>Here’s to wherever life takes you next.</div>
 <dialog ref={zoom} aria-label="Foto mentoring" onClick={()=>zoom.current.close()}><img alt="Foto mentoring"/><button>Close</button></dialog>
 </>}
 </div>
}
function previewPages(pages,label,i=0){
 const d=document.createElement('dialog'),img=document.createElement('img')
 img.src=pages[i];img.alt=label;d.append(img)
 const name=label+(pages.length>1?' '+(i+1):'')+'.png'
 const button=(t,fn)=>{const b=document.createElement('button');b.textContent=t;b.onclick=fn;d.append(b)}
 if(pages.length>1){
 const p=document.createElement('p');p.textContent='Page '+(i+1)+' of '+pages.length+' · Save each page separately';d.append(p)
 for(const j of [i-1,i+1])if(pages[j])button(j<i?'Previous':'Next',()=>{d.close();previewPages(pages,label,j)})
 }
 const link=document.createElement('a');link.href=img.src;link.download=name;link.textContent='Download PNG';d.append(link)
 const hint=document.createElement('p');hint.textContent='On mobile, press and hold to save.';d.append(hint)
 button('Close',()=>d.close());d.onclose=()=>d.remove();document.body.append(d);d.showModal()
 if(navigator.canShare){const file=new File([Uint8Array.from(atob(pages[i].split(',')[1]),ch=>ch.charCodeAt(0))],name,{type:'image/png'})
 if(navigator.canShare({files:[file]}))button('Share',()=>navigator.share({files:[file]}).catch(()=>{}))}
}
function preview(c,label='Story U21'){
 const d=document.createElement('dialog');d.innerHTML='<img alt="Story U21"><p>On your phone, press and hold the image to save.</p><a download="U21.png">Download PNG</a><button>Close</button>';document.body.append(d)
 d.querySelector('img').alt=label;d.querySelector('a').download=label+'.png';let url=c.toDataURL('image/png');d.querySelector('img').src=d.querySelector('a').href=url;d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()
 c.toBlob(blob=>{if(!blob||!d.open)return;const fileUrl=URL.createObjectURL(blob);const link=d.querySelector('a');link.href=fileUrl;const view=document.createElement('a');view.href=fileUrl;view.target='_blank';view.rel='noopener';view.textContent='Open image';d.append(view);d.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(fileUrl),60000));if(!navigator.canShare)return;let files=[new File([blob],label+'.png',{type:'image/png'})];if(navigator.canShare({files})){let btn=document.createElement('button');btn.textContent='Share';btn.onclick=()=>navigator.share({files}).catch(()=>{});d.prepend(btn)}})
}
function Note({w,approve,i}){
 const [big,B]=useState(false)
 return <article className="sticky" onPointerMove={e=>{let el=e.currentTarget,b=el.getBoundingClientRect();el.style.transform='perspective(620px) rotateX('+(0.5-(e.clientY-b.top)/b.height)*19+'deg) rotateY('+((e.clientX-b.left)/b.width-.5)*20+'deg)'}} onPointerLeave={e=>e.currentTarget.style.transform=''} style={{'--r':(i%3-1)*3+'deg'}}><button className={big?'':'short'} onClick={()=>B(!big)}>{w.msg}</button><small> {w.by==='Anonim'?'Anonymous':w.by}</small>{approve&&!w.ok&&<button onClick={approve}>Publish</button>}</article>
}
const lessons={
13:[['01 / Pikiran','“Kalau aku minta bantuan, aku merepotkan.” Coba cek dulu apakah temanmu punya waktu.'],['02 / Emosi','Kenali rasa cemas sebelum mengiyakan semua tugas.'],['03 / Tindakan','“Aku bisa selesaikan desain jam 8. Bisa bantu cek isi sebelum jam 9?”']],
14:[['Notice','Aku selalu bengong kalau tiga chat masuk bersamaan.'],['Manage','Matikan notifikasi 25 menit. Selesaikan satu bagian.'],['Learn','Minta tim menilai apakah jadwal update ini membantu.']],
22:[['Amanah','Tanggung jawab tetap ada saat tidak ada yang mengawasi.'],['Akuntabilitas','Evaluasi harta pejabat memberi contoh pentingnya transparansi.'],['Muhasabah','Sebelum menagih tim, cek kembali janji yang kamu buat sendiri.']],
23:[['Pemicu','Setiap selesai rapat'],['Rutinitas','Catat siapa mengerjakan apa dan kapan selesai.'],['Evaluasi','Jumat sore, cocokkan janji dengan hasil nyata.']],
26:[['01 / Peta diri','Target semester 4 • memimpin satu proker tanpa telat tugas kuliah. Kekuatan • rapi menyusun jadwal. Sumber daya • partner divisi dan kalender.'],['02 / Area perbaikan','Sering ambil alih pekerjaan karena takut hasilnya beda. Akibatnya waktu belajar berkurang dan tim kehilangan kesempatan latihan.'],['03 / Stop · Start · Continue','Stop revisi diam-diam. Start sepakati contoh hasil dan cek progres tiga hari sebelumnya. Continue evaluasi mingguan.']]}
function Reward({v,demo,name}){
 const [open,O]=useState(false)
 return <div className="reward" style={{textAlign:'center',overflowWrap:'anywhere'}}>
 {!open?<button onClick={()=>O(true)}>🎁 Open your surprise</button>:<article className="prize" style={{background:'#fff6d7',color:'#252149',margin:'12px auto',padding:'20px 12px',maxWidth:440}}>
 <small>{demo?'PRACTICE · ':''}23 DEC 2026</small><h2>Congratulations, {name}!</h2><strong style={{fontSize:28}}>GoPay Rp20.000</strong><p>{v.code}</p><p>{v.paid?'Paid':'Take a screenshot and send it to Zaki on WhatsApp.'}</p></article>}</div>
}
function Race({s,send,p,host,time}){
 const a=s.race;if(!a)return null
 let left=Math.ceil((a.start+15000-time)/1000),rank=[...s.leaders].sort((a,b)=>b.round-a.round),finished=a.correct!=null
 return <div className="race"><article>1,000 points per correct answer plus up to 500 for speed. Faster responses rank higher. {s.n===29&&'A wrong or late answer ends your run.'}</article>
 {a.q>0&&<><small>QUESTION {a.q} / 3 • {a.count} ANSWERS</small><h2>{a.question?.[0]||('Get ready · '+Math.min(5,Math.max(1,left-15)))}</h2>
 {a.question&&!finished&&<strong>{Math.min(15,Math.max(0,left))} seconds</strong>}
 {p&&!a.eligible&&<p>You’re out this round. Cheer on the others!</p>}
 <div className="choices">{a.question?.slice(1).map((v,i)=><button key={i} disabled={!p||!a.eligible||finished||a.mine!=null||left<=0} className={a.correct===i?'green':a.mine===i?finished?'red':'selected':''} onClick={()=>send('play',{q:a.q,ans:i})}>{v}{a.correct===i?' ✓':a.mine===i&&finished?' ✗':''}</button>)}</div></>}
 {host&&!s.winner&&(!a.q||finished)&&(a.q<3?<button onClick={()=>send('start',a.q)}>Start question {a.q+1}</button>:rank.some(l=>!l.won&&l.round)?<button onClick={()=>send('draw')}>Reveal winner</button>:<button onClick={()=>send('retry')}>No eligible answers. Replay round</button>)}
 {finished&&<article><small>ROUND SCORES</small>{rank.filter(l=>l.round).map(l=><div key={l.i}>{s.roster[l.i]} • {l.round} {l.won?' • already won':''}</div>)}</article>}
 {s.winner&&<h2 style={{overflowWrap:"anywhere",background:"#fff2c4",color:"#392357",padding:22,borderRadius:18}}>{s.roster[s.winner]} · Congratulations!</h2>}</div>
}
const faces='Billy|Fathia|Aul|Lukman|Yusuf|Marissa|Faris|Wahyu|Olivia|Amalia|Shelfea|Syakira|Zaki'.split('|')
const seats=[[0,1,2,3],[4,5,12,6,7],[8,9,10,11]]
async function decodeFace(src){const im=new Image();im.src=src;await im.decode();return im}
async function printBooth(board,caption,demo){
 const c=document.createElement('canvas');c.width=1080;c.height=1920
 const g=c.getContext('2d'),ink='#202c54',red='#bb422e'
 const images=await Promise.all(faces.map((_,i)=>board.slots[i]?decodeFace(board.slots[i]):null))
 const count=images.filter(Boolean).length
 function type(txt,x,y,font,color=ink,w=960){g.fillStyle=color;g.font=font;g.textAlign='center';g.fillText(txt,x,y,w)}
 function box(x,y,w,h,r,color){g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 const grad=g.createLinearGradient(0,0,790,1920)
 grad.addColorStop(0,'#ffedbd');grad.addColorStop(.55,'#fff8e8');grad.addColorStop(1,'#facbbb')
 g.fillStyle=grad;g.fillRect(0,0,1080,1920)
 type('U21   |   BSI Scholarship Unggulan',540,183,'bold 32px Arial')
 type('One Last',540,342,'italic 155px Georgia,serif')
 type('Session.',540,487,'bold 170px Georgia,serif',red)
 seats.forEach((row,j)=>row.forEach((i,k)=>{
 const w=row.length===4?226:185,a=images[i]
 g.save();g.translate(540+(k-(row.length-1)/2)*(w+17),700+j*313);g.rotate([-.037,.028,-.02,.042,-.035][k]*(j===1?-1:1))
 g.shadowColor='#41211428';g.shadowBlur=18;g.shadowOffsetY=10
 box(-w/2,-128,w,267,4,'#fffef8');g.shadowColor='transparent'
 if(a){const scale=Math.max((w-18)/a.width,208/a.height),sw=(w-18)/scale,sh=208/scale;g.drawImage(a,(a.width-sw)/2,(a.height-sh)/2,sw,sh,-w/2+9,-119,w-18,208)}
 else{box(-w/2+9,-119,w-18,208,2,['#fbd399','#bdded6','#dfcff6'][i%3]);type((demo&&i!==12?'D'+(i+1):faces[i][0]),0,13,'italic 83px Georgia')}
 type(i===12?'Zaki':demo?'Demo '+(i+1):faces[i],0,124,'italic 30px Georgia,serif',ink,w-12)
 g.restore()
 }))
 type(count===13?'13 faces. One memory.':'A moment to remember.',540,1560,'italic 56px Georgia,serif',red)
 const msg=caption.trim().replace(/\s+/g,' ')
 if(msg){
 let lines=[]
 for(let size=43;size>=18;size--){
 g.font='italic '+size+'px Georgia,serif';lines=['']
 for(let word of msg.split(' ')){
 let line=(lines.at(-1)+' '+word).trim()
 if(g.measureText(line).width<=900){lines[lines.length-1]=line;continue}
 if(lines.at(-1))lines.push('')
 for(let ch of word){if(g.measureText(lines.at(-1)+ch).width>900)lines.push('');lines[lines.length-1]+=ch}
 }
 if(lines.length<=2)break
 }
 lines.forEach((line,j)=>type(line,540,1645+j*51,g.font))
 }
 type('23 DECEMBER 2026',540,msg?1772:1680,'bold 30px monospace')
 return c
}
function Studio({s,r,host,pass}){
 const [sent,Sent]=useState(false)
 const [board,B]=useState(null),[caption,C]=useState(''),[busy,W]=useState(false),[error,E]=useState(''),[draft,D]=useState(''),[card,P]=useState(null)
 const rev=useRef(null),alive=useRef(true),mine=host?12:Number(s.me),stage=r.mode==='stage'
 async function call(act,x){
 const res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({n:32,act,x,pass,token:r.token,host:r.host,stage:r.stage,demo:r.demo})})
 const v=await res.json();if(!res.ok||v.error)throw Error(v.error||'Gagal memuat foto.');return v
 }
 async function refresh(){
 const v=await call('booth',rev.current)
 if(alive.current&&!v.same&&(rev.current===null||v.v>rev.current)){rev.current=v.v;B(v);E('')}
 }
 useEffect(()=>{if(pass)return;alive.current=true;let timer
 async function poll(){try{await refresh()}catch(e){E(e.message)}if(alive.current)timer=setTimeout(poll,2600)}
 poll();return()=>{alive.current=false;clearTimeout(timer)}},[])
 useEffect(()=>{let ok=true;P(null)
 if(board?.locked)printBooth(board,caption,r.demo).then(c=>{if(ok)P({canvas:c,url:c.toDataURL('image/jpeg',.91)})}).catch(()=>E('Gagal membuat Story. Muat ulang halaman.'))
 return()=>{ok=false}},[board,caption])
 async function run(fn){if(busy)return;W(true);E('');try{await fn()}catch(e){E(e.message)}finally{W(false)}}
 async function choose(e){
 const f=e.target.files?.[0];e.target.value='';if(!f)return
 run(async()=>{const url=URL.createObjectURL(f)
 try{const img=await decodeFace(url),c=document.createElement('canvas'),g=c.getContext('2d'),w=img.naturalWidth,h=img.naturalHeight,d=Math.min(w,h*.9)
 c.width=360;c.height=400;g.drawImage(img,(w-d)/2,(h-d/.9)/2,d,d/.9,0,0,360,400)
 for(const q of [.86,.7,.5,.32]){let pic=c.toDataURL('image/jpeg',q);if(pic.length<95000){D(pic);return}}
 throw Error()}catch{throw Error('Try another JPEG or PNG.')}finally{URL.revokeObjectURL(url)}})
 }
 const total=Object.keys(board?.slots||{}).length
 function save(x){run(async()=>{await call('selfie',x);D('');if(pass)Sent(true);else await refresh()})}
 function seal(){if(confirm('Kunci '+total+' dari 13 foto? Slot kosong akan pakai inisial. Setelah dikunci, foto tidak bisa diubah.'))run(async()=>{
 const c=await printBooth(board,'',r.demo);let pic=c.toDataURL('image/jpeg',.87)
 if(pic.length>850000)pic=c.toDataURL('image/jpeg',.61)
 await call('seal',{v:board.v,pic});await refresh()
 })}
 if(pass)return <main style={{display:'block',maxWidth:460,textAlign:'center'}}><h1>One last selfie</h1>{sent?<p>Photo sent! Return to your laptop to see the group.</p>:<>
 <p>Keep your face in the center. Your photo will be visible to the group and may appear in shared Stories.</p>
 <label>Take a selfie<input type="file" accept="image/*" capture="user" disabled={busy} onChange={choose}/></label>
 <label>Choose from gallery<input type="file" accept="image/*" disabled={busy} onChange={choose}/></label>
 {draft&&<><img src={draft} style={{width:'65%'}} alt="Preview"/><br/><button disabled={busy} onClick={()=>save(draft)}>Send selfie</button></>}
 {busy&&<p>Processing…</p>}{error&&<p>{error}</p>}</>}</main>
 return <div className="booth">
 <style>{`
 .booth{position:relative;max-width:760px;margin:20px auto;text-align:center}
 .booth .row13{display:flex;gap:1.4%;justify-content:center;margin:2% auto}
 .booth .tile13{width:18%;background:#fffaf2;color:#292d51;box-shadow:0 4px 13px #25283922;padding:.7%;border-radius:4px;min-width:0;box-sizing:border-box;font:italic clamp(10px,2.4vw,19px) Georgia;overflow-wrap:anywhere}
 .booth .tile13:nth-child(even){transform:rotate(2deg)}
 .booth .tile13>*{width:100%;display:grid;place-items:center;aspect-ratio:9/10;object-fit:cover;margin-bottom:5px;background:#d1e8df;font:600 20px system-ui}
 .booth .tile13 img{animation:pop13 .48s ease-out}
 .booth .pick13{display:inline-block;margin:6px;background:#34305b;color:white;border-radius:24px;padding:12px 18px;cursor:pointer}
 .booth .pick13 input{position:absolute;opacity:0;width:1px;height:1px}
 .booth .pick13:focus-within{outline:3px solid orange}
 .booth .rain13{position:absolute;inset:0;pointer-events:none;overflow:hidden}
 .booth .rain13 i{position:absolute;top:-16px;width:8px;height:14px;animation:fall13 2.5s ease-in forwards}
 @keyframes fall13{to{top:104%;transform:rotate(680deg)}}
 @keyframes pop13{from{transform:scale(.68) rotate(-9deg);opacity:.25}}
 @media(prefers-reduced-motion:reduce){.booth .rain13,.booth .rain13 i{display:none}.booth .tile13 img{animation:none}}
 `}</style>
 {error&&<p role="alert">{error}</p>}
 {!board?!error&&'Opening the booth…':<>
 <strong aria-live="polite">{total}/13 photos {s.archive?'· Shared':board.locked?'· Locked':total===13?'· Everyone is here!':'· Waiting for selfies'}</strong>
 {total===13&&<><p>13 faces. One memory.</p><div aria-hidden="true" className="rain13">{Array.from({length:35},(_,i)=><i key={i} style={{left:(i*37%100)+'%',animationDelay:(i%8)*.11+'s',background:['#fb8953','#5d49ea','#f7cc49','#2bb7a3'][i%4]}}/>)}</div></>}
 {(!board.locked||s.archive)&&<>
 {seats.map((row,j)=><div key={j} className="row13">{row.map(i=>{
 let name=i===12?'Zaki':r.demo?'Demo '+(i+1):faces[i]
 return <div className="tile13" key={i} style={{outline:i===mine?'2px solid #fb8953':''}}>{board.slots[i]?<img key={board.slots[i].slice(-48)} src={board.slots[i]} alt={name}/>:<span>{name[0]}</span>}{name}</div>
 })}</div>)}
 {!stage&&<>
 <p>Your photo can appear in everyone’s Stories. You can leave your spot empty.</p>
 {draft&&<div><img alt="Selfie preview" style={{width:144,borderRadius:10}} src={draft}/><br/><button disabled={busy} onClick={()=>save(draft)}>Send selfie</button><button disabled={busy} onClick={()=>D('')}>Cancel</button></div>}
 {!host&&<SelfieQR call={call}/>}
 <label className="pick13">Take a selfie<input type="file" accept="image/*" disabled={busy} capture="user" onChange={choose}/></label>
 <label className="pick13">Choose from gallery<input disabled={busy} type="file" accept="image/*" onChange={choose}/></label>
 {board.slots[mine]&&<button disabled={busy} onClick={()=>save(null)}>Remove my photo</button>}
 <p>{busy?'Processing…':draft?'Review your photo and tap Send selfie.':board.slots[mine]?'Photo saved.':'Center your face in the frame.'}</p>
 {host&&<button disabled={busy||!total||!!draft} onClick={seal}>Lock the Memories · {total}/13</button>}
 </>}
 </>}
 {board.locked&&<>
 {card&&<img src={card.url} style={{display:'block',width:'100%',maxWidth:360,margin:'18px auto',borderRadius:12}} alt="One Last Session"/>}
 {!stage&&<><input style={{display:'block',width:'100%',maxWidth:380,margin:'12px auto',fontSize:16,padding:10,boxSizing:'border-box'}} aria-label="Caption pribadi opsional" maxLength={80} placeholder="Your caption (optional)" value={caption} onChange={e=>C(e.target.value)}/>
 <button disabled={!card} onClick={()=>preview(card.canvas,'U21 Photobooth')}>Save Story PNG</button></>}
 {host&&r.demo&&<button disabled={busy} onClick={()=>confirm('Kosongkan hanya foto latihan?')&&run(async()=>{await call('clearPractice');C('');D('');await refresh()})}>Restart practice booth</button>}
 </>}
 </>}
 </div>
}
function Illustration({n}){
 const city=n===22,bridge=n===24,book=n===14||n===26
 return <svg className="illustration" viewBox="0 0 520 310" role="img" aria-label={city?'Arsitektur kota dan manuskrip':bridge?'Jembatan menuju tujuan':book?'Buku terbuka':'Menapaki tangga menuju tujuan'}>
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stopColor="#6953e6"/><stop offset="1" stopColor="#ffc4b1"/></linearGradient></defs>
 <rect width="520" height="310" rx="30" fill="url(#sky)"/><circle className="sun" cx="382" cy="90" r="57" fill="#ffe078"/>
 <path d="M0 220Q110 100 246 220T520 180V280Q520 310 490 310H30Q0 310 0 280Z" fill="#563190"/>
 {city?<g><path fill="#ffe6be" d="M45 260V160H206V260M75 160Q72 100 125 78Q178 100 175 160M205 260V72L221 42L237 72V260"/>{[64,112,160].map(x=><path key={x} transform={'translate('+x+' 183)'} fill="#653874" d="M0 77V20Q15 -10 30 20V77Z"/>)}<path fill="#ff9260" d="M260 165L452 138L488 248L291 277Z"/>{[0,23,46].map(y=><path key={y} transform={'translate(0 '+y+')'} d="M300 184L436 165" stroke="#793361" strokeWidth="8"/>)}</g>:bridge?<g stroke="#ffdf80" fill="none" strokeWidth="9"><path d="M80 260V70M440 260V70M25 110Q260 260 495 110"/><path className="build" d="M18 218H505" strokeWidth="24"/></g>:book?<g className="sun"><path fill="#ff9972" d="M60 100L260 143L460 100V255L260 287L60 255Z"/><path fill="#fff5dc" d="M70 78Q190 55 260 125Q330 55 450 78V229Q345 214 260 264Q175 214 70 229Z"/><path stroke="#e99c75" strokeWidth="6" d="M260 125V264M108 125L213 142M108 162L213 179M300 142L405 125M300 179L405 162"/></g>:<g>{[0,1,2,3,4].map(i=><g key={i} transform={'translate('+(48+78*i)+' '+(241-37*i)+')'}><rect width="78" height={40+i*37} fill={i%2?'#ff9462':'#ffcf68'}/><path d="M0 0L29 -18H107L78 0" fill="#fff4c6"/></g>)}<g className="climb" stroke="#25194d" strokeWidth="13" strokeLinecap="round"><path d="M82 235L96 201L123 230M96 201V160M73 184L96 167L124 177" fill="none"/><circle cx="96" cy="137" r="13" fill="#ffc399"/></g></g>}
 </svg>
}

function AwardPreview({name,title,count,canSave}){
 const card=React.useMemo(()=>{
 const canvas=poster(name,title,'U21 WRAPPED',count,true)
 return {canvas,src:canvas.toDataURL('image/png')}
 },[name,title,count])
 return <div style={{textAlign:'center',margin:'10px auto 22px'}}>
 <img alt={'Congratulations, '+name+' · '+title} src={card.src} style={{width:'min(100%,300px)',maxHeight:'54svh',objectFit:'contain',display:'block',margin:'0 auto 14px',filter:'drop-shadow(0 6px 6px #20153124)'}}/>
 <button onClick={()=>preview(card.canvas,title)}>{canSave?'Save award PNG':'View award'}</button>
 </div>
}
function VoteResults({s}){
 const ordered=[...new Set([...(s.candidates||s.ids),...Object.keys(s.voteCounts)])].sort((a,b)=>(s.voteCounts[b]||0)-(s.voteCounts[a]||0))
 if(s.award?.tied.length>1&&s.now<s.award.at+5000)return <TieReveal s={s}/>
 if(!s.total)return <p>No votes yet.</p>
 return <div style={{background:'#fffaf2',borderRadius:20,padding:'18px',color:'#221b44',marginTop:16,textAlign:'left'}}>
 {s.winners.map(id=><AwardPreview key={id} name={s.roster[id]} title={s.title} count={s.voteCounts[id]} canSave={s.me===id||!!s.list}/>)}
 <strong>{s.award?.tied.length>1?'Random draw after a tie':'Voting results'} · {s.total} votes</strong>
 {ordered.map(id=>{
 const count=s.voteCounts[id]||0,pct=100*count/s.total,won=s.winners.includes(id)
 return <div key={id} style={{marginTop:14}}>
 <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',gap:8,flexWrap:'wrap',fontSize:16}}>
 <span style={{fontWeight:won?850:550}}>{won?'🏆 ':''}{s.roster[id]}{s.choice===id?' · your pick':''}</span>
 <b style={{whiteSpace:'nowrap'}}>{count} votes · {pct.toLocaleString('id-ID',{maximumFractionDigits:1})}%</b></div>
 <div style={{marginTop:5,borderRadius:6,height:8,background:'#e8e3f4'}}><div style={{height:'100%',width:pct+'%',borderRadius:6,background:won?'#5735d9':'#a797e6'}}/></div>

 </div>})}</div>
}
function Practice({set}){
 const [i,I]=useState(0),[ans,A]=useState([]),[left,L]=useState(null)
 const done=i===set.length-1,q=set[i+1],picked=ans[i]
 useEffect(()=>{
 if(left===null||done||picked!==undefined)return
 if(left<=0){A([...ans,-1]);return}
 let t=setTimeout(()=>L(left-1),1000);return()=>clearTimeout(t)
 },[left,picked,i])
 return <section className="paper"><small>PRIVATE PRACTICE • NO PRIZES</small><h2>{set[0]}</h2>
 {done?<><p>{ans.filter((v,j)=>set[j+1][4]===v).length} / {ans.length} correct</p><button onClick={()=>{A([]);I(0);L(null)}}>Play again</button></>:left===null?<button onClick={()=>L(20)}>Start round</button>:left>15?<h3>Get ready · {left-15}</h3>:<>
 <small>{i+1} / 3 · {left}s</small><p>{q[0]}</p>{q.slice(1,4).map((a,j)=><button key={j} disabled={picked!==undefined} style={{opacity:1,background:picked===undefined?'#125653':j===q[4]?'#10724d':j===picked?'#ad3038':'#686f70'}} onClick={()=>A([...ans,j])}>{a}</button>)}
 {picked!==undefined&&<><p>{picked===q[4]?'Correct!':(picked<0?'Time’s up. ':'Try again next time. ')+q[q[4]+1]}</p><button onClick={()=>{I(i+1);L(20)}}>Continue →</button></>}</>}
 </section>
}
function Board({s,r,refresh}){
 const [edit,E]=useState({msg:'',anon:false,key:null}),[status,Z]=useState('')
 async function post(){
 Z('Sending…')
 try{let res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({act:'post',token:r.token,x:edit})})
 if(!res.ok)throw Error();E({msg:'',anon:false,key:null});Z('Saved to the group board.');refresh()}catch{Z('Could not save. Check the connection or edit an existing note.')}
 }
 return <><section className="paper"><p>Everyone in the group can read these notes.</p><textarea aria-label="Group message" value={edit.msg} maxLength={450} onChange={e=>E({...edit,msg:e.target.value})}/><label><input type="checkbox" checked={edit.anon} onChange={e=>E({...edit,anon:e.target.checked})}/> Hide my name</label>
 <button disabled={!edit.msg.trim()||status==='Sending…'} onClick={post}>{edit.key===null?'Post note':'Save changes'}</button>
 {edit.key!==null&&<button onClick={()=>E({msg:'',anon:false,key:null})}>Cancel</button>}<p role="status">{status}</p>
 {!!s.notes.length&&<button onClick={()=>poster('',s.notes,'One last message')}>Save wall PNG</button>}</section>
 <div className="board">{s.notes.map((w,i)=><div key={i}><Note w={w} i={i}/>{w.own&&<button onClick={()=>{Z('');E({msg:w.msg,anon:w.anon,key:w.key});window.scrollTo(0,0)}}>Edit my note</button>}</div>)}</div></>
}
function Lane({s,r,draft,change,refresh,err}){
 const [tab,T]=useState(-1),[g,G]=useState('10')
 const tabs=['Learning recap','Wrapped','Practice games','Dear future me','One last message','A letter from Zaki','One more photo','Memory gallery','AOTM guide','Final goodbye']
 const sections=['Revisit the lesson','Awards & final scores','Five rounds, your pace','Keep a wish for later','Leave a note for everyone','Your signed postcard','Update your selfie','April to December','Personal Leadership Blueprint','A few words before you go']
 const go=i=>{T(i);window.scrollTo(0,0)}
 const f=s.flow,name=faces[s.me],left=Math.max(0,Math.ceil((s.cut-Date.now()-r.offset)/60000))
 const write=n=><div className="paper">{f[n][4].map((l,j)=><label key={j}>{l}<textarea rows={3} maxLength={400} value={draft[n+'-'+j]||''} onChange={e=>change(n+'-'+j,e.target.value)}/></label>)}<p>Draft saved on this browser only. Save your PNG before changing devices.</p><button onClick={()=>poster(name,f[n][4].map((l,i)=>(n===24?['Where I am','My fourth semester goal','My next step'][i]:l)+'\n'+(draft[n+'-'+i]||'')).join('\u001e'),f[n][1])}>Save Story PNG</button></div>
 return <main className="lane"><style>{`
 .lane{display:block;max-width:980px;padding:24px 0 70px;color:#133e39;font-family:system-ui}
 .lane h1{font:italic clamp(45px,8vw,94px)/1 Georgia;letter-spacing:-.055em;margin:28px 0}
 .lane h2{font:normal clamp(26px,4vw,38px)/1.12 Georgia;letter-spacing:-.025em}
 .lane .shelf{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,272px),1fr));gap:18px;margin-top:30px}
 .lane button{background:#115852;color:white;font:600 15px system-ui;border-radius:24px;margin:5px 4px 5px 0}
 .lane .leaf,.lane .paper{color:#103e38;background:#fffcf3;border:1px solid #163e321f;padding:clamp(18px,3vw,30px);border-radius:8px;box-shadow:0 5px 16px #4844260a;margin:15px 0;overflow-wrap:anywhere}
 .lane .leaf{display:block;width:100%;text-align:left;margin:0;min-height:166px;background:linear-gradient(135deg,#fffdf5 88%,#e7ce96 88.2%);transition:.25s}
 .lane .leaf:nth-child(3n+1){background-color:#d3e9df;background-image:linear-gradient(135deg,transparent 88%,#b1d3c4 88.2%)}
 .lane .leaf:nth-child(3n+2){background:#f8e8ca}
 .lane .leaf:last-child,.lane .last{background:#104d47;color:#fff7dc}
 .lane .leaf b{display:block;font:italic 30px Georgia;margin:18px 0 6px}
 .lane p,.lane label{font-size:17px;line-height:1.6}
 .lane .board .sticky button{background:none;color:#212143;border-radius:0}
 .lane textarea{width:100%;display:block;font:17px system-ui;padding:14px;margin:8px 0 22px}
 .lane .last{text-align:center;padding:60px 20px;border-radius:14px}
 .lane .last span{display:inline-block;font:italic 24px Georgia;margin:10px}
 @media(prefers-reduced-motion:no-preference){.lane .leaf:hover{transform:translateY(-5px) rotate(-1deg)}.lane .leaf,.lane .last span,.lane .paper{animation:enterLane .55s both}@keyframes enterLane{from{opacity:0;translate:0 14px}}}
 `}</style>
 {tab<0?<><small>U21　 /　 BSI SCHOLARSHIP UNGGULAN</small><h1>Memory <em>Lane.</em></h1><p>Welcome back, {name}. Pick up wherever you like.</p>
 <small>OPEN UNTIL 31 DEC 2026 · 23.59 WIB　 /　 {Math.floor(left/1440)}d {Math.floor(left/60)%24}h {left%60}m</small>
 <div className="shelf">{tabs.map((t,i)=><button className="leaf" key={i} style={{animationDelay:i*.045+'s'}} onClick={()=>go(i)}><small>{String(i+1).padStart(2,'0')}　↗</small><b>{t}</b>{sections[i]}</button>)}</div></>:<><button onClick={()=>go(-1)}>← Memory Lane</button><h1>{tabs[tab]}</h1></>}
 {err&&<p>{err}</p>}
 {tab===0&&<>{[11,12,13,14,15,16,17,19,20,22,23,24].map(i=><section className="paper" key={i}><h2>{f[i][1]}</h2><p>{f[i][2]}</p>{lessons[i]?.map(([a,b])=><p key={a}><b>{a}</b><br/>{b}</p>)}{i!==24&&f[i][4]&&<p>{f[i][4].join(' · ')}</p>}{f[i][0]==='quiz'&&<details><summary>Check answer</summary><p>{f[i][4][f[i][5]]}</p><p>{f[i][3]}</p></details>}</section>)}{write(24)}</>}
 {tab===1&&<>{s.awards.map(a=><div key={a.title} className="paper"><small>{a.title}</small><h2>{faces[a.i]} · {a.count} votes</h2>{a.i===s.me&&<AwardPreview name={name} title={a.title} count={a.count} canSave/>}</div>)}<h2>Final leaderboard</h2>{s.leaders.map((l,i)=><p key={l.i}>{i+1}. {faces[l.i]}　{l.points} pts</p>)}</>}
 {tab===2&&<><p>Practice results never affect the final leaderboard.</p>{Object.keys(s.games).map(k=><button key={k} onClick={()=>G(k)}>{s.games[k][0]}</button>)}<Practice key={g} set={s.games[g]}/></>}
 {tab===3&&write(27)}
 {tab===4&&<Board {...{s,r,refresh}}/>}
 {tab===5&&s.letter&&<Letter text={s.letter} r={r}/>}
 {tab===6&&<><p>Only your slot can change. New selfies appear for everyone. Your caption stays private.</p><Studio s={s} r={r}/></>}
 {tab===7&&<Memory r={r}/>}
 {tab===8&&<><h2>Personal Leadership Blueprint</h2>{lessons[26].map(([h,b])=><div className="paper" key={h}><h2>{h}</h2><p>{b}</p></div>)}<p>Checklist sebelum mengumpulkan</p>{f[26][4].map(t=><label style={{display:'block'}} key={t}><input type="checkbox"/> {t}</label>)}<p>Ikuti info pengumpulan dan tenggat dari grup WhatsApp.</p></>}
 {tab===9&&<div className="last"><small>APRIL TO DECEMBER　 /　 2026</small><h2>Different campuses.<br/>One chapter together.</h2>{faces.slice(0,12).map((t,i)=><span key={t} style={{animationDelay:i*.18+'s'}}>{t}</span>)}<FinalPhoto r={r}/><p>Thank you for every story, every brave first answer and every laugh between deadlines.</p><h2>Until our paths cross again.</h2><p>Ahmad Zaki<br/>Your mentor, 2026</p></div>}
 {tab>=0&&<div style={{marginTop:36}}><button onClick={()=>go(-1)}>All chapters</button>{tab<9&&<button onClick={()=>go(tab+1)}>{tabs[tab+1]} →</button>}</div>}
 </main>
}
function FinalPhoto({r}){
 const [pic,P]=useState(''),[ink,I]=useState('')
 useEffect(()=>{asset(r,'memory',33).then(a=>P(a.photos.find(x=>x.month==='December')?.pic)).catch(()=>{});asset(r,'signature',33).then(a=>I(a.pic)).catch(()=>{})},[])
 return <>{pic&&<img alt="Our original December photo" style={{width:'min(90%,340px)',display:'block',margin:'32px auto',transform:'rotate(-3deg)'}} src={pic}/>}{ink&&<img alt="Zaki" style={{width:100,filter:'invert(1)'}} src={ink}/>}</>
}

function Page(){
 const [s,S]=useState({}),[mode,M]=useState(''),[err,E]=useState(''),[sound,A]=useState(false),[idx,I]=useState(0),[draft,D]=useState({}),[clock,C]=useState(0)
 const ref=useRef({}),r=ref.current,host=mode==='host',p=mode==='join',k=s.kind,n=s.n,names=s.roster||[],ids=s.ids||[],demo=r.demo
 function ping(){if(!r.audio)return;let c=r.audio,o=c.createOscillator(),g=c.createGain();o.frequency.value=650;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.09,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.32);o.start();o.stop(c.currentTime+.33)}
 async function send(act='',x=null){
 if(act&&r.writing)return;if(act)r.writing=true; if(!r.mode||r.mode==='host'&&!r.host||!act&&r.busy)return
 let seq=++r.seq;r.busy=true
 try{let res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({act,x,n:r.n,joined:s.joined?.[ids.indexOf(x)],host:r.host,token:r.token,gate:r.gate,stage:r.stage,demo:r.demo,})})
 let t=await res.json();if(seq!==r.seq)return
 if(t.closed||t.waiting){document.querySelectorAll('dialog').forEach(d=>d.remove());r.closed=t.closed;S(t);return}
 if(!res.ok&&!t.error)throw Error();if(t.error){if(res.status===403){S({});r.n=undefined}E(t.error);if(res.status===403&&host){r.host='';sessionStorage.removeItem('mentor')}return}
 if(t.archive&&t.me!=null){r.archive=true;E("")}if(t.open){r.n=undefined;S(t);E("")}if(t.token){D({});localStorage.removeItem(r.key+'notes');localStorage.setItem(r.key,t.token);r.token=t.token}
 if(act){E('');r.busy=false;return send()}
 if(t.n!==r.n||t.winner!==r.win||t.shown!==r.shown){ping();E('');if(t.n!==r.n){document.querySelector("dialog")?.close();window.scrollTo(0,0)}}
 if(!t.letter&&r.hadLetter)document.querySelector("dialog")?.close();r.hadLetter=!!t.letter;if(t.now)r.offset=t.now-Date.now();r.quick=!!t.race?.start&&t.now<t.race.start+20750;r.n=t.n;r.win=t.winner;r.shown=t.shown;S(t);if(r.off){r.off=false;E('')}
 }catch{r.off=true;E('Koneksi terputus. Mencoba lagi…')}finally{if(act)r.writing=false;if(seq===r.seq)r.busy=false}
 }
 useEffect(()=>{let q=new URLSearchParams(location.hash.slice(1)),m=location.pathname.startsWith('/host')?'host':location.pathname.startsWith('/stage')?'stage':'join'
 r.mode=m;r.seq=0;r.demo=location.search.includes('demo');r.key='u21-'+r.demo;r.token=m==="join"?localStorage.getItem(r.key):null;r.gate=q.get('room');r.stage=q.get('stage');r.host=m==='host'?sessionStorage.getItem('mentor'):null;M(m);D(JSON.parse(localStorage.getItem(r.key+'notes')||'{}'));send()
 let a=setInterval(()=>{if(!r.closed&&!r.busy&&(r.quick||Date.now()-(r.lastPoll||0)>=(r.archive?10000:2100))){r.lastPoll=Date.now();send()}},750),b=setInterval(()=>{C(Date.now());if(r.end&&r.end>=Date.now()&&r.end-Date.now()<3000)ping()},1000);return()=>{clearInterval(a);clearInterval(b)}},[])
 r.end=s.end
 useEffect(()=>{if(s.cut&&clock+r.offset>=s.cut){r.closed=true;document.querySelectorAll('dialog').forEach(d=>d.remove());S({closed:true})}},[clock,s.cut])
 const link=(stage=false)=>location.origin+(stage?'/stage':'/')+(demo?'?demo':'')+'#'+(stage?'stage='+s.stage:'room='+s.gate)
 const form=(fn,children)=><form onSubmit={e=>{e.preventDefault();fn(Object.fromEntries(new FormData(e.currentTarget)))}}>{children}</form>
 function change(key,v){let d={...draft,[key]:v};D(d);localStorage.setItem(r.key+'notes',JSON.stringify(d))}
 let fields=['reflect','future'].includes(k),labels=k==='plan'?[]:s.opts||[],val=i=>draft[n+'-'+i]??(k==='plan'&&i===0?draft['24-1']:'')??'',remain=Math.max(0,Math.ceil((s.end-clock)/1000))
 let csv=()=>save('U21.csv','Nama,Join UTC,Aktivitas,Voucher,Status\n'+s.stats.map(row=>{let prize=s.prizes.find(t=>names[t.i]===row[0]);return [...row,prize?.code,prize?prize.paid?'Dibayar':'Menunggu':''].join(',')}).join('\n'))
 if(s.closed||s.waiting)return <main style={{display:'block',maxWidth:760}}><small>U21 • DECEMBER 2026</small><h1>{s.closed?'Until we meet again.':'One more step.'}</h1><p>{s.closed?'This chapter has closed. Thank you for being part of it.':'Ask Zaki via WhatsApp to verify this device, then keep this page open.'}</p></main>
 if(s.archive&&s.me!=null)return <Lane key={s.me} {...{s,r,draft,change,err}} refresh={()=>send()}/>
 return <div className={['bye','letter'].includes(k)?'night':''}><header><div className="brand">U21 | BSI Scholarship Unggulan</div><span>{demo?'PRACTICE • ':''}23 DEC 2026</span><button aria-label="Sound effects" aria-pressed={sound} onClick={()=>{r.audio=sound?null:new AudioContext();A(!sound);ping()}}>{sound?<Volume2/>:<VolumeX/>}</button></header>
 {s.leaders&&<details className="ranking"><summary>Leaderboard • {s.leaders[0]?.points||0} top score</summary>{s.leaders.map((l,i)=><div key={l.i}>{i+1}. {names[l.i]} • {l.points} points {l.won?' • winner':''}</div>)}</details>}
 {err&&<div className="error">{err}</div>}
 {n==null?<main className="landing" style={{display:"block",maxWidth:820}}><section><small>MENTORING  /  13</small><h1>One Last<br/><em>Session.</em></h1><p>Lead yourself before leading others.</p>
 {host?form(v=>{sessionStorage.setItem('mentor',v.key);r.host=v.key;send()},<><input type="password" name="key" required placeholder="Password mentor"/><button>Open dashboard →</button></>):s.open?form(v=>send('join',v.name),<><select name="name" required defaultValue=""><option disabled value="">Choose your name</option>{s.open.map(a=><option key={a}>{a}</option>)}</select><button>Continue <ArrowRight/></button><p>{s.archive?'Missing your name? Use your original browser or message Zaki on WhatsApp.':s.count+' joined'}</p></>):<p>{err?'Ask Zaki for your invitation link.':'Connecting…'}</p>}
 </section></main>:<main className={host?'host':''}>
 <section key={n} className={"scene hue"+n%5}>
 <small>{demo?'PRACTICE  /  ':''}{k==='vote'?'WRAPPED  /  '+(n-2)+' OF 7':p?names[s.me]:ids.length+' PRESENT'} {remain>0?' • '+Math.floor(remain/60)+':'+String(remain%60).padStart(2,'0'):''}</small>
 <progress max="34" value={n+1}/>{[13,22,24].includes(n)&&<Illustration n={n}/>}<h1>{s.title.replaceAll("-"," ")}</h1><p>{s.desc}</p>
 {lessons[n]?.map(([t,v])=><details key={t} className="lesson" open={k==='plan'}><summary>{t}</summary>{v}</details>)}
 {k==='plan'&&<a target="_blank" rel="noreferrer" href="https://docs.google.com/presentation/d/1tefl2I-nIEZESnSUEKXxF87kiG4bXRUdX_FA0pntji4/edit?usp=sharing">Worksheet resmi ↗</a>}
 {p&&['👏','❤️','🔥'].map(x=><button key={x} onClick={()=>send('react',x)}>{x}</button>)}
 <div className="float">{s.reactions.filter(r=>clock-r.time<4500).map(r=><span key={r.time}>{r.x}</span>)}</div>
 {['lobby','bye'].includes(k)&&<div className="chips" style={k==="bye"?{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(145px,1fr))",textAlign:"center"}:{}}>{(k==='bye'?names:ids.map(i=>names[i])).map((t,i)=><span style={{animationDelay:i*.13+'s',...(k==='bye'?{background:'transparent',color:'inherit',font:'italic 21px Georgia',animation:'show .8s both',animationDelay:i*.13+'s'}:{})}} key={t}>{t}</span>)}</div>}
 {k==='roles'&&['MC','Tilawah','Dokumentasi'].map((role,j)=><article key={role}><small>{role}</small><h2 key={s.roles[j]}>{names[s.roles[j]]||'—'}</h2>{host&&<><button onClick={()=>send('roles',{j})}>Shuffle</button><select value={s.roles[j]??''} onChange={e=>send('roles',{j,i:e.target.value})}><option disabled value="">Select</option>{ids.map(i=><option key={i} disabled={s.roles.includes(i)} value={i}>{names[i]}</option>)}</select></>}</article>)}
 {host&&k==='roles'&&<button onClick={()=>send('roles',{j:-1})}>Shuffle all</button>}
 {s.voteCounts?<VoteResults s={s}/>:(labels.length>0||k==='vote')&&!fields&&<><div className="choices">{(k==='vote'?(s.candidates||ids):labels).map((v,j)=>{let id=k==='vote'?v:j;return <button className={s.correct===j?'green':s.choice===id?s.correct!=null?'red':'selected':''} key={id} disabled={!p||s.done||s.shown||id===s.me} onClick={()=>send('answer',id)}>{k==='vote'?names[v]:v} {s.result?' · '+(s.result[j]||0):''}{s.correct===j?' ✓':s.choice===id?s.correct!=null?' ✗':' • your pick':''}</button>})}</div>
 {s.why&&<article>{s.why}</article>}{null}
 {host&&!s.shown&&<button onClick={()=>send('show')}>Close & reveal</button>}</>}
 {fields&&labels.map((l,i)=><label key={l}>{l}{p&&<textarea value={val(i)} maxLength={400} onChange={e=>change(n+'-'+i,e.target.value)}/>}</label>)}
 {fields&&p&&<><button onClick={()=>poster(names[s.me],labels.map((l,i)=>(k==='reflect'?['Where I am','My fourth semester goal','My next step'][i]:l)+'\n'+val(i)).join('\u001e'),s.title)}>Story PNG</button>{!s.done&&<button disabled={!labels.every((_,i)=>val(i).trim())} onClick={()=>send('answer',true)}>Done</button>}</>}
 {k==='wall'&&<>{p&&!s.done&&form(v=>send('answer',v),<><textarea name="msg" required maxLength={450}/><label><input type="checkbox" name="anon"/> Post anonymously</label><button>Send</button></>)}<div className="board">{s.wall.map((w,i)=><Note key={i} i={i} w={w} approve={host?()=>send('approve',w.id):null}/>)}</div>{s.wall.some(w=>w.ok)&&<button onClick={()=>poster('',s.wall.filter(w=>w.ok),'One last message')}>Wall PNG</button>}</>}
 {k==='gift'&&<Race s={s} send={send} p={p} host={host} time={clock+(r.offset||0)}/>}
 {n===32&&(p||host||mode==="stage")&&<Studio s={s} r={r} host={host} send={send}/>}
 {n===33&&(host||(!demo&&mode==='stage')||(p&&s.letter))&&<Memory r={r}/>}
 {host&&n===30&&<Letter text={'Dear mentor,\n\nThis preview shows the postcard design and signature. Each participant will receive their own personal note.'} r={r}/>}
 {p&&(n===30||n===33)&&(s.letter?<Letter text={s.letter} r={r}/>:<p>Waiting for Zaki to verify this device.</p>)}
 {p&&n===33&&draft['27-0']&&<button onClick={()=>poster(names[s.me],['What I want to remember','A dream I’m working toward','One habit I will start'].map((t,i)=>t+'\n'+(draft['27-'+i]||'')).join('\u001e'),'Dear future me,')}>Save my letter again</button>}
 {(labels.length||['vote','wall'].includes(k))?<p>{s.done?'✓ Recorded · ':''}{s.total}/{ids.length} responses</p>:null}
 {p&&s.prizes.filter(v=>+v.k===n).map(v=><Reward key={v.code} v={v} demo={demo} name={names[v.i]}/> )}
 </section>
 {host&&<aside>{demo&&<><small>KONTROL MENTOR • {n+1}/{s.list.length}</small><select value={n} onChange={e=>send('go',+e.target.value)}>{s.list.map((t,i)=><option key={i} value={i}>{i+1}. {t}</option>)}</select>
 <div className="nav"><button disabled={!n} onClick={()=>send('go',n-1)}><ArrowLeft/></button><button disabled={n===33} onClick={()=>{if(k!=="gift"||s.winner||confirm("Lewati tantangan tanpa mengumumkan hadiah?"))send("go",n+1)}}>Lanjut <ArrowRight/></button></div>
 <p>{s.note}</p>{[1,3,5,0].map(i=><button key={i} onClick={()=>send('timer',i)}>{i?i+'m':'Stop'}</button>)}
 </>}<hr/><button onClick={()=>navigator.clipboard.writeText(link()).then(()=>alert('Link peserta disalin'),()=>prompt('Salin link',link()))}>Salin link peserta</button>{demo&&<a target="_blank" href={link(true)}>Buka Stage ↗</a>}
 <details><summary>Peserta & laporan ({ids.length})</summary>{ids.map(i=><p key={i}>{names[i]} · {s.stats[ids.indexOf(i)][2]} respons <button onClick={()=>send("verify",i)}>{s.verified.includes(i)?"✓ Batalkan verifikasi":"Verifikasi surat & foto"}</button><button onClick={()=>confirm('Lepaskan perangkat? Respons tetap disimpan.')&&send('reset',i)}>Lepas</button></p>)}{names.length<20&&form(v=>send('add',v.name),<><input name="name" required pattern="[a-zA-Z][a-zA-Z .’\x27]{1,50}" placeholder="Nama tambahan"/><button>Tambah peserta</button></>)}<button onClick={csv}><Download/> CSV</button></details>
 <details><summary>Surat personal</summary><select value={idx} onChange={e=>I(+e.target.value)}>{names.map((t,i)=><option value={i} key={i}>{t}</option>)}</select><div key={idx}>{form(v=>send('letter',{i:idx,msg:v.msg}),<><textarea maxLength={1500} rows={6} name="msg" defaultValue={s.letters[idx]} required/><button>Save</button> {s.letters[idx]?'✓ Tersimpan':''}</>)}</div></details>
 <details><summary>Voucher ({s.prizes.length}/5)</summary>{s.prizes.map(v=><p key={v.k}>{names[v.i]} · {v.code} <button disabled={v.paid} onClick={()=>confirm('Transfer sudah berhasil?')&&send('paid',v.k)}>{v.paid?'Lunas':'Tandai lunas'}</button></p>)}</details>
 <a href={demo?'/host':'/host?demo'}>{demo?'Kembali ke live':'Mode latihan →'}</a>{demo&&<><button onClick={()=>send('bots')}>+8 peserta demo</button><button onClick={()=>send('simulate')}>Isi respons demo</button></>}
 </aside>}</main>}
 <footer>BSI SCHOLARSHIP UNGGULAN　 /　 AHMAD ZAKI</footer></div>
}

const phonePass=new URLSearchParams(location.hash.slice(1)).get('selfie')
createRoot(document.getElementById('root')).render(phonePass?<Studio s={{}} r={{demo:location.search.includes('demo')}} pass={phonePass}/>:<Page/>)


