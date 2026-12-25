const images=["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png", "09.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.png", "16.png"],steps=[["Sequence Stops", 8, 76.5, 87, 26, "below", 1], ["Smart Sequence", 8, 107, 92, 26, "below", 1], ["Starting point", 12, 85, 216, 43, "above"], ["Home Base", 14, 129, 212, 34, "below"], ["First delivery", 12, 129, 216, 44, "above"], ["Sweet Ouray", 14, 279, 212, 26, "below"], ["Last delivery", 12, 174, 216, 43, "below"], ["Christy Sports/Boot Doctors", 14, 377, 212, 26, "above"], ["Optimize My Route", 42.5, 469, 101, 26.5, "above"], ["View Stop Order", 13, 116, 214, 26, "below"], ["View Stop Order", 13, 116, 214, 26, "above"], ["Compare with Current Order", 13, 184, 214, 26, "below"], ["Drive Segments", 13, 251, 214, 26, "below"], ["Spring Branch Forestry", 13, 111.5, 214, 34, "below"], ["Apply Order", 57, 469, 72, 26.5, "above"]],copy=["Your 11 stops are on Today\u2019s Route. Tap Sequence Stops to put them in order.", "Tap Smart Sequence to have FreightIQ suggest a delivery order.", "Where will you begin your day? Tap Starting point to see your options.", "Home Base is already selected. Tap it to keep Grand Junction as your starting point.", "For best results, choose both your first and last deliveries when you can. That helps Smart Sequence plan the stops in between. Tap First delivery.", "Which freight can you reach first? Let\u2019s say Sweet Ouray is closest to the trailer doors. Tap Sweet Ouray.", "Sweet Ouray is first. Tap Last delivery to choose where you\u2019ll finish. This helps set the direction of your route.", "Both choices are optional. You can leave either on Let FreightIQ choose. For this trip, tap Christy Sports/Boot Doctors.", "Tap Optimize My Route to plan the stops in between. Your stops won\u2019t move until you apply the order.", "FreightIQ estimates 4 hr 34 min of driving for this route. Tap View Stop Order to see all 11 stops.", "Check your first and last deliveries. Tap View Stop Order again to close the list.", "Tap Compare with Current Order to check the time and mileage for your original route.", "For this trip, the suggested order saves an estimated 3 hr 42 min and 156 miles. Tap Drive Segments.", "Each row shows the drive time and distance to that stop. Tap Spring Branch Forestry to see where that drive starts.", "It\u2019s a 16-minute drive from Sweet Ouray. Tap Apply Order. You can still adjust the order for your load, customer needs or local road conditions.", "\u2713 Tutorial Complete!", "Today\u2019s Route now shows your new order. After your last delivery, you can still use Navigate to Home Base. Volume 2 covers routing preferences.", "Replay lesson"];
const $=q=>document.querySelector(q),phone=$('section'),box=$('article'),hit=$('#hit'),back=$('#back'),next=$('#next');
const y=v=>v/240*1320/2868*100+'%',x=v=>v/240*100+'%';
let current=0,serial=0,preload;
function sizeTarget(){
 const r=hit.getBoundingClientRect();
 hit.style.setProperty('--dx',Math.min(0,(r.width-48)/2)+'px');
 hit.style.setProperty('--dy',Math.min(0,(r.height-44)/2)+'px');
}
async function show(n){
 if(n<1||n>16)return;
 const ticket=++serial,img=new Image();
 img.src=images[n-1];await img.decode();
 if(ticket!==serial)return;
 current=n;$('#detail').hidden=n!==15;
 const end=n===16,info=!end && steps[n-1].length===3;
 img.alt='FreightIQ · '+(end?'Tutorial complete':n+' of 16');$('img').replaceWith(img);
 box.removeAttribute('style');box.className='';
 hit.hidden=hit.disabled=end||info;hit.removeAttribute('aria-label');
 back.disabled=n===1;next.hidden=end;
 $('#progress').textContent=n+' of 16';
 box.textContent=copy[n-1];
 if(end){
   const title=document.createElement('strong'),replay=document.createElement('button');
   title.textContent=copy[15];replay.id='replay';replay.textContent=copy[17];replay.onclick=()=>show(1);
   box.replaceChildren(title,copy[16],replay);box.className='bookend';
   box.style.top=y(464);box.style.setProperty('--shift','-100%');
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
   if(n===5){const head=document.createElement('strong');head.textContent='Driver Tip';box.prepend(head);box.classList.add('tip')}
   box.style.top=side==='note'?y(steps[n-1][7]):'calc('+y(below?t+h:t)+(below?' + 9px)':' - 9px)');
   box.style.setProperty('--shift',side==='note'?'-50%':below?'0%':'-100%');
   box.style.setProperty('--arrow',Math.max(8,Math.min(92,50+(l+w/2-120)/2.256))+'%');
 }
 if(n<16){preload=new Image();preload.src=images[n]}
}
back.onclick=()=>show(current-1);next.onclick=hit.onclick=()=>show(current+1);
new ResizeObserver(sizeTarget).observe(phone);
show(/^#([1-9]|1[0-6])$/.test(location.hash)?Number(location.hash.slice(1)):1);
