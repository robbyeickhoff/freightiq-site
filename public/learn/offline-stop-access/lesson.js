const copy = [
  "Heading into an area with poor service? While you’re connected, open Today’s Route and tap Download Offline.",
  "Keep your connection while FreightIQ downloads the route. Wait for the green Offline Ready checkmark.",
  "Tap Offline Ready to check what’s saved for each stop.",
  "All three stops show “Intel and reports saved.” Tap Done to return to your route.",
  "Now imagine you’ve lost service. Tap Summit Supply to open the first delivery.",
  "Tap View Stop to see the saved details on the map.",
  "Check the truck size, delivery type and backing requirements. Tap View/Edit Intel to see when this copy was saved.",
  "The timestamp shows how current your offline copy is. You can read it without service. Tap Back to Map.",
  "Where should you unload? Tap Saved · View under Delivery Zone.",
  "The green pin marks the stop. The blue truck marks the unloading spot. Tap Back to Stop.",
  "Tap Driver Reports to see what other drivers shared before you downloaded the route.",
  "The driver’s note points you to the receiving dock by Door 2. Tap Back to Map.",
  "Once you’re connected again, tap Refresh Offline to save the latest Intel for this stop.",
  "Summit Supply’s updated information is now saved on your phone. Tap OK.",
  "✓ Tutorial Complete!",
  "You can download your route, check saved stop Intel without service, and refresh it when you reconnect.",
  "Replay lesson"
];
const images = ["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png", "09.png", "10.png", "11.png", "12.png", "13.png", "14.png"];
const steps=[
 ['Download Offline',133,413,88,27,'above',true],
 ['Continue to Offline Ready',120,339],
 ['Offline Ready',140,413,75,27,'above',true],
 ['Done',189,41,44,27,'below',true],
 ['Summit Supply',8,154,224,40,'below'],
 ['View Stop',20,206,57,25,'below'],
 ['View/Edit Intel',124,367,44,49,'note',false,119],
 ['Back to Map',15,32,77,26,'note',false,397],
 ['Saved · View',139,284,65,15,'below'],
 ['Back to Stop',74,430,92,32,'note',false,159],
 ['Driver Reports',13,325,214,36,'note',false,116],
 ['Back to Map',15,32,77,26,'below'],
 ['Refresh Offline',175,367,45,49,'note',false,116],
 ['OK',40,279,160,29,'below',true]
];
const $=q=>document.querySelector(q),phone=$('section'),box=$('article'),hit=$('#hit'),back=$('#back'),next=$('#next');
const y=v=>v/240*1320/2868*100+'%',x=v=>v/240*100+'%';
let current=0,serial=0,preload;
function sizeTarget(){
 const r=hit.getBoundingClientRect();
 hit.style.setProperty('--dx',Math.min(0,(r.width-48)/2)+'px');
 hit.style.setProperty('--dy',Math.min(0,(r.height-(current===9?36:44))/2)+'px');
}
async function show(n){
 if(n<1||n>15)return;
 const ticket=++serial,img=new Image();
 img.src=images[n===15?12:n-1];await img.decode();
 if(ticket!==serial)return;
 current=n;
 const end=n===15,info=n===2;
 img.alt='FreightIQ · '+(end?'Tutorial complete':n+' of 14');$('img').replaceWith(img);
 box.removeAttribute('style');box.className='';
 hit.hidden=hit.disabled=end||info;hit.removeAttribute('aria-label');
 back.disabled=n===1;next.hidden=end;
 $('#progress').textContent=Math.min(n,14)+' of 14';
 box.textContent=copy[n-1];
 if(end){
   const title=document.createElement('strong'),replay=document.createElement('button');
   title.textContent=copy[14];replay.id='replay';replay.textContent=copy[16];replay.onclick=()=>show(1);
   box.replaceChildren(title,copy[15],replay);box.className='bookend';
   box.style.top=y(174);box.style.setProperty('--shift','-100%');
 }else if(info){
   box.style.top=y(steps[n-1][2]);box.style.setProperty('--shift','-50%');
   const action=document.createElement('button');action.className='card-action';
   action.setAttribute('aria-label',steps[n-1][0]);action.onclick=()=>show(n+1);box.append(action);
 }else{
   const [label,l,t,w,h,side,pill]=steps[n-1];
   hit.setAttribute('aria-label',label);
   Object.assign(hit.style,{left:x(l),width:x(w),top:y(t),height:y(h),borderRadius:pill?'999px':'3cqw'});
   sizeTarget();
   const below=side==='below';
   box.className=side;
   box.style.top=side==='note'?y(steps[n-1][7]):'calc('+y(below?t+h:t)+(below?' + 9px)':' - 9px)');
   box.style.setProperty('--shift',side==='note'?'-50%':below?'0%':'-100%');
   box.style.setProperty('--arrow',Math.max(8,Math.min(92,50+(l+w/2-120)/2.256))+'%');
 }
 if(n<14){preload=new Image();preload.src=images[n]}
}
back.onclick=()=>show(current-1);next.onclick=hit.onclick=()=>show(current+1);
new ResizeObserver(sizeTarget).observe(phone);
show(/^#([1-9]|1[0-5])$/.test(location.hash)?Number(location.hash.slice(1)):1);
