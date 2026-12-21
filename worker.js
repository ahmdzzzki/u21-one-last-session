export default {async fetch(req){
 if(req.method!=='POST'||new URL(req.url).pathname!='/api')return new Response(null,{status:405})
 const res=await fetch('https://emjsghwffzelpupolvbt.supabase.co/functions/v1/session',{method:'POST',headers:{'Content-Type':'application/json'},body:req.body})
 return new Response(res.body,{status:res.status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}})
}}
