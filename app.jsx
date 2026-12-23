import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Volume2,VolumeX,ArrowRight,ArrowLeft,Download} from 'lucide-react'
function save(name,data){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function poster(name,copy,tag='MY 2027 COMMITMENT'){
 const c=document.createElement('canvas');c.width=1080;c.height=1920
 const g=c.getContext('2d'),ink='#241851'
 g.fillStyle='#5942ea';g.fillRect(0,0,1080,1920)
 function label(t,x,y,size,color=ink){g.fillStyle=color;g.font='bold '+size+'px Arial';g.fillText(t,x,y,870)}
 function dot(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 dot(960,120,255,'#ff8568');dot(130,1860,320,'#ffaada')
 label('U21   /   23.12.26',85,136,43,'white');label('',812,213,185)
 function card(x,y,w,h,color){g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,50);g.fill()}
 card(60,300,960,1360,'#fff9ee');label(tag,105,408,42,'#5739e6');label(name,105,540,82)
 const wall=Array.isArray(copy)
 function lines(t,width,size){g.font=size+'px Arial';let a=[''];for(const ch of Array.from(t)){if(ch==='\n'||g.measureText(a.at(-1)+ch).width>width)a.push('');if(ch!=='\n')a[a.length-1]+=ch}return a}
 if(wall){copy.forEach((w,i)=>{let x=95+i%3*300,y=590+Math.floor(i/3)*145;card(x,y,285,136,['#feb5db','#ffda74','#a3e4ff'][i%3]);label(w.by,x+17,y+33,20);lines(w.msg,250,19).slice(0,4).forEach((l,j)=>g.fillText(l,x+17,y+57+j*21))})}
 else {let size=57,a;do{a=lines(copy,860,size);if(a.length*size*1.3<980)break;size--}while(size>14);g.fillStyle=ink;a.slice(0,Math.floor(980/(size*1.3))).forEach((l,i)=>g.fillText(l,110,640+i*size*1.3))}
 label('One Last Session.',80,1815,68);label('',825,1840,158,'#ffeb72')
 preview(c)
}
function letterCanvas(message,ink){
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=1200
 const [title,...paras]=message.trim().split(/\n\s*\n/)
 if(paras.at(-1)?.startsWith('—'))paras.pop()
 let rows=[],y,size=42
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
 if(y<3780)break
 size-=2
 }while(size>16)
 c.height=Math.max(2134,Math.ceil(y+300))
 const H=c.height,blue='#253b64',red='#c94c38',cream='#fff8e6'
 function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function type(t,x,y,font,color=blue,w=980){g.fillStyle=color;g.font=font;g.fillText(t,x,y,w)}
 function circle(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 rect(0,0,1200,H,cream)
 g.save();g.transform(1,0,-.65,1,0,0)
 for(let i=0;i<1200+H;i+=154){rect(i,0,46,H,red);rect(i+77,0,46,H,blue)}
 g.restore();rect(24,24,1152,H-48,cream)
 for(let i=0;i<27000;i++)rect(Math.random()*1200,Math.random()*H,2,2,'#7956290d')
 type('U21   |   BSI Scholarship Unggulan',108,110,'bold 29px Arial')
 type('Menuju semester 4',108,173,'italic 46px Georgia,serif',red)
 type(title,106,298,'italic 82px Georgia,serif',blue,800)
 g.save();g.translate(948,79);g.rotate(.08)
 rect(0,0,168,201,red)
 for(let i=0;i<10;i++)for(let x of [0,168])circle(x,10+i*20,5,cream)
 for(let i=0;i<8;i++)for(let y of [0,201])circle(13+i*20,y,5,cream)
 rect(14,14,140,173,cream);rect(19,19,130,120,'#acdbe8')
 circle(85,82,42,'#ffbc45')
 for(let [x,y,c] of [[133,164,'#429483'],[34,175,blue]]){g.save();g.beginPath();g.rect(19,19,130,120);g.clip();circle(x,y,84,c);g.restore()}
 type('U21    •    04',30,174,'bold 21px monospace')
 g.restore()
 g.strokeStyle='#253b6488';g.lineWidth=4
 for(let i=0;i<3;i++){let y=180+i*16;g.beginPath();g.moveTo(805,y);g.bezierCurveTo(865,y-40,905,y+40,987,y);g.stroke()}
 for(const [line,pos] of rows)type(line,110,pos,size+'px Georgia,serif','#302839')
 if(ink){g.save();g.globalCompositeOperation='multiply';g.drawImage(ink,795,H-297,282,165);g.restore()}
 type('23 Desember 2026',110,H-111,'italic 35px Georgia,serif',red)
 g.textAlign='right';type('Zaki',1030,H-83,'italic 52px Georgia,serif',blue)
 return c
}
function asset(r,act,n){
 return fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({act,token:r.token,n})}).then(res=>{if(!res.ok)throw Error();return res.json()})
}
function Letter({text,r}){
 const [card,set]=useState(null),[retry,again]=useState(0)
 useEffect(()=>{let active=true;set(null)
 async function render(){
 let ink
 if(!r.demo){const v=await asset(r,'signature',r.n);if(!v.pic)throw Error();ink=new Image();ink.src=v.pic;await ink.decode()}
 if(active){let canvas=letterCanvas(text,ink);set({canvas,url:canvas.toDataURL()})}
 }
 render().catch(()=>active&&set(false));return()=>{active=false}
 },[text,r.token,retry,r.n])
 return <details className="lesson envelope"><summary>Buka kartu pos dari Zaki</summary>
 {card?<><img src={card.url} style={{display:'block',width:'100%',maxWidth:660,margin:'22px auto',boxShadow:'0 9px 24px #34255225'}} alt={text}/><button onClick={()=>preview(card.canvas,'Kartu Pos U21')}>Simpan kartu pos PNG</button></>:<div style={{whiteSpace:'pre-line',textAlign:'left'}}>{text}<br/>{card===false?<button onClick={()=>again(retry+1)}>Muat ulang kartu pos</button>:'Menyiapkan kartu pos…'}</div>}
 <button onClick={()=>navigator.clipboard.writeText(text).then(()=>alert('Surat disalin'),()=>alert('Salin teks belum tersedia di browser ini'))}>Salin teks</button></details>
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
 <div style={{font:'italic 36px Georgia,serif'}}>U21 Memories</div>
 {!photos?<button onClick={()=>again(retry+1)}>Muat ulang album</button>:!photos.length?<p>Memuat album U21…</p>:<>
 <div style={{marginTop:8,font:'500 15px system-ui'}}>{photos.length} foto · 2026 · Ketuk foto untuk memperbesar</div>
 <div className="prints">{photos.map((v,j)=><figure key={v.month}>
 <button className="print" onClick={()=>openPhoto(v)} aria-label={'Perbesar foto '+v.month}>
 <img alt={'Mentoring U21 bulan '+v.month} src={v.pic}/>
 <span>{v.month}<small>{String(j+1).padStart(2,'0')} / {photos.length}</small></span>
 </button></figure>)}</div>
 <div style={{textAlign:'center',font:'italic 23px/1.45 Georgia,serif'}}>makasih udah jadi bagian dari U21.<br/>semangat masuk semester 4 yaa!</div>
 <dialog ref={zoom} aria-label="Foto mentoring" onClick={()=>zoom.current.close()}><img alt="Foto mentoring"/><button>Tutup</button></dialog>
 </>}
 </div>
}
function preview(c,label='Story U21'){
 const d=document.createElement('dialog');d.innerHTML='<img alt="Story U21"><p>Di HP, tekan lama gambar untuk menyimpan.</p><a download="U21.png">Unduh PNG</a><button>Tutup</button>';document.body.append(d)
 d.querySelector('img').alt=label;d.querySelector('a').download=label+'.png';let url=c.toDataURL('image/png');d.querySelector('img').src=d.querySelector('a').href=url;d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()
 c.toBlob(blob=>{if(!blob||!d.open)return;const fileUrl=URL.createObjectURL(blob);const link=d.querySelector('a');link.href=fileUrl;const view=document.createElement('a');view.href=fileUrl;view.target='_blank';view.rel='noopener';view.textContent='Buka gambar';d.append(view);d.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(fileUrl),60000));if(!navigator.canShare)return;let files=[new File([blob],label+'.png',{type:'image/png'})];if(navigator.canShare({files})){let btn=document.createElement('button');btn.textContent='Bagikan';btn.onclick=()=>navigator.share({files}).catch(()=>{});d.prepend(btn)}})
}
function Note({w,approve,i}){
 const [big,B]=useState(false)
 return <article className="sticky" onPointerMove={e=>{let el=e.currentTarget,b=el.getBoundingClientRect();el.style.transform='perspective(620px) rotateX('+(0.5-(e.clientY-b.top)/b.height)*19+'deg) rotateY('+((e.clientX-b.left)/b.width-.5)*20+'deg)'}} onPointerLeave={e=>e.currentTarget.style.transform=''} style={{'--r':(i%3-1)*3+'deg'}}><button className={big?'':'short'} onClick={()=>B(!big)}>{w.msg}</button><small> {w.by}</small>{approve&&!w.ok&&<button onClick={approve}>Tayangkan</button>}</article>
}
const lessons={
13:[['01 / Pikiran','“Kalau aku minta bantuan, aku merepotkan.” Coba cek dulu apakah temanmu punya waktu.'],['02 / Emosi','Kenali rasa cemas sebelum mengiyakan semua tugas.'],['03 / Tindakan','“Aku bisa selesaikan desain jam 8. Bisa bantu cek isi sebelum jam 9?”']],
14:[['Notice','Aku selalu bengong kalau tiga chat masuk bersamaan.'],['Manage','Matikan notifikasi 25 menit. Selesaikan satu bagian.'],['Learn','Minta tim menilai apakah jadwal update ini membantu.']],
22:[['Amanah','Tanggung jawab tetap ada saat tidak ada yang mengawasi.'],['Akuntabilitas','Evaluasi harta pejabat memberi contoh pentingnya transparansi.'],['Muhasabah','Sebelum menagih tim, cek kembali janji yang kamu buat sendiri.']],
23:[['Pemicu','Setiap selesai rapat'],['Rutinitas','Catat siapa mengerjakan apa dan kapan selesai.'],['Evaluasi','Jumat sore, cocokkan janji dengan hasil nyata.']],
26:[['01 / Peta diri','Target semester 4 • memimpin satu proker tanpa telat tugas kuliah. Kekuatan • rapi menyusun jadwal. Sumber daya • partner divisi dan kalender.'],['02 / Area perbaikan','Sering ambil alih pekerjaan karena takut hasilnya beda. Akibatnya waktu belajar berkurang dan tim kehilangan kesempatan latihan.'],['03 / Stop · Start · Continue','Stop revisi diam-diam. Start sepakati contoh hasil dan cek progres tiga hari sebelumnya. Continue evaluasi mingguan.']]}
function Music({n}){
 const [on,set]=useState(false),ctx=useRef()
 const mood=n>=27&&n!==29?2:[10,18,21,25].includes(n)?1:0
 useEffect(()=>{if(!on)return
 let c=ctx.current,j=0,seq=[[60,64,67,71,69,67,64,62],[60,67,72,76,74,69,64,67],[62,65,69,72,70,69,65,60]][mood]
 function tick(){let t=c.currentTime
 for(let key of [seq[j%8],j%4===0?seq[j%8]-12:null]){if(!key)continue
 let o=c.createOscillator(),g=c.createGain();o.frequency.value=440*2**((key-69)/12);o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.033,t+.065);g.gain.exponentialRampToValueAtTime(.0001,t+1.8);o.start();o.stop(t+2)}j++}
 tick();let timer=setInterval(tick,[580,310,775][mood]);return()=>clearInterval(timer)},[on,mood])
 return <button onClick={()=>{ctx.current??=new AudioContext();on?ctx.current.suspend():ctx.current.resume();set(!on)}}>♫ {on?'Jeda':'Musik'}</button>
}
function Race({s,send,p,host,time}){
 const a=s.race;if(!a)return null
 let left=Math.ceil((a.start+20000-time)/1000),rank=[...s.leaders].sort((a,b)=>b.round-a.round),finished=a.correct!=null
 return <div className="race"><article>Jawaban benar bernilai 100 poin ditambah maksimal 20 poin kecepatan. Skor ronde tertinggi menang. Jika seri, pemenang diundi. Satu voucher per orang. {s.n===29&&'Salah atau terlambat berarti gugur di ronde ini.'}</article>
 {a.q>0&&<><small>SOAL {a.q} / 3 • {a.count} JAWABAN</small><h2>{a.question?.[0]||('Bersiap '+Math.max(1,left-20))}</h2>
 {a.question&&!finished&&<strong>{Math.max(0,left)} detik</strong>}
 {p&&!a.eligible&&<p>Kamu gugur. Yuk dukung temanmu!</p>}
 <div className="choices">{a.question?.slice(1).map((v,i)=><button key={i} disabled={!p||!a.eligible||finished||a.mine!=null||left<=0} className={a.correct===i?'green':a.mine===i?finished?'red':'selected':''} onClick={()=>send('play',{q:a.q,ans:i})}>{v}{a.correct===i?' ✓':a.mine===i&&finished?' ✗':''}</button>)}</div></>}
 {host&&!s.winner&&(!a.q||finished)&&(a.q<3?<button onClick={()=>send('start',a.q)}>Mulai soal {a.q+1}</button>:rank.some(l=>!l.won&&l.round)?<button onClick={()=>send('draw')}>Umumkan pemenang</button>:<button onClick={()=>send('retry')}>Belum ada kandidat. Ulangi ronde</button>)}
 {finished&&<article><small>SKOR RONDE</small>{rank.filter(l=>l.round).map(l=><div key={l.i}>{s.roster[l.i]} • {l.round} {l.won?' • sudah menang':''}</div>)}</article>}
 {s.winner&&<h2 className="prize">{s.roster[s.winner]} • GoPay Rp20.000</h2>}</div>
}
function paintStory(canvas,img,theme,caption,name){
 const g=canvas.getContext('2d'),paper=theme===0,night=theme===1
 const ink=['#522234','#fff5dd','#e0ff62'][theme],accent=['#b63545','#eed199','#ff9cdf'][theme]
 function box(x,y,w,h,c,r=0){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function type(t,x,y,font,color=ink,width=910,align='center'){
 g.textAlign=align;g.font=font;g.fillStyle=color;g.fillText(t,x,y,width)}
 const bg=g.createLinearGradient(0,0,760,1920)
 ;[['#fff4dd','#ffd8c6'],['#090e26','#384978'],['#4021be','#241699']][theme].forEach((c,i)=>bg.addColorStop(i,c))
 box(0,0,1080,1920,bg)
 if(paper){
 for(let i=0;i<18000;i++)box((i*653.3)%1080,(i*i*13.73)%1920,2,2,'#7535220c')
 }else if(night){
 for(let i=0;i<160;i++)box(i*143.33%1080,i*i*5.29%1920,i%3+1,i%3+1,'#ffefcb99',2)
 }else{
 g.lineWidth=43;for(let i=0;i<5;i++){g.beginPath();g.ellipse(1030,1380,310+i*65,700+i*65,.6,0,7);g.strokeStyle=i%2?'#6e55fc':'#5333db';g.stroke()}
 }
 const left=104,right=976
 type('U21',left,216,'bold 43px Georgia',ink,96,'left')
 type('BSI Scholarship Unggulan',222,214,'28px Arial',ink,388,'left')
 type('23 Des ’26',right,216,'italic 36px Georgia',accent,222,'right')
 if(paper){
 type('Little',left,373,'italic 117px Georgia',ink,250,'left')
 type('Memories',right,455,'bold 136px Georgia',accent,641,'right')
 }else if(night){
 type('One Last',left,361,'104px Georgia',ink,435,'left')
 type('Session.',right,470,'italic 150px Georgia',accent,523,'right')
 }else{
 type('U21',left,372,'900 148px Arial',ink,238,'left')
 type('Wrapped',right,467,'900 142px Arial',accent,615,'right')
 }
 const message=caption.trim().replace(/\s+/g,' ')
 let lines=[],size=paper?56:52
 const family=theme===2?'bold ':'italic '
 for(;message&&size>=22;size-=2){
 g.font=family+size+'px '+(theme===2?'Arial':'Georgia')
 lines=['']
 for(let word of message.split(' ')){
 let next=(lines.at(-1)+' '+word).trim()
 if(g.measureText(next).width<=880){lines[lines.length-1]=next;continue}
 if(lines.at(-1))lines.push('')
 for(const ch of word){if(g.measureText(lines.at(-1)+ch).width>880)lines.push('');lines[lines.length-1]+=ch}
 }
 if(lines.length*size*1.24<=278)break
 }
 const bottom=(message?1510:1540)-lines.length*size*1.24,top=paper?606:570
 const w=paper?824:864,h=bottom-top
 g.save();g.translate(540,(top+bottom)/2);if(paper)g.rotate(-.025)
 g.shadowColor='#14102b44';g.shadowBlur=35;g.shadowOffsetY=22
 const pad=paper?28:night?3:10
 box(-w/2-pad,-h/2-pad,w+2*pad,h+2*pad+(paper?28:0),paper?'#fffef7':ink,theme===2?66:5)
 g.shadowColor='transparent'
 g.save();g.beginPath();g.roundRect(-w/2,-h/2,w,h,theme===2?56:2);g.clip()
 if(img){
 const W=img.naturalWidth||img.width,H=img.naturalHeight||img.height
 function draw(scale){g.drawImage(img,-W*scale/2,-H*scale/2,W*scale,H*scale)}
 g.save();g.filter='blur(32px)';draw(Math.max(w/W,h/H)*1.2);g.restore()
 box(-w/2,-h/2,w,h,'#150d2f44');draw(Math.min(w/W,h/H))
 }else{box(-w/2,-h/2,w,h,night?'#28355a':paper?'#f2cbbc':'#533bd8');type('Pilih foto favoritmu',0,15,'44px Georgia')}
 g.restore()
 if(paper){g.translate(-195,-h/2-22);g.rotate(-.12);box(-107,-30,214,60,'#edb15bbd')}
 g.restore()
 lines.forEach((l,i)=>type(l,left+8,bottom+130+(i+.8)*size*1.24,family+size+'px '+(theme===2?'Arial':'Georgia'),ink,856,'left'))
 g.save();g.translate(right-6,1736);g.rotate(paper?-.042:0);type(name,0,0,theme===2?'bold 37px Arial':'italic 46px Georgia',accent,770,'right');g.restore()
}
function Studio({s,r,host,send}){
 const canvas=useRef(),[img,set]=useState(null),[caption,C]=useState(''),[theme,T]=useState(0),[msg,M]=useState(''),[shared,H]=useState(null)
 const names=['Little Memories','One Last Session','U21 Wrapped']
 useEffect(()=>{H(null);if(!s.photo)return;let live=true
 fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({act:'getPhoto',n:32,demo:r.demo,token:r.token,host:r.host,stage:r.stage})}).then(res=>res.json()).then(t=>{if(live&&t.pic)H(t.pic)}).catch(()=>M('Coba muat ulang foto bersama.'));return()=>{live=false}},[s.photo])
 async function load(src){try{let pic=new Image();pic.src=src;await pic.decode();set(pic);M('')}catch{M('Foto tidak terbaca. Coba JPG atau PNG.')}finally{if(src.startsWith('blob:'))URL.revokeObjectURL(src)}}
 function upload(){let c=document.createElement('canvas'),k=Math.min(1,1920/Math.max(img.width,img.height));c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);let data=c.toDataURL('image/jpeg',.82);if(data.length>1700000)data=c.toDataURL('image/jpeg',.48);if(data.length>1700000)return M('Pilih foto beresolusi lebih kecil.');send('photo',data)}
 const owner=s.roster[s.me]||'Ahmad Zaki'
 useEffect(()=>{paintStory(canvas.current,img,theme,caption,owner)},[img,theme,caption,owner])
 return <div className="studio"><canvas width="1080" height="1920" ref={canvas}/><div><label>Pilih foto dari galeri • semua rasio<input type="file" accept="image/*" onChange={e=>{let f=e.target.files[0];if(f)load(URL.createObjectURL(f))}}/></label>
 {shared&&<button onClick={()=>load(shared)}>Gunakan foto bersama</button>}
 {host&&<><button disabled={!img} onClick={()=>confirm('Bagikan foto asli yang sudah diperkecil ke seluruh peserta sesi ini?')&&upload()}>Bagikan foto ke sesi</button>{shared&&<button onClick={()=>send('photo',null)}>Tarik foto bersama</button>}</>}
 <select value={theme} onChange={e=>T(+e.target.value)}>{names.map((v,i)=><option value={i} key={v}>{v}</option>)}</select>
 <label>Pesan di foto (opsional)<textarea value={caption} rows={3} maxLength={140} placeholder="Tulis kenanganmu bareng U21…" onChange={e=>C(e.target.value)}/><small>{caption.length}/140</small></label>
  <button disabled={!img} onClick={()=>preview(canvas.current)}>Simpan Story PNG</button>{msg}</div></div>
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

function Page(){
 const [s,S]=useState({}),[mode,M]=useState(''),[err,E]=useState(''),[sound,A]=useState(false),[idx,I]=useState(0),[draft,D]=useState({}),[clock,C]=useState(0)
 const ref=useRef({}),r=ref.current,host=mode==='host',p=mode==='join',k=s.kind,n=s.n,names=s.roster||[],ids=s.ids||[],demo=r.demo
 function ping(){if(!r.audio)return;let c=r.audio,o=c.createOscillator(),g=c.createGain();o.frequency.value=650;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.09,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.32);o.start();o.stop(c.currentTime+.33)}
 async function send(act='',x=null){
 if(act&&r.writing)return;if(act)r.writing=true; if(!r.mode||r.mode==='host'&&!r.host||!act&&r.busy)return
 let seq=++r.seq;r.busy=true
 try{let res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({act,x,n:r.n,joined:s.joined?.[ids.indexOf(x)],host:r.host,token:r.token,gate:r.gate,stage:r.stage,demo:r.demo,})})
 let t=await res.json();if(seq!==r.seq)return
 if(!res.ok&&!t.error)throw Error();if(t.error){if(res.status===403){S({});r.n=undefined}E(t.error);if(res.status===403&&host){r.host='';sessionStorage.removeItem('mentor')}return}
 if(t.open){r.n=undefined;S(t);E("")}if(t.token){D({});localStorage.removeItem(r.key+'notes');localStorage.setItem(r.key,t.token);r.token=t.token}
 if(act){E('');r.busy=false;return send()}
 if(t.n!==r.n||t.winner!==r.win||t.shown!==r.shown){ping();E('');if(t.n!==r.n){document.querySelector("dialog")?.close();window.scrollTo(0,0)}}
 if(!t.letter&&r.hadLetter)document.querySelector("dialog")?.close();r.hadLetter=!!t.letter;if(t.now)r.offset=t.now-Date.now();r.n=t.n;r.win=t.winner;r.shown=t.shown;S(t);if(r.off){r.off=false;E('')}
 }catch{r.off=true;E('Koneksi terputus. Mencoba lagi…')}finally{if(act)r.writing=false;if(seq===r.seq)r.busy=false}
 }
 useEffect(()=>{let q=new URLSearchParams(location.hash.slice(1)),m=location.pathname.startsWith('/host')?'host':location.pathname.startsWith('/stage')?'stage':'join'
 r.mode=m;r.seq=0;r.demo=location.search.includes('demo');r.key='u21-'+r.demo;r.token=m==="join"?localStorage.getItem(r.key):null;r.gate=q.get('room');r.stage=q.get('stage');r.host=m==='host'?sessionStorage.getItem('mentor'):null;M(m);D(JSON.parse(localStorage.getItem(r.key+'notes')||'{}'));send()
 let a=setInterval(()=>{if(!r.busy)send()},2200),b=setInterval(()=>{C(Date.now());if(r.end&&r.end>=Date.now()&&r.end-Date.now()<3000)ping()},1000);return()=>{clearInterval(a);clearInterval(b)}},[])
 r.end=s.end
 const link=(stage=false)=>location.origin+(stage?'/stage':'/')+(demo?'?demo':'')+'#'+(stage?'stage='+s.stage:'room='+s.gate)
 const form=(fn,children)=><form onSubmit={e=>{e.preventDefault();fn(Object.fromEntries(new FormData(e.currentTarget)))}}>{children}</form>
 function change(key,v){let d={...draft,[key]:v};D(d);localStorage.setItem(r.key+'notes',JSON.stringify(d))}
 let fields=['reflect','future'].includes(k),labels=k==='plan'?[]:s.opts||[],val=i=>draft[n+'-'+i]??(k==='plan'&&i===0?draft['24-1']:'')??'',remain=Math.max(0,Math.ceil((s.end-clock)/1000))
 let csv=()=>save('U21.csv','Nama,Join UTC,Aktivitas,Voucher,Status\n'+s.stats.map(row=>{let prize=s.prizes.find(t=>names[t.i]===row[0]);return [...row,prize?.code,prize?prize.paid?'Dibayar':'Menunggu':''].join(',')}).join('\n'))
 return <div className={['bye','letter'].includes(k)?'night':''}><header><div className="brand">U21 | BSI Scholarship Unggulan</div><Music n={n}/><span>{demo?'LATIHAN • ':''}23 DES 2026</span><button aria-label="Suara" onClick={()=>{r.audio=sound?null:new AudioContext();A(!sound);ping()}}>{sound?<Volume2/>:<VolumeX/>}</button></header>
 {s.leaders&&<details className="ranking"><summary>Leaderboard • {s.leaders[0]?.points||0} poin tertinggi</summary>{s.leaders.map((l,i)=><div key={l.i}>{i+1}. {names[l.i]} • {l.points} poin {l.won?' • voucher':''}</div>)}</details>}
 {err&&<div className="error">{err}</div>}
 {n==null?<main className="landing" style={{display:"block",maxWidth:820}}><section><small>MENTORING  /  13</small><h1>One Last<br/><em>Session.</em></h1><p>Lead yourself before leading others.</p>
 {host?form(v=>{sessionStorage.setItem('mentor',v.key);r.host=v.key;send()},<><input type="password" name="key" required placeholder="Password mentor"/><button>Buka dashboard →</button></>):s.open?form(v=>send('join',v.name),<><select name="name" required defaultValue=""><option disabled value="">Pilih nama kamu</option>{s.open.map(a=><option key={a}>{a}</option>)}</select><button>Gabung sesi <ArrowRight/></button><p>{s.count} sudah bergabung</p></>):<p>{err?'Minta link sesi ke Kak Zaki.':'Menghubungkan…'}</p>}
 </section></main>:<main className={host?'host':''}>
 <section key={n} className={"scene hue"+n%5}>
 <small>{demo?'SIMULASI  /  ':''}{k==='vote'?'U21 WRAPPED  /  '+(n-2)+' OF 7':p?names[s.me]:'U21   /   '+ids.length+' HADIR'} {remain>0?' • '+Math.floor(remain/60)+':'+String(remain%60).padStart(2,'0'):''}</small>
 <progress max="34" value={n+1}/>{[13,22,24].includes(n)&&<Illustration n={n}/>}<h1>{s.title.replaceAll("-"," ")}</h1><p>{s.desc}</p>
 {lessons[n]?.map(([t,v])=><details key={t} className="lesson" open={k==='plan'}><summary>{t}</summary>{v}</details>)}
 {k==='plan'&&<a target="_blank" rel="noreferrer" href="https://docs.google.com/presentation/d/1tefl2I-nIEZESnSUEKXxF87kiG4bXRUdX_FA0pntji4/edit?usp=sharing">Worksheet resmi ↗</a>}
 {p&&['👏','❤️','🔥'].map(x=><button key={x} onClick={()=>send('react',x)}>{x}</button>)}
 <div className="float">{s.reactions.filter(r=>clock-r.time<4500).map(r=><span key={r.time}>{r.x}</span>)}</div>{k==="gift"&&s.winner&&<div aria-hidden="true" className="conf">{Array.from({length:28},(_,i)=><i key={i} style={{left:i*3.6+"%",animationDelay:i%6*.18+"s"}}>✦</i>)}</div>}
 {['lobby','bye'].includes(k)&&<div className="chips">{(k==='bye'?names:ids.map(i=>names[i])).map((t,i)=><span style={{animationDelay:i*.13+'s'}} key={t}>{t}</span>)}</div>}
 {k==='roles'&&['MC','Tilawah','Dokumentasi'].map((role,j)=><article key={role}><small>{role}</small><h2 key={s.roles[j]}>{names[s.roles[j]]||'—'}</h2>{host&&<><button onClick={()=>send('roles',{j})}>Acak</button><select value={s.roles[j]??''} onChange={e=>send('roles',{j,i:e.target.value})}><option disabled value="">Pilih</option>{ids.map(i=><option key={i} disabled={s.roles.includes(i)} value={i}>{names[i]}</option>)}</select></>}</article>)}
 {host&&k==='roles'&&<button onClick={()=>send('roles',{j:-1})}>Acak semua</button>}
 {(labels.length>0||k==='vote')&&!fields&&<><div className="choices">{(k==='vote'?ids:labels).map((v,j)=>{let id=k==='vote'?v:j;return <button className={s.correct===j?'green':s.choice===id?s.correct!=null?'red':'selected':''} key={id} disabled={!p||s.done||s.shown||id===s.me} onClick={()=>send('answer',id)}>{k==='vote'?names[v]:v} {s.result?' · '+(s.result[j]||0):''}{s.correct===j?' ✓':s.choice===id?s.correct!=null?' ✗':' • pilihanmu':''}</button>})}</div>
 {s.why&&<article>{s.why}</article>}{s.winners.map(i=><h2 key={i}> {names[i]} {s.me===i&&<button onClick={()=>poster(names[i],s.title,'U21 WRAPPED')}>Simpan award</button>}</h2>)}
 {host&&!s.shown&&<button onClick={()=>send('show')}>Tutup & tampilkan hasil</button>}</>}
 {fields&&labels.map((l,i)=><label key={l}>{l}{p&&<textarea value={val(i)} maxLength={400} onChange={e=>change(n+'-'+i,e.target.value)}/>}</label>)}
 {fields&&p&&<><button onClick={()=>poster(names[s.me],labels.map((l,i)=>l+'\n'+val(i)).join('\n\n'),s.title)}>Story PNG</button>{!s.done&&<button disabled={!labels.every((_,i)=>val(i).trim())} onClick={()=>send('answer',true)}>Selesai</button>}</>}
 {k==='wall'&&<>{p&&!s.done&&form(v=>send('answer',v),<><textarea name="msg" required maxLength={450}/><label><input type="checkbox" name="anon"/> Tampilkan anonim</label><button>Kirim</button></>)}<div className="board">{s.wall.map((w,i)=><Note key={i} i={i} w={w} approve={host?()=>send('approve',w.id):null}/>)}</div>{host&&<button onClick={()=>poster('U21',s.wall.filter(w=>w.ok),'ONE LAST MESSAGE • CUPLIKAN')}>Wall PNG</button>}</>}
 {k==='gift'&&<Race s={s} send={send} p={p} host={host} time={clock+(r.offset||0)}/>}
 {n===32&&(p||host)&&<Studio s={s} r={r} host={host} send={send}/>}
 {p&&!demo&&n===33&&s.letter&&<Memory r={r}/>}
 {p&&(n===30||n===33)&&(s.letter?<Letter text={s.letter} r={r}/>:<p>Menunggu verifikasi perangkat oleh Kak Zaki.</p>)}
 {p&&(n===31||n===33)&&<><textarea maxLength={150} placeholder="Komitmenku" value={draft.promise??(draft['26-6']||draft['24-2']||'').slice(0,150)} onChange={e=>change('promise',e.target.value)}/><button onClick={()=>poster(names[s.me],draft.promise??(draft['26-6']||draft['24-2']||'').slice(0,150))}>Unduh kartu PNG</button></>}
 {(labels.length||['vote','wall'].includes(k))?<p>{s.done?'✓ Tercatat · ':''}{s.total}/{ids.length} respons</p>:null}
 {p&&s.prizes.map(v=><details key={v.code} className="reward"><summary>{+v.k===n?"🎁 Ketuk untuk buka hadiahmu":"Hadiah saya"}</summary><article className="prize" key={v.code}>{demo?'SIMULASI • ':''}{names[v.i]} · 23 Des 2026<h2>GoPay Rp20.000</h2>{v.code}<p>{v.paid?'Sudah dibayar':'Screenshot dan kirim ke Kak Zaki via WhatsApp.'}</p></article></details>)}
 </section>
 {host&&<aside><small>KONTROL MENTOR • {n+1}/{s.list.length}</small><select value={n} onChange={e=>send('go',+e.target.value)}>{s.list.map((t,i)=><option key={i} value={i}>{i+1}. {t}</option>)}</select>
 <div className="nav"><button disabled={!n} onClick={()=>send('go',n-1)}><ArrowLeft/></button><button disabled={n===33} onClick={()=>{if(k!=="gift"||s.winner||confirm("Lewati tantangan tanpa mengumumkan hadiah?"))send("go",n+1)}}>Lanjut <ArrowRight/></button></div>
 <p>{s.note}</p>{[1,3,5,0].map(i=><button key={i} onClick={()=>send('timer',i)}>{i?i+'m':'Stop'}</button>)}
 <hr/><button onClick={()=>navigator.clipboard.writeText(link()).then(()=>alert('Link peserta disalin'),()=>prompt('Salin link',link()))}>Salin link peserta</button><a target="_blank" href={link(true)}>Buka Stage ↗</a>
 <details><summary>Peserta & laporan ({ids.length})</summary>{ids.map(i=><p key={i}>{names[i]} · {s.stats[ids.indexOf(i)][2]} respons <button onClick={()=>send("verify",i)}>{s.verified.includes(i)?"✓ Batalkan verifikasi":"Verifikasi surat"}</button><button onClick={()=>confirm('Lepaskan perangkat? Respons tetap disimpan.')&&send('reset',i)}>Lepas</button></p>)}{names.length<20&&form(v=>send('add',v.name),<><input name="name" required pattern="[a-zA-Z][a-zA-Z .’\x27]{1,50}" placeholder="Nama tambahan"/><button>Tambah peserta</button></>)}<button onClick={csv}><Download/> CSV</button></details>
 <details><summary>Surat personal</summary><select value={idx} onChange={e=>I(+e.target.value)}>{names.map((t,i)=><option value={i} key={i}>{t}</option>)}</select><div key={idx}>{form(v=>send('letter',{i:idx,msg:v.msg}),<><textarea maxLength={1500} rows={6} name="msg" defaultValue={s.letters[idx]} required/><button>Simpan</button> {s.letters[idx]?'✓ Tersimpan':''}</>)}</div></details>
 <details><summary>Voucher ({s.prizes.length}/5)</summary>{s.prizes.map(v=><p key={v.k}>{names[v.i]} · {v.code} <button disabled={v.paid} onClick={()=>confirm('Transfer sudah berhasil?')&&send('paid',v.k)}>{v.paid?'Lunas':'Tandai lunas'}</button></p>)}</details>
 <a href={demo?'/host':'/host?demo'}>{demo?'Kembali ke live':'Mode latihan →'}</a>{demo&&<><button onClick={()=>send('bots')}>+8 peserta demo</button><button onClick={()=>send('simulate')}>Isi respons demo</button></>}
 </aside>}</main>}
 <footer>BSI SCHOLARSHIP UNGGULAN　 /　 AHMAD ZAKI</footer></div>
}

createRoot(document.getElementById('root')).render(<Page/>)

