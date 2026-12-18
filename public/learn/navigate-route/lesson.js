const steps = [
  [
    "Navigate and Complete a Route\nNow that you know how to build a route, let’s pick up where we left off. You’ll learn how to start navigation, follow turn-by-turn directions, and complete each delivery along your route.",
    "Next"
  ],
  [
    "Tap Start Route to preview your entire route on the map.",
    "Start Route"
  ],
  [
    "You can turn Driving Alerts on or off and choose how long they stay active. For this tutorial, tap Keep Off.",
    "Keep Off"
  ],
  [
    "Each pin shows a stop in delivery order. To preview turn-by-turn directions for your entire route, tap Steps.",
    "Steps"
  ],
  [
    "The turns are grouped by stop, starting with Alpine Lumber. In the app, scroll down to see the rest. Tap the X beside Details to return to the map.",
    "X beside Details"
  ],
  [
    "The 38 minutes and 14 miles shown here cover all three stops. Tap Start Navigation to get directions to your first delivery at Alpine Lumber.",
    "Start Navigation (right)"
  ],
  [
    "The top card shows your next turn. The trip card below shows your estimated arrival time and how far you have left to drive to this stop. Tap the trip card.",
    "Bottom trip card"
  ],
  [
    "Your first delivery is at 140 Society Dr. Stop Intel has details like where to unload. To collapse the trip card, tap the short bar at the top.",
    "Handle on the expanded trip card"
  ],
  [
    "FreightIQ shows Arrived when you reach Alpine Lumber. The delivery stays open while you unload. Once you’re finished, tap Arrived to open the trip card.",
    "Arrived"
  ],
  [
    "Tap Complete Stop to mark this delivery done. FreightIQ will start guiding you to the next stop.",
    "Complete Stop"
  ],
  [
    "The trip card now shows 4.2 miles to your second stop. Tap the card to check where you’re headed.",
    "Bottom trip card"
  ],
  [
    "Once you’ve confirmed you’re navigating to your next stop, tap the short bar at the top to collapse the trip card.",
    "Short bar at the top of the expanded trip card"
  ],
  [
    "Once you arrive at your next stop, you’ll see Arrived above the stop name. Tap Complete Stop to begin navigating to the final stop on your route.",
    "Complete Stop"
  ],
  [
    "FreightIQ automatically detects when you arrive at your final stop. Tap Arrived to expand the trip card.",
    "Arrived"
  ],
  [
    "Check the name and address one last time. Tap Complete Stop to finish the route. FreightIQ will close navigation and return to Today’s Route.",
    "Complete Stop"
  ],
  [
    "Route Complete shows how many stops you finished. Tap Completed Stops to review your deliveries.",
    "Completed Stops"
  ],
  [
    "✓ Tutorial Complete!\nYou’ve learned how to preview your route, navigate to each stop, and complete your deliveries in FreightIQ.",
    "Replay lesson"
  ]
];
const images = ["02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png", "09.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.png", "16.png", "17.png"];
// Coordinates in a 240-unit-wide version of the original captures.
// The last value optionally anchors the prompt away from key route details.
const H=240*2868/1320, rects=[null,null,
[125,446,70.5,27,'above'],
[39.5,314.7,161,29.5,'below'],
[184,439,44,28,'above',417],
[9,49,28,28,'note',274],
[123,477,91,27.5,'above',416],
[5,446.5,230,58,'note',175],
[105,180,30,14,'above'],
[5,464,230,40,'above'],
[12,355,216,29,'below'],
[5,446.5,230,58,'note',152],
[105,174,30,13.5,'above'],
[12,355,216,29,'below'],
[5,464,230,40,'above'],
[12,355,216,29,'below'],
[8.5,249.6,223,28.2,'note',115],null];
const $=s=>document.querySelector(s), hit=$('#hit'),back=$('#back'),next=$('#next'),promptBox=$('article'),phone=$('section');
let index=0,serial=0,preload;
const url=n=>images[Math.max(0,n-2)],pct=y=>y/H*100+'%';
function layout(){
 const r=rects[index],b=promptBox,s=b.style;
 b.className='';s.cssText='';
 if(!r){b.className='bookend';
 if(index===17&&!matchMedia('(max-height:490px) and (orientation:landscape)').matches){
 s.top=pct(342);s.padding='1.45cqw';s.lineHeight='1.16';if(phone.clientWidth<250){s.lineHeight='1.12';s.letterSpacing='-.18px'};s.fontSize='clamp(13px,4.25cqw,18px)';s.textWrap='pretty';s.width='96%';return}
 s.top=pct(index===1?(phone.clientWidth<211?312:359):376);s.setProperty('--shift','-50%');return}
 const [x,y,w,h,side,anchor]=r;
 hit.className=[8,12].includes(index)?'bar':'';
 Object.assign(hit.style,{left:x/2.4+'%',width:w/2.4+'%',height:pct(h),top:pct(y)});
 hit.style.setProperty('--radius',index===16?'3.8cqw':[2,3,5,8,12].includes(index)?'999px':[7,9,11,14].includes(index)?'6cqw':'3cqw');
 const above=side==='above',line=anchor??(above?y:y+h);
 b.className=index===6?'note':side;
 s.top='calc('+pct(line)+' + '+(above?-8:side==='note'?0:8)+'px)';
 s.setProperty('--shift',above?'-100%':'0%');
 s.setProperty('--arrow',Math.max(7,Math.min(93,50+(x+w/2-120)/2.26))+'%');
 if(matchMedia('(max-height:490px) and (orientation:landscape)').matches)return;
 if(phone.clientWidth<211){
   s.width='96%';
   s.fontSize='13px';s.lineHeight='1.16';s.padding='6px';
 }
 const unit=phone.clientWidth/240; if(index===16){s.top=pct(115);s.setProperty('--shift','-50%')}


 if(index===3 && b.offsetHeight>135*unit){s.top=pct(175);s.setProperty('--shift','-100%');b.className='note'}
 // Preserve the maneuver text above the handle and the delivery summary below.
 if([8,12].includes(index)){
   s.padding='5px 7px';s.lineHeight='1.19';s.fontSize='clamp(13px,4.25cqw,17px)';
 }
 if([8,12].includes(index)&&b.offsetTop-b.offsetHeight<(index===8?114:93)*unit){
   s.fontSize='';s.padding='';b.className='note';s.top=pct(315);s.setProperty('--shift','0%');
 }
 if([10,13,15].includes(index)&&b.offsetTop+b.offsetHeight>502*unit){
   b.className='note';s.top=pct(386);s.padding='4px';s.fontSize='13px';s.lineHeight='1.16';s.letterSpacing='-.2px';if(b.offsetHeight>122*unit){s.fontSize='12.5px';s.lineHeight='1.13';s.width='99%';s.textWrap='wrap';if(b.offsetHeight>122*unit)s.width='min(94vw,224px)'};s.setProperty('--shift','0%');
 }
}
async function show(n){
 if(n<1||n>17)return;
 const token=++serial;
 const image=new Image();image.src=url(n);
 await image.decode();
 if(token!==serial)return;
 index=n;
 const [copy,label]=steps[n-1];
 image.alt='FreightIQ · '+n+' of 17';$('img').replaceWith(image);
 promptBox.textContent=copy;
 if(!rects[n]){const [title,body]=copy.split('\n');const heading=document.createElement('strong');heading.textContent=title;promptBox.replaceChildren(heading,body)}
 if(n===1){
   const start=document.createElement('button');
   start.className='intro-target';
   start.setAttribute('aria-label','Begin lesson');
   start.onclick=()=>show(2);
   promptBox.append(start);
 }
 hit.hidden=!rects[n];hit.setAttribute('aria-label',label);
 back.disabled=n===1;next.textContent=n===17?'Replay lesson':n===1?'Next →':'Next';
 next.classList.toggle('replay',n===17);
 $('#progress').textContent=n+' of 17';layout();
 if(n<17){preload=new Image();preload.src=url(n+1)}
}
back.onclick=()=>show(index-1);next.onclick=()=>show(index%17+1);hit.onclick=()=>show(index+1);
window.addEventListener('resize',()=>{if(index)layout()});show(1);
