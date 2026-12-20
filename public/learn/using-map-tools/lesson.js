const copy = [
  "Move or zoom the map to the area you want to explore. Tap the folded map icon above the gear to see satellite imagery.",
  "Satellite view can help you spot driveways and loading areas. Tap the satellite icon to return to the street map.",
  "Tap Show Stops to see FreightIQ stops in this area.",
  "Tap Key beside Hide Stops to see what each pin color means.",
  "Red means no Intel yet. Green means Intel is available. Yellow means drivers recommend the Intel. Tap Key again to close it.",
  "Heading into an area with poor service? While you’re connected, tap the gear to open Map Tools.",
  "Tap Save Stops for Offline to save the stops in the area shown on your map.",
  "Check the count. This view has three stops. Tap Save Offline to keep their locations and Intel on this phone.",
  "All three stops are saved. Tap OK.",
  "Tap the gear again to check what’s saved.",
  "Tap Manage Offline Stops.",
  "Search for a saved stop or use Refresh All while connected to get the latest Intel. The trash icon removes a copy from this phone.",
  "✓ Tutorial Complete!",
  "You can read stop pins, switch map views and save an area’s stops for offline use.",
  "Replay lesson"
];
const images = ["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png", "09.png", "10.png", "11.png", "12.png"];
const steps = [
 ['Folded map',203,396,30,30,'above'],
 ['Satellite',203,396,30,30,'above'],
 ['Show Stops',130,431,71,26,'above'],
 ['Key',73,431,59,26,'above'],
 ['Close Key',73,431,59,26,'note',false,289],
 ['Map Tools',203,426,30,30,'above'],
 ['Save Stops for Offline',9,418,222,42,'above'],
 ['Save Offline',121,290,79,28,'below',true],
 ['OK',40,274,160,28,'below',true],
 ['Map Tools',203,426,30,30,'above'],
 ['Manage Offline Stops',9,460,222,43,'note',false,300],
 ['Continue to completion',120,123]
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
 if(n<1||n>13)return;
 const ticket=++serial,img=new Image();
 img.src=images[n===13?11:n-1];await img.decode();
 if(ticket!==serial)return;
 current=n;
 const end=n===13,info=n===12;
 img.alt='FreightIQ · '+(end?'Tutorial complete':n+' of 12');$('img').replaceWith(img);
 box.removeAttribute('style');box.className='';
 hit.hidden=hit.disabled=end||info;hit.removeAttribute('aria-label');
 back.hidden=end;back.disabled=n===1||end;next.hidden=end;
 $('#progress').textContent=Math.min(n,12)+' of 12';
 box.textContent=copy[n-1];
 if(end){
   const title=document.createElement('strong'),replay=document.createElement('button');
   title.textContent=copy[12];replay.id='replay';replay.textContent=copy[14];replay.onclick=()=>show(1);
   box.replaceChildren(title,copy[13],replay);box.className='bookend';
   box.style.top=y(205);box.style.setProperty('--shift','-100%');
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
 if(n<12){preload=new Image();preload.src=images[n]}
}
back.onclick=()=>show(current-1);next.onclick=hit.onclick=()=>show(current+1);
new ResizeObserver(sizeTarget).observe(phone);
show(/^#([1-9]|1[0-3])$/.test(location.hash)?Number(location.hash.slice(1)):1);
