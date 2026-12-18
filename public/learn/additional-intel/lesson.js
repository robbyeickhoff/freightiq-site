const copy = [
  "You’ve learned how to navigate a route. Now you’ll help the next driver know where to unload, how to approach, and who to call. Tap Add Additional Intel.",
  "Under Deliver From, tap Select delivery location to tell other drivers where to unload.",
  "This stop receives freight at a loading dock. Tap Dock.",
  "A driver coming here for the first time may need help getting in. Under Best Approach, tap Select approach options.",
  "For this stop, the easiest way in is from the west. Tap Approach from West.",
  "You can select more than one option if the entrance also requires a wide turn or has no turnaround. For this stop, tap Done.",
  "Tap Driver Notes to add a detail the next driver can use. Keep gate codes and passwords in Locked Personal Intel.",
  "Your note tells drivers to use the receiving dock by Door 1. Tap Post My Report to share these details with other FreightIQ drivers.",
  "After posting, FreightIQ returns to the map. We’ve reopened Stop Intel for you. To correct the dock number, tap View or Edit Additional Intel.",
  "Receiving now uses Door 2. Tap the note under Driver Notes to update it.",
  "Check that the note says Door 2. Tap Save Report Changes to update your existing report.",
  "In Stop Intel, you can also share a business contact and check-in instructions. Under Contact / Check-In, tap Add Contact.",
  "Tap Contact Name to enter John Doe, the receiving contact for this practice stop.",
  "Tap Add phone number so drivers can call John when they arrive.",
  "This is the receiving office’s landline. Tap Office to label the number correctly.",
  "Tap Phone number to enter the office number for this practice stop.",
  "Drivers need to check in before backing into the dock. Tap the field under Check-In / Driver Entrance to tell them where to go.",
  "Check the phone number and the instructions for the receiving office. Tap Save.",
  "Your contact and check-in instructions are saved. Tap Back to Map to return to the stop’s preview card.",
  "The preview card shows how many reports drivers have shared for this stop. Tap Driver Reports to read yours.",
  "✓ Tutorial Complete! You’ve learned how to post and edit delivery details, add a business contact, and open Driver Reports from the map."
];
const images = ["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png", "09.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.png", "16.png", "17.png", "18.png", "19.png", "20.png", "21.png"];
// Bounds use a 194-unit wide capture. A separate anchor keeps nearby values readable.
const steps=[
 ['Add Additional Intel',14,321,166,23,'above'],
 ['Select delivery location',11.5,111,171,23.5,'below'],
 ['Dock',11.5,145,171,24,'above'],
 ['Select approach options',11.5,176.5,171,23,'below'],
 ['Approach from West',11.5,274.5,171,24,'note',146],
 ['Done',11.5,354,171,23,'note',146],
 ['Driver Notes',11.5,292,171,53,'above'],
 ['Post My Report',62,348.5,70,21.5,'note',252,1],
 ['View or Edit Additional Intel',14,321,166,23,'above'],
 ['Driver Notes',11.5,292,171,53,'above'],
 ['Save Report Changes',51,348.5,92,21.5,'note',252,1],
 ['Add Contact',13.5,241,60,21.5,'below'],
 ['Contact Name',24.5,187,145,20.5,'above',173],
 ['Add phone number',24.5,210.5,145,21.5,'below'],
 ['Office',29,245,30,22,'below',null,1],
 ['Phone number',29,269,114,21,'below'],
 ['Check-In / Driver Entrance',20,258,154,41,'above',248],
 ['Save',55.5,310,34,21,'below'],
 ['Back to Map',12,29,61,17,'below'],
 ['Driver Reports',12,263,170,28,'note',141],
 null
];
const $=s=>document.querySelector(s), hit=$('#hit'),back=$('#back'),next=$('#next'),box=$('article'),phone=$('section');
let current=-1,serial=0,preload;
const pct=y=>y*1320/2868/194*100+'%';
function layout(){
 const r=steps[current],s=box.style;
 s.cssText='';
 if(!r){
   box.className='bookend';s.top=pct(302);
   fit(106);return
 }
 const [label,x,y,w,h,side,anchor,pill]=r;
 hit.setAttribute('aria-label',label);
 Object.assign(hit.style,{left:x/1.94+'%',width:w/1.94+'%',top:pct(y),height:pct(h),borderRadius:pill?'999px':current===19?'4cqw':'3cqw'});
 box.className=side;
 const above=side!=='below',line=anchor??(above?y:y+h);
 s.top='calc('+pct(line)+' + '+(side==='note'?0:above?-8:8)+'px)';
 s.setProperty('--shift',above?'-100%':'0%');
 s.setProperty('--arrow',Math.max(8,Math.min(92,50+(x+w/2-97)/1.82))+'%');
 if(current===17)fit(76);
 if(current===19)fit(111);
 if(current===16){fit(65);if(box.offsetHeight>phone.clientWidth*65/194) s.letterSpacing='-.35px'}
}
function fit(max){
 if(!matchMedia('(orientation:portrait)').matches)return;
 const limit=phone.clientWidth*max/194;
 if(box.offsetHeight>limit){Object.assign(box.style,{width:'96%',padding:'5px',lineHeight:'1.15',textWrap:'wrap'})}
 if(box.offsetHeight>limit)box.style.fontSize='13px';
}
async function show(i){
 if(i<0||i>=steps.length)return;
 const ticket=++serial,image=new Image();
 image.src=images[i];await image.decode();if(ticket!==serial)return;
 current=i;
 const end=i===steps.length-1;
 image.alt='FreightIQ · '+(i+1)+' of 21';$('img').replaceWith(image);
 box.textContent=copy[i];
 if(end){
   const strong=document.createElement('strong');strong.textContent='✓ Tutorial Complete!';
   box.replaceChildren(strong,copy[i].slice(strong.textContent.length+1));
 }
 hit.hidden=end;hit.disabled=end;
 if(end)hit.removeAttribute('aria-label');
 back.disabled=i===0;
 next.textContent=end?'Replay lesson':'Next';next.classList.toggle('replay',end);
 $('#progress').textContent=(i+1)+' of 21';layout();
 if(!end){preload=new Image();preload.src=images[i+1]}
}
back.onclick=()=>show(current-1);next.onclick=()=>show((current+1)%steps.length);hit.onclick=()=>show(current+1);
new ResizeObserver(()=>{if(current>=0)layout()}).observe(phone);
show(/^#([1-9]|1[0-9]|2[01])$/.test(location.hash)?Number(location.hash.slice(1))-1:0);
