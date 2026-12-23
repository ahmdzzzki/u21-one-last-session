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
const faces='Billy|Fathia|Aul|Lukman|Yusuf|Marissa|Faris|Wahyu|Olivia|Amal|Shelfea|Syakira|Zaki'.split('|')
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
 if(a)g.drawImage(a,-w/2+9,-119,w-18,208)
 else{box(-w/2+9,-119,w-18,208,2,['#fbd399','#bdded6','#dfcff6'][i%3]);type((demo&&i!==12?'D'+(i+1):faces[i][0]),0,13,'italic 83px Georgia')}
 type(i===12?'Zaki':demo?'Demo '+(i+1):faces[i],0,124,'italic 30px Georgia,serif',ink,w-12)
 g.restore()
 }))
 type(count===13?'13 people. 13 stories. One U21.':'One U21.',540,1560,'italic 56px Georgia,serif',red)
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
 type('23 DESEMBER 2026',540,msg?1772:1680,'bold 30px monospace')
 return c
}
function Studio({s,r,host}){
 const [board,B]=useState(null),[caption,C]=useState(''),[busy,W]=useState(false),[error,E]=useState(''),[draft,D]=useState(''),[card,P]=useState(null)
 const rev=useRef(null),alive=useRef(true),mine=host?12:Number(s.me),stage=r.mode==='stage'
 async function call(act,x){
 const res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({n:32,act,x,token:r.token,host:r.host,stage:r.stage,demo:r.demo})})
 const v=await res.json();if(!res.ok||v.error)throw Error(v.error||'Gagal memuat foto.');return v
 }
 async function refresh(){
 const v=await call('booth',rev.current)
 if(alive.current&&!v.same&&(rev.current===null||v.v>rev.current)){rev.current=v.v;B(v);E('')}
 }
 useEffect(()=>{alive.current=true;let timer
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
 throw Error()}catch{throw Error('Pilih foto JPG atau PNG lain.')}finally{URL.revokeObjectURL(url)}})
 }
 const total=Object.keys(board?.slots||{}).length
 function save(x){run(async()=>{await call('selfie',x);D('');await refresh()})}
 function seal(){if(confirm('Kunci '+total+' dari 13 foto? Slot kosong akan pakai inisial. Setelah dikunci, foto tidak bisa diubah.'))run(async()=>{
 const c=await printBooth(board,'',r.demo);let pic=c.toDataURL('image/jpeg',.87)
 if(pic.length>850000)pic=c.toDataURL('image/jpeg',.61)
 await call('seal',{v:board.v,pic});await refresh()
 })}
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
 {!board?!error&&'Membuka photobooth…':<>
 <strong aria-live="polite">{total}/13 foto {board.locked?'· Terkunci':total===13?'· Lengkap!':'· Menunggu selfie'}</strong>
 {total===13&&<><p>13 people. 13 stories. One U21.</p><div aria-hidden="true" className="rain13">{Array.from({length:35},(_,i)=><i key={i} style={{left:(i*37%100)+'%',animationDelay:(i%8)*.11+'s',background:['#fb8953','#5d49ea','#f7cc49','#2bb7a3'][i%4]}}/>)}</div></>}
 {!board.locked?<>
 {seats.map((row,j)=><div key={j} className="row13">{row.map(i=>{
 let name=i===12?'Zaki':r.demo?'Demo '+(i+1):faces[i]
 return <div className="tile13" key={i} style={{outline:i===mine?'2px solid #fb8953':''}}>{board.slots[i]?<img key={board.slots[i].slice(-48)} src={board.slots[i]} alt={name}/>:<span>{name[0]}</span>}{name}</div>
 })}</div>)}
 {!stage&&<>
 <p>Foto kamu akan terlihat di sesi dan bisa dibagikan peserta ke Story. Kalau nggak mau ikut, boleh kosongkan slotmu.</p>
 {draft&&<div><img alt="Pratinjau selfie" style={{width:144,borderRadius:10}} src={draft}/><br/><button disabled={busy} onClick={()=>save(draft)}>Kirim selfie</button><button disabled={busy} onClick={()=>D('')}>Batal</button></div>}
 <label className="pick13">Ambil selfie<input type="file" accept="image/*" disabled={busy} capture="user" onChange={choose}/></label>
 <label className="pick13">Pilih dari galeri<input disabled={busy} type="file" accept="image/*" onChange={choose}/></label>
 {board.slots[mine]&&<button disabled={busy} onClick={()=>save(null)}>Tarik fotoku</button>}
 <p>{busy?'Memproses…':draft?'Cek foto lalu tekan Kirim selfie.':board.slots[mine]?'Foto terkirim. Bisa diganti sebelum dikunci.':'Posisikan wajah di tengah foto.'}</p>
 {host&&<button disabled={busy||!total||!!draft} onClick={seal}>Lock the Memories · {total}/13</button>}
 </>}
 </>:<>
 {card&&<img src={card.url} style={{display:'block',width:'100%',maxWidth:360,margin:'18px auto',borderRadius:12}} alt="One Last Session"/>}
 {!stage&&<><input style={{display:'block',width:'100%',maxWidth:380,margin:'12px auto',fontSize:16,padding:10,boxSizing:'border-box'}} aria-label="Caption pribadi opsional" maxLength={80} placeholder="Caption pribadi (opsional)" value={caption} onChange={e=>C(e.target.value)}/>
 <button disabled={!card} onClick={()=>preview(card.canvas,'U21 Photobooth')}>Simpan Story PNG</button></>}
 {host&&r.demo&&<button disabled={busy} onClick={()=>confirm('Kosongkan hanya foto latihan?')&&run(async()=>{await call('clearPractice');C('');D('');await refresh()})}>Ulangi photobooth latihan</button>}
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

function VoteResults({s}){
 const ordered=[...new Set([...s.ids,...Object.keys(s.voteCounts)])].sort((a,b)=>(s.voteCounts[b]||0)-(s.voteCounts[a]||0))
 if(!s.total)return <p>Belum ada suara masuk.</p>
 return <div style={{background:'#fffaf2',borderRadius:20,padding:'18px',color:'#221b44',marginTop:16,textAlign:'left'}}>
 <strong>{s.winners.length>1?'Hasil seri':'Hasil voting'} · {s.total} suara</strong>
 {ordered.map(id=>{
 const count=s.voteCounts[id]||0,pct=100*count/s.total,won=s.winners.includes(id)
 return <div key={id} style={{marginTop:14}}>
 <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',gap:8,flexWrap:'wrap',fontSize:16}}>
 <span style={{fontWeight:won?850:550}}>{won?'🏆 ':''}{s.roster[id]}{s.choice===id?' · pilihanmu':''}</span>
 <b style={{whiteSpace:'nowrap'}}>{count} suara · {pct.toLocaleString('id-ID',{maximumFractionDigits:1})}%</b></div>
 <div style={{marginTop:5,borderRadius:6,height:8,background:'#e8e3f4'}}><div style={{height:'100%',width:pct+'%',borderRadius:6,background:won?'#5735d9':'#a797e6'}}/></div>
 {won&&s.me===id&&<button onClick={()=>poster(s.roster[id],s.title,'U21 WRAPPED')}>Simpan award</button>}
 </div>})}</div>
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
 return <div className={['bye','letter'].includes(k)?'night':''}><header><div className="brand">U21 | BSI Scholarship Unggulan</div><span>{demo?'LATIHAN • ':''}23 DES 2026</span><button aria-label="Efek suara" aria-pressed={sound} onClick={()=>{r.audio=sound?null:new AudioContext();A(!sound);ping()}}>{sound?<Volume2/>:<VolumeX/>}</button></header>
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
 {s.voteCounts?<VoteResults s={s}/>:(labels.length>0||k==='vote')&&!fields&&<><div className="choices">{(k==='vote'?ids:labels).map((v,j)=>{let id=k==='vote'?v:j;return <button className={s.correct===j?'green':s.choice===id?s.correct!=null?'red':'selected':''} key={id} disabled={!p||s.done||s.shown||id===s.me} onClick={()=>send('answer',id)}>{k==='vote'?names[v]:v} {s.result?' · '+(s.result[j]||0):''}{s.correct===j?' ✓':s.choice===id?s.correct!=null?' ✗':' • pilihanmu':''}</button>})}</div>
 {s.why&&<article>{s.why}</article>}{s.winners.map(i=><h2 key={i}> {names[i]} {s.me===i&&<button onClick={()=>poster(names[i],s.title,'U21 WRAPPED')}>Simpan award</button>}</h2>)}
 {host&&!s.shown&&<button onClick={()=>send('show')}>Tutup & tampilkan hasil</button>}</>}
 {fields&&labels.map((l,i)=><label key={l}>{l}{p&&<textarea value={val(i)} maxLength={400} onChange={e=>change(n+'-'+i,e.target.value)}/>}</label>)}
 {fields&&p&&<><button onClick={()=>poster(names[s.me],labels.map((l,i)=>l+'\n'+val(i)).join('\n\n'),s.title)}>Story PNG</button>{!s.done&&<button disabled={!labels.every((_,i)=>val(i).trim())} onClick={()=>send('answer',true)}>Selesai</button>}</>}
 {k==='wall'&&<>{p&&!s.done&&form(v=>send('answer',v),<><textarea name="msg" required maxLength={450}/><label><input type="checkbox" name="anon"/> Tampilkan anonim</label><button>Kirim</button></>)}<div className="board">{s.wall.map((w,i)=><Note key={i} i={i} w={w} approve={host?()=>send('approve',w.id):null}/>)}</div>{host&&<button onClick={()=>poster('U21',s.wall.filter(w=>w.ok),'ONE LAST MESSAGE • CUPLIKAN')}>Wall PNG</button>}</>}
 {k==='gift'&&<Race s={s} send={send} p={p} host={host} time={clock+(r.offset||0)}/>}
 {n===32&&(p||host||mode==="stage")&&<Studio s={s} r={r} host={host} send={send}/>}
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
 <details><summary>Peserta & laporan ({ids.length})</summary>{ids.map(i=><p key={i}>{names[i]} · {s.stats[ids.indexOf(i)][2]} respons <button onClick={()=>send("verify",i)}>{s.verified.includes(i)?"✓ Batalkan verifikasi":"Verifikasi surat & foto"}</button><button onClick={()=>confirm('Lepaskan perangkat? Respons tetap disimpan.')&&send('reset',i)}>Lepas</button></p>)}{names.length<20&&form(v=>send('add',v.name),<><input name="name" required pattern="[a-zA-Z][a-zA-Z .’\x27]{1,50}" placeholder="Nama tambahan"/><button>Tambah peserta</button></>)}<button onClick={csv}><Download/> CSV</button></details>
 <details><summary>Surat personal</summary><select value={idx} onChange={e=>I(+e.target.value)}>{names.map((t,i)=><option value={i} key={i}>{t}</option>)}</select><div key={idx}>{form(v=>send('letter',{i:idx,msg:v.msg}),<><textarea maxLength={1500} rows={6} name="msg" defaultValue={s.letters[idx]} required/><button>Simpan</button> {s.letters[idx]?'✓ Tersimpan':''}</>)}</div></details>
 <details><summary>Voucher ({s.prizes.length}/5)</summary>{s.prizes.map(v=><p key={v.k}>{names[v.i]} · {v.code} <button disabled={v.paid} onClick={()=>confirm('Transfer sudah berhasil?')&&send('paid',v.k)}>{v.paid?'Lunas':'Tandai lunas'}</button></p>)}</details>
 <a href={demo?'/host':'/host?demo'}>{demo?'Kembali ke live':'Mode latihan →'}</a>{demo&&<><button onClick={()=>send('bots')}>+8 peserta demo</button><button onClick={()=>send('simulate')}>Isi respons demo</button></>}
 </aside>}</main>}
 <footer>BSI SCHOLARSHIP UNGGULAN　 /　 AHMAD ZAKI</footer></div>
}

createRoot(document.getElementById('root')).render(<Page/>)

