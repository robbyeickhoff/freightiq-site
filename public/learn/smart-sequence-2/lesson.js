const images=["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png", "09.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.png", "16.png", "17.png", "18.png", "19.png", "20.png", "21.png"],steps=[["Next", 0, 294], ["Next", 0, 294], ["Isun Skincare", 7, 188, 186, 30, "below"], ["2 \u00b7 Spring Branch Forestry", 7, 103, 186, 23, "below"], ["Done", 153, 63, 40, 23, "below", 1], ["Stops 2\u20133", 7, 80, 186, 37, "below"], ["Road flow", 12, 165, 87, 22, "below"], ["Right turns", 101, 165, 87, 22, "below"], ["Draft a Rule", 40, 376, 60, 23, "above", 1], ["Next", 0, 337], ["Send for Review", 76.59, 226.44, 73.34, 21.06, "below"], ["Cancel", 74, 273, 52, 24, "below"], ["Save for Me", 14.47, 226.44, 57.73, 21.06, "below"], ["Save Preference", 14, 218, 172, 25, "note", 0, 109], ["Done", 76, 397, 48, 24, "above"], ["Next", 0, 276], ["Sequence Stops", 6, 63, 74, 23, "below", 1], ["Smart Sequence", 7.2, 89.47, 75.45, 21.06, "below", 1], ["My Routing Rules", 61.29, 187.05, 77.57, 21.06, "below"], ["Next", 0, 139], ["Replay Lesson", 0, 137]],copy=["You\u2019ve applied Smart Sequence\u2019s suggested order for 11 stops. Now let\u2019s make one change you\u2019d want to keep for future routes.", "You know your truck, trailer and territory. Save a preference when you\u2019d usually make the same change. If it\u2019s just for this trip, choose Today Only.", "Imagine that delivering to Isun first lets you turn right out of the lot and keep moving toward Spring Branch. Tap Isun Skincare.", "Tap 2 \u00b7 Spring Branch Forestry. Isun will take the second spot, right after Sweet Ouray.", "Isun is now second and Spring Branch is third. The other nine stops stayed in place. Tap Done.", "FreightIQ picked out the two stops you switched. Tap Stops 2\u20133 to compare the orders.", "Your order puts Isun before Spring Branch so you can keep moving in the same direction. Tap Road flow.", "In this example, a right turn out of Isun sets you up for the next delivery. Tap Right turns.", "You\u2019ve explained why this order usually works better. Tap Draft a Rule to see what FreightIQ suggests saving.", "Read the rule before saving. It puts Isun before Spring Branch to keep the drive flowing and make the turn easier. You can edit the wording if needed.", "Save for Me keeps a preference on this phone. Send for Review lets FreightIQ consider it for other drivers. Tap Send for Review to see the options.", "\u201cAlso save this preference for me\u201d is checked. Sending would also save it on this phone. Tap Cancel to go back without sending anything.", "Tap Save for Me to keep this preference private. You\u2019ll confirm it on the next screen.", "Tap Save Preference to remember this order on this phone.", "\u201cRouting rule saved\u201d confirms the save. Tap Done to return to Today\u2019s Route.", "Isun is still second. On a future route with these stops and similar approaches and exits, Smart Sequence can suggest this order again.", "You can review or change your preferences later. Tap Sequence Stops.", "Tap Smart Sequence to get back to Route Setup.", "Tap My Routing Rules to see what you\u2019ve saved on this phone.", "Disable pauses the rule until you enable it again. Delete asks you to confirm before removing it. Leave this rule as it is.", "You\u2019ve changed the stop order, saved a personal routing rule and found where to manage it. You can also keep a change just for today or send an eligible suggestion for review."],titles=["Teach FreightIQ your routing preferences", "Driver Tip", "Choose the stop", "Move Isun up one spot", "Check your order", "Review the change", "Explain the new order", "Add the turn", "Draft a rule", "Check the draft", "See the sharing option", "Keep this example private", "Save it for yourself", "Confirm the save", "Check the confirmation", "What FreightIQ learned", "Find your saved rules", "Open Smart Sequence", "Open your rules", "Manage a rule", "\u2713 Tutorial Complete!"];
const $=q=>document.querySelector(q),phone=$('section'),box=$('article'),hit=$('#hit'),back=$('#back'),next=$('#next');
const y=v=>v/200*1320/2868*100+'%',x=v=>v/200*100+'%';
let current=0,serial=0,preload;
function sizeTarget(){
 const r=hit.getBoundingClientRect();
 hit.style.setProperty('--dx',Math.min(0,(r.width-48)/2)+'px');
 hit.style.setProperty('--dy',Math.min(0,(r.height-44)/2)+'px');
}
async function show(n){
 if(n<1||n>21)return;
 const ticket=++serial,img=new Image();
 img.src=images[n-1];await img.decode();
 if(ticket!==serial)return;
 current=n;
 const end=n===21,info=!end && steps[n-1].length===3;
 img.alt='FreightIQ · '+(end?'Tutorial complete':n+' of 21');$('img').replaceWith(img);
 box.removeAttribute('style');box.className='';
 hit.hidden=hit.disabled=end||info;hit.removeAttribute('aria-label');
 back.disabled=n===1;next.hidden=end;
 $('#progress').textContent=n+' of 21';
 const heading=document.createElement('strong');heading.textContent=titles[n-1];box.replaceChildren(heading,copy[n-1]);
 if(end){
   const title=document.createElement('strong'),replay=document.createElement('button');
   title.textContent=titles[20];replay.id='replay';replay.textContent='Replay Lesson';replay.onclick=()=>show(1);
   box.replaceChildren(title,copy[20],replay);box.className='bookend';
   box.style.top=y(137);box.style.setProperty('--shift','-50%');
 }else if(info){box.className='read';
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
   box.style.setProperty('--arrow',Math.max(8,Math.min(92,50+(l+w/2-100)/1.88))+'%');
 }
 if(n<21){preload=new Image();preload.src=images[n]}
}
back.onclick=()=>show(current-1);next.onclick=hit.onclick=()=>show(current+1);
new ResizeObserver(sizeTarget).observe(phone);
show(/^#([1-9]|1[0-9]|2[01])$/.test(location.hash)?Number(location.hash.slice(1)):1);
