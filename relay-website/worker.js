const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname==='/api/leads'){
  if(request.method!=='POST')return json({error:'Method not allowed'},405);
  if(request.headers.get('Origin')!==url.origin)return json({error:'Request not allowed'},403);
  if(!request.headers.get('Content-Type')?.includes('application/json'))return json({error:'JSON required'},415);
  try{
   const raw=await request.text();if(raw.length>12000)return json({error:'Please shorten your message.'},413);
   const data=JSON.parse(raw);
   if(data.website)return json({ok:true});
   const clean=(key,max)=>typeof data[key]==='string'?data[key].trim().slice(0,max):'';
   const lead={id:crypto.randomUUID(),createdAt:new Date().toISOString(),name:clean('name',120),email:clean('email',254),phone:clean('phone',40),company:clean('company',160),message:clean('message',3000),priorities:Array.isArray(data.priorities)?data.priorities.filter(x=>['voice','growth','crm','insights'].includes(x)):[]};
   if(!lead.name||!/^\S+@\S+\.\S+$/.test(lead.email)||data.consent!==true)return json({error:'Please enter your name, a valid email, and permission to contact you.'},400);
   if(!env.BUCKET)return json({error:'Enquiry storage is unavailable. Please contact us by email or phone.'},503);
   await env.BUCKET.put('leads/'+lead.createdAt.slice(0,10)+'/'+lead.id+'.json',JSON.stringify(lead),{httpMetadata:{contentType:'application/json'}});
   return json({ok:true,reference:lead.id});
  }catch{return json({error:'We could not save your enquiry. Please try again or contact us directly.'},500)}
 }
 const pathname=url.pathname==='/'?'/index.html':url.pathname;
 if(!Object.hasOwn(assets,pathname))return new Response('Not found',{status:404});
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405});
 return new Response(request.method==='HEAD'?null:assets[pathname],{headers:{'Content-Type':pathname.endsWith('.css')?'text/css; charset=utf-8':pathname.endsWith('.js')?'text/javascript; charset=utf-8':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff'}});
}};
