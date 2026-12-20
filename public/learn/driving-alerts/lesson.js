const copy = [
  "Driving Alerts can notify you when you approach a reported condition, even while you’re using another app. On the Operations Board, tap Turn On.",
  "Tap Turn On for 12 Hours. If your phone asks, allow notifications and location access.",
  "Alerts are on until 9:41 PM. You can turn them off here or from the trip card during navigation.",
  "You can also manage Driving Alerts while navigating. Tap the trip card at the bottom of the screen.",
  "To end alerts early and keep navigation running, tap Turn Off next to Driving Alerts.",
  "The button now says Turn On. Driving Alerts are off, and you’re still getting directions.",
  "Want a different session length or fewer alerts? Go to Profile → Settings → Driving Alerts to choose the duration and the conditions you care about.",
  "✓ Tutorial Complete!",
  "You can start alerts from Operations, check when they end, and turn them off from the trip card.",
  "Replay lesson"
];
const images = ["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png"];
const steps=[
 ['Turn On',168,297,55,27,'above',true],
 ['Turn On for 12 Hours',40,269,160,29,'below',true],
 ['Continue to navigation',120,220],
 ['Trip card',6,447,228,56,'above'],
 ['Turn Off Driving Alerts',182,325,44,24,'above',true],
 ['Continue to settings',120,148],
 ['Finish lesson',120,96]
];
const $=q=>document.querySelector(q),phone=$('section'),box=$('article'),hit=$('#hit'),back=$('#back'),next=$('#next');
const y=v=>v/240*1320/2868*100+'%',x=v=>v/240*100+'%';
let current=0,serial=0,preload;
function sizeTarget(){
 const r=hit.getBoundingClientRect();
 hit.style.setProperty('--dx',Math.min(0,(r.width-48)/2)+'px');
 hit.style.setProperty('--dy',Math.min(0,(r.height-(current===2?34:48))/2)+'px');
}
async function show(n){
 if(n<1||n>8)return;
 const ticket=++serial,img=new Image();
 img.src=images[Math.min(n,7)-1];await img.decode();
 if(ticket!==serial)return;
 current=n;
 const end=n===8,info=[3,6,7].includes(n);
 img.alt='FreightIQ · '+(end?'Tutorial complete':n+' of 7');$('img').replaceWith(img);
 box.removeAttribute('style');box.className='';
 hit.hidden=hit.disabled=end||info;hit.removeAttribute('aria-label');
 back.disabled=n===1;next.hidden=end;
 $('#progress').textContent=Math.min(n,7)+' of 7';
 box.textContent=copy[n-1];
 if(end){
   const title=document.createElement('strong'),replay=document.createElement('button');
   title.textContent=copy[7];replay.id='replay';replay.textContent=copy[9];replay.onclick=()=>show(1);
   box.replaceChildren(title,copy[8],replay);box.className='bookend';
   box.style.top=y(187);box.style.setProperty('--shift','-100%');
 }else if(info){
   box.style.top=y(n===7?145:steps[n-1][2]);box.style.setProperty('--shift',n===7?'-100%':'-50%');
   const action=document.createElement('button');action.className='card-action';
   action.setAttribute('aria-label',steps[n-1][0]);action.onclick=()=>show(n+1);box.append(action);
 }else{
   const [label,l,t,w,h,side,pill]=steps[n-1];
   hit.setAttribute('aria-label',label);
   Object.assign(hit.style,{left:x(l),width:x(w),top:y(t),height:y(h),borderRadius:pill?'999px':'3cqw'});
   sizeTarget();
   const below=side==='below';
   box.className=n===2?'':side;
   box.style.top='calc('+y(n===2?337:below?t+h:t)+(below?' + 9px)':' - 9px)');
   box.style.setProperty('--shift',below?'0%':'-100%');
   box.style.setProperty('--arrow',Math.max(8,Math.min(92,50+(l+w/2-120)/2.256))+'%');
 }
 if(n<7){preload=new Image();preload.src=images[n]}
}
back.onclick=()=>show(current-1);next.onclick=hit.onclick=()=>show(current+1);
new ResizeObserver(sizeTarget).observe(phone);
show(/^#([1-8])$/.test(location.hash)?Number(location.hash.slice(1)):1);
