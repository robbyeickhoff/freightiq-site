const copy = [
  "Want to save a gate code for your next delivery? With App Lock on, open the stop on the map and tap View/Edit Intel.",
  "Scroll down past Core Intel and Contact / Check-In to find Locked Personal Intel.",
  "Tap Create Locked Note. On your phone, use Face ID, Touch ID or a supported fingerprint reader when prompted.",
  "Tap the Personal note field. For this example, we’ll use a fictional receiving gate code.",
  "Your personal notes are protected by your FreightIQ account and device lock. They are never shared with other drivers. Tap Save Locked Note.",
  "Your note is saved. Tap OK.",
  "The note’s contents are hidden. Tap Unlock Personal Intel and verify your identity on your phone to read it again.",
  "Here’s the gate code you saved. You can update or delete it here. Tap the X to hide it again.",
  "✓ Tutorial Complete!",
  "You can save a gate code, unlock the note on your next visit and hide it again.",
  "Replay lesson"
];
const images = ["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png"];
const steps=[
 ['View/Edit Intel',123,368,46,49,'above'],
 ['Continue to Locked Personal Intel',120,66],
 ['Create Locked Note',68.3,304.7,103.4,25.5,'note',false,176],
 ['Personal note',19,125,202,100,'note',false,378],
 ['Save Locked Note',67.5,275.2,105.2,26.7,'below',true],
 ['OK',40,279,160,29,'below',true],
 ['Unlock Personal Intel',65.4,304.7,109.4,25.5,'note',false,176],
 ['Close locked note',201,45,28,28,'note',true,398]
];
const $=q=>document.querySelector(q),phone=$('section'),box=$('article'),hit=$('#hit'),back=$('#back'),next=$('#next');
const y=v=>v/240*1320/2868*100+'%',x=v=>v/240*100+'%';
let current=0,serial=0,preload;
function sizeTarget(){
 const r=hit.getBoundingClientRect();
 hit.style.setProperty('--dx',Math.min(0,(r.width-48)/2)+'px');
 hit.style.setProperty('--dy',Math.min(0,(r.height-44)/2)+'px');
}
async function show(n){
 if(n<1||n>9)return;
 const ticket=++serial,img=new Image();
 img.src=images[n===9?6:n-1];await img.decode();
 if(ticket!==serial)return;
 current=n;
 const end=n===9,info=n===2;
 img.alt='FreightIQ · '+(end?'Tutorial complete':n+' of 8');$('img').replaceWith(img);
 box.removeAttribute('style');box.className='';
 hit.hidden=hit.disabled=end||info;hit.removeAttribute('aria-label');
 back.hidden=end;back.disabled=n===1||end;next.hidden=end;
 $('#progress').textContent=Math.min(n,8)+' of 8';
 box.textContent=copy[n-1];
 if(end){
   const title=document.createElement('strong'),replay=document.createElement('button');
   title.textContent=copy[8];replay.id='replay';replay.textContent=copy[10];replay.onclick=()=>show(1);
   box.replaceChildren(title,copy[9],replay);box.className='bookend';
   box.style.top=y(232);box.style.setProperty('--shift','-100%');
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
 if(n<8){preload=new Image();preload.src=images[n]}
}
back.onclick=()=>show(current-1);next.onclick=hit.onclick=()=>show(current+1);
new ResizeObserver(sizeTarget).observe(phone);
show(/^#([1-9])$/.test(location.hash)?Number(location.hash.slice(1)):1);
