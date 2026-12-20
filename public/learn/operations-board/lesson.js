const copy = [
  "Open Operations to check what’s happening along your route. Tap Choose an area.",
  "Tap Grand Junction under Recent Areas. For a new area, use Browse by State.",
  "Driver Updates shows reports from other drivers. COtrip shows updates from CDOT. Tap All to see both.",
  "The source label tells you where each update came from. Tap Driver Updates to focus on local reports.",
  "There’s lane work on Main Street. Tap View Map to see where it is.",
  "Tap the orange pin to read the driver’s report.",
  "The report puts the work near 5th Street. Tap Back to Operations.",
  "You’ve spotted a different hazard. Check for an existing report first, then tap Report a Condition.",
  "Make sure you’re reporting in the correct area. For debris in a traffic lane, tap Temporary Hazard.",
  "Tap the message box. Tell drivers what’s in the way, which lane, and the nearest cross street.",
  "Temporary hazards need a pin. Tap Set Location on Map.",
  "Move the map under the orange target. Zoom in until you can pinpoint the hazard’s exact location.",
  "Check that the target is over the hazard. Tap Confirm Location.",
  "Choose how long the update should stay active. For this example, tap 2 hours.",
  "Check the expiration time, then tap Review Update.",
  "Review your update for accuracy. Tap Edit to make changes or Post Update to share it with other drivers.",
  "✓ Tutorial Complete!",
  "You’ve learned how to find local conditions, pin a hazard on the map, and set when your report expires.",
  "Replay lesson"
];
const images = ["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png", "09.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.png", "16.png"];
// Rectangles use the full 240-unit wide simulator frame.
const steps=[
 ['Choose an area',10,101,220,27,'below'],
 ['CO · Grand Junction',10,431,220,27,'above'],
 ['All',159,190,60,33,'above'],
 ['Driver Updates',21,190,85,33,'above'],
 ['View Map',180,79,55,22,'below'],
 ['Orange condition pin',109,266,22,23,'above',true],
 ['Back to Operations',13,34,104,23,'below'],
 ['Report a Condition',70,228,100,27,'above',true],
 ['Temporary Hazard',11,262,218,24,'above'],
 ['Message',10,337,220,74,'below'],
 ['Set Location on Map',66,374,108,27,'above',true],
 ['Zoom in',120,151],
 ['Confirm Location',104,423,94,27,'above',true],
 ['2 hours',10,367,44,27,'above',true],
 ['Review Update',78,424,84,27,'note',true],
 ['Finish lesson',120,317]
];
const $=q=>document.querySelector(q),phone=$('section'),box=$('article'),hit=$('#hit'),back=$('#back'),next=$('#next');
const y=v=>v/240*1320/2868*100+'%',x=v=>v/240*100+'%';
let current=0,serial=0,preload;
function sizeTarget(){
 const r=hit.getBoundingClientRect();
 hit.style.setProperty('--dx',Math.min(0,(r.width-48)/2)+'px');
 hit.style.setProperty('--dy',Math.min(0,(r.height-48)/2)+'px');
}
async function show(n){
 if(n<1||n>17)return;
 const ticket=++serial,img=new Image();
 img.src=images[Math.min(n,16)-1];await img.decode();
 if(ticket!==serial)return;
 current=n;
 const end=n===17,info=n===12||n===16;
 img.alt='FreightIQ · '+(end?'Tutorial complete':n+' of 16');$('img').replaceWith(img);
 box.removeAttribute('style');box.className='';
 hit.hidden=hit.disabled=end||info;hit.removeAttribute('aria-label');
 back.disabled=n===1;next.hidden=end;
 $('#progress').textContent=Math.min(n,16)+' of 16';
 box.textContent=copy[n-1];
 if(end){
   const title=document.createElement('strong'),replay=document.createElement('button');
   title.textContent=copy[16];replay.id='replay';replay.textContent=copy[18];replay.onclick=()=>show(1);
   box.replaceChildren(title,copy[17],replay);box.className='bookend';
   box.style.top=y(371);box.style.setProperty('--shift','-50%');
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
   box.style.top=side==='note'?y(344):'calc('+y(n===2?411:below?t+h:t)+(below?' + 9px)':' - 9px)');
   box.style.setProperty('--shift',below?'0%':'-100%');
   box.style.setProperty('--arrow',Math.max(8,Math.min(92,50+(l+w/2-120)/2.256))+'%');
 }
 if(n<16){preload=new Image();preload.src=images[n]}
}
back.onclick=()=>show(current-1);next.onclick=hit.onclick=()=>show(current+1);
new ResizeObserver(sizeTarget).observe(phone);
show(/^#([1-9]|1[0-7])$/.test(location.hash)?Number(location.hash.slice(1)):1);
