const copy = [
  "After you sign in for the first time, enter the driver name you want other drivers to see with your Intel. We’ll use Demo Driver.",
  "Tap Select tractor type.",
  "Choose the tractor you drive most often. For this example, tap Single Axle Day Cab.",
  "Check your name and tractor type, then tap Continue.",
  "Your profile is ready. Tap Use FreightIQ to open the map.",
  "You can change your setup later. Tap Profile in the bottom right.",
  "This is where you can update your name or tractor. Tap Settings to see your other options.",
  "Tap Appearance to choose how FreightIQ looks in your cab.",
  "System follows your phone. You can also choose Light or Dark. We’ll keep System. Tap Back to Settings.",
  "Tap Home Base to save your yard’s address for route planning and navigation.",
  "Enter your yard’s address in the search field. We’ll use a sample address.",
  "Check the street, city and ZIP code. Tap the matching address.",
  "Tap Save Home Base.",
  "Your yard is saved on this phone. If you change yards, you can search for a new address here.",
  "Tap Back to Settings.",
  "Help Center has step-by-step guides. Use Contact Support to reach the FreightIQ team. Now tap App Lock under Privacy & Safety.",
  "App Lock adds an extra layer of privacy and security to your FreightIQ account. Tap Use Face ID. Your phone may offer fingerprint unlock instead.",
  "On your phone, follow the prompt to confirm your identity. Once you see “App Lock is on,” tap OK.",
  "FreightIQ locks when it restarts. You can also have it lock after 10, 30 or 60 minutes in the background. We’ll keep 30 minutes.",
  "With App Lock enabled, you can use Locked Personal Intel to save sensitive information like gate codes, access instructions and personal notes that other drivers can’t see.",
  "✓ Tutorial Complete!",
  "You can set up your profile and Home Base, find support and protect FreightIQ with App Lock.",
  "Replay lesson"
];
const images = ["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png", "09.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.png", "16.png", "17.png", "18.png", "19.png", "20.png"];
const steps=[
 ['Driver Name',8,146,224,29,'note',false,333],
 ['Select tractor type',8,203,224,30,'note',false,307],
 ['Single Axle Day Cab',8,111,224,36,'note',false,266],
 ['Continue',8,243,224,29,'below'],
 ['Use FreightIQ',21,320,198,29,'above'],
 ['Profile',188,477,44,31,'above'],
 ['Settings',8,393,224,45,'above'],
 ['Appearance',8,147,224,38,'above'],
 ['Back to Settings',6,34,95,24,'note',false,332],
 ['Home Base',8,182,224,38,'below'],
 ['Search Home Base address',8,110,224,27,'note',false,229],
 ['1200 Example Way, Grand Junction, CO 81501',8,139,224,26,'note',false,250],
 ['Save Home Base',8,171,91,27,'below'],
 ['Continue after saving Home Base',120,321],
 ['Back to Settings',6,34,95,24,'note',false,300],
 ['App Lock',8,369,224,38,'note',false,188],
 ['Use Face ID',82,124,76,29,'note',true,262],
 ['OK',40,279,160,29,'below',true],
 ['Continue with 30 minutes selected',120,408],
 ['Continue to lesson completion',120,165]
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
 if(n<1||n>21)return;
 const ticket=++serial,img=new Image();
 img.src=images[n===21?19:n-1];await img.decode();
 if(ticket!==serial)return;
 current=n;
 const end=n===21,info=[14,19,20].includes(n);
 img.alt='FreightIQ · '+(end?'Tutorial complete':n+' of 20');$('img').replaceWith(img);
 box.removeAttribute('style');box.className='';
 hit.hidden=hit.disabled=end||info;hit.removeAttribute('aria-label');
 back.disabled=n===1;next.hidden=end;
 $('#progress').textContent=Math.min(n,20)+' of 20';
 box.textContent=copy[n-1];
 if(end){
   const title=document.createElement('strong'),replay=document.createElement('button');
   title.textContent=copy[20];replay.id='replay';replay.textContent=copy[22];replay.onclick=()=>show(1);
   box.replaceChildren(title,copy[21],replay);box.className='bookend';
   box.style.top=y(244);box.style.setProperty('--shift','-100%');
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
 if(n<20){preload=new Image();preload.src=images[n]}
}
back.onclick=()=>show(current-1);next.onclick=hit.onclick=()=>show(current+1);
new ResizeObserver(sizeTarget).observe(phone);
show(/^#([1-9]|1[0-9]|2[01])$/.test(location.hash)?Number(location.hash.slice(1)):1);
