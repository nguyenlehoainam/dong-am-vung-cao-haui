'use strict';
const $ = id => document.getElementById(id);
let selectedGift = 'Áo ấm & chăn ấm';
document.querySelectorAll('[data-gift]').forEach(button => button.addEventListener('click', () => {
  selectedGift = button.dataset.gift;
  document.querySelectorAll('[data-gift]').forEach(item => {item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button));});
  $('selected-gift').textContent = selectedGift;
}));
const dialog = $('info-dialog');
$('donation-info').addEventListener('click', () => { $('dialog-gift').textContent = selectedGift; dialog.showModal(); });
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
$('dialog-done').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {if (event.target === dialog) {const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();}});
const canvas = $('card'), ctx = canvas.getContext('2d');
let cardImage = null, theme = 'green', imageLoadId = 0, imageReady = Promise.resolve();
let cardBackground=null, schoolLogo=null, currentPhoto=null, photoBag=[];
const childrenPhotos=PROGRAM_PHOTOS.filter(photo=>photo.children);
function loadArtwork(src){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('Không tải được '+src));img.src=src;});}
const artworkReady=Promise.all([loadArtwork('assets/crayon-paper-v2.png'),loadArtwork('assets/school-logo-v2.png')]).then(([background,logo])=>{cardBackground=background;schoolLogo=logo;drawCard();}).catch(()=>{$('studio-status').textContent='Chưa tải được khung thiệp hoặc logo. Anh chị vui lòng tải lại trang.';});
const themes = {green:{main:'#176c56',light:'#e7f2e5',mid:'#a9c7a0',accent:'#df765e'},red:{main:'#a94737',light:'#fbede2',mid:'#e8b696',accent:'#ad5140'}};
function rounded(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function heart(x,y,size,color){ctx.save();ctx.translate(x,y);ctx.scale(size/40,size/40);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(20,35);ctx.bezierCurveTo(-12,12,8,-7,20,10);ctx.bezierCurveTo(35,-8,55,12,20,35);ctx.fill();ctx.restore();}
function tree(x,y,size,color){ctx.save();ctx.translate(x,y);ctx.scale(size,size);ctx.fillStyle='#bc955e';ctx.fillRect(-7,90,14,50);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-36,60);ctx.lineTo(-20,60);ctx.lineTo(-50,100);ctx.lineTo(50,100);ctx.lineTo(20,60);ctx.lineTo(36,60);ctx.closePath();ctx.fill();ctx.restore();}
function wrap(text,maxWidth){const lines=[];for(const paragraph of text.split('\n')){let line='';for(const word of paragraph.split(/\s+/)){if(!word)continue;const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word;}else if(ctx.measureText(word).width>maxWidth){if(line)lines.push(line);line='';for(const char of word){if(ctx.measureText(line+char).width>maxWidth){lines.push(line);line=char;}else line+=char;}}else line=test;}lines.push(line);}return lines;}
function fitText(text,maxWidth,start,min){let size=start;do{ctx.font=`600 ${size}px "Baloo 2", sans-serif`;if(ctx.measureText(text).width<=maxWidth)break;size--;}while(size>min);return size;}
function cover(img,x,y,w,h){const scale=Math.max(w/img.width,h/img.height);const sw=w/scale,sh=h/scale;ctx.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,x,y,w,h);}
function roughPhotoPath(x,y,w,h){
  ctx.beginPath();
  // A fixed irregular edge keeps the drawing still while the recipient types.
  for(let edge=0;edge<4;edge++)for(let step=0;step<=48;step++){
    const u=step/48,noise=Math.sin(step*5.31+edge*3.9)*4+Math.sin(step*1.7)*3;
    let px,py;
    if(edge===0){px=x+u*w;py=y+noise+Math.sin(u*9)*13;}
    if(edge===1){px=x+w+noise;py=y+u*h;}
    if(edge===2){px=x+(1-u)*w;py=y+h+noise+Math.sin(u*12)*15;}
    if(edge===3){px=x+noise;py=y+(1-u)*h;}
    if(edge===0&&step===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
  }ctx.closePath();
}
function fitHandwriting(text,maxWidth,start,min){let size=start;do{ctx.font=`600 ${size}px "Dancing Script", cursive`;if(ctx.measureText(text).width<=maxWidth)break;size--;}while(size>min);return size;}
function drawCard(){
  const t=themes[theme];ctx.clearRect(0,0,1200,1500);ctx.fillStyle='#fffdf5';ctx.fillRect(0,0,1200,1500);
  if(cardBackground){
    const bw=cardBackground.width,bh=cardBackground.height;
    ctx.drawImage(cardBackground,0,0,bw,bh*.64,0,0,1200,960);
    ctx.drawImage(cardBackground,bw*.32,bh*.4,bw*.36,bh*.1,0,960,1200,150);
    ctx.drawImage(cardBackground,0,bh*.64,bw,bh*.36,0,1110,1200,390);
  }
  ctx.textAlign='center';
  if(schoolLogo){const logoW=560;ctx.drawImage(schoolLogo,20,220,2120,280,600-logoW/2,26,logoW,74);}
  ctx.fillStyle='#244f5d';ctx.font='600 21px "Be Vietnam Pro", sans-serif';ctx.fillText('Trường Công Nghệ Thông Tin và Truyền Thông',600,123);ctx.fillText('Đại Học Công Nghiệp Hà Nội',600,154);
  ctx.fillStyle=t.main;ctx.font='25px "Patrick Hand", cursive';ctx.fillText($('program').value,600,185);
  if(cardImage){ctx.save();roughPhotoPath(95,218,1010,556);ctx.clip();cover(cardImage,85,208,1030,576);ctx.restore();}
  // Sparse graphite strokes make the photo edge feel brushed into the paper.
  ctx.strokeStyle=theme==='green'?'#619c8b70':'#d8836470';ctx.lineWidth=2;
  for(let i=0;i<13;i++){const x=112+i*77,y=789+Math.sin(i*2.4)*7;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+25,y-4);ctx.stroke();}
  ctx.fillStyle='#2b3936';ctx.font='500 57px "Dancing Script", cursive';ctx.fillText('Chúng em cảm ơn',600,856);
  const name=$('recipient').value.trim()||'người bạn yêu thương';ctx.fillStyle=t.accent;
  const nameSize=fitHandwriting(name,920,76,42),nameLines=wrap(name,920);
  nameLines.forEach((line,i)=>ctx.fillText(line,600,933+i*(nameSize+6)));
  const messageStart=nameLines.length>1?1030:1008,messageHeight=1172-messageStart;
  ctx.fillStyle='#293a34';let messageSize=44,messageLines=[];
  do{ctx.font=`500 ${messageSize}px "Dancing Script", cursive`;messageLines=wrap($('message').value.trim(),810);if(messageLines.length*messageSize*1.38<=messageHeight)break;messageSize--;}while(messageSize>25);
  messageLines.forEach((line,i)=>ctx.fillText(line,600,messageStart+i*messageSize*1.38));
  canvas.setAttribute('aria-label',`Thiệp vẽ tay cảm ơn gửi ${name}. ${$('message').value}`);
}
function loadPhoto(src){const request=++imageLoadId;$('download').disabled=true;$('download').setAttribute('aria-busy','true');
  imageReady=new Promise(resolve=>{const img=new Image();img.onload=()=>{if(request===imageLoadId){cardImage=img;drawCard();$('studio-status').textContent='';$('download').disabled=false;$('download').removeAttribute('aria-busy');}resolve();};img.onerror=()=>{if(request===imageLoadId){$('studio-status').textContent='Không đọc được ảnh. Vui lòng chọn một ảnh khác.';$('download').disabled=false;$('download').removeAttribute('aria-busy');}resolve();};img.src=src;});return imageReady;
}
function update(){ $('char-count').textContent=`${$('message').value.length}/220`; drawCard(); }
['recipient','message','program'].forEach(id=>$(id).addEventListener('input',update));
document.querySelectorAll('input[name="theme"]').forEach(input=>input.addEventListener('change',()=>{theme=input.value;drawCard();}));
for(const photo of childrenPhotos){const button=document.createElement('button');button.type='button';button.dataset.photo=photo.src;button.setAttribute('aria-label',photo.alt);button.setAttribute('aria-pressed','false');button.title=photo.alt;const img=document.createElement('img');img.src='assets/'+photo.src;img.alt='';img.loading='lazy';button.append(img);button.addEventListener('click',()=>selectPhoto(photo));$('photo-options').append(button);}
function selectPhoto(photo){currentPhoto=photo;document.querySelectorAll('[data-photo]').forEach(button=>{const chosen=button.dataset.photo===photo.src;button.classList.toggle('chosen',chosen);button.setAttribute('aria-pressed',String(chosen));});$('photo-choice-note').textContent=photo.alt;canvas.dataset.photo=photo.src;return loadPhoto('assets/'+photo.src);}
function randomPhoto(){if(!photoBag.length){photoBag=childrenPhotos.filter(photo=>photo!==currentPhoto);for(let i=photoBag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[photoBag[i],photoBag[j]]=[photoBag[j],photoBag[i]];}}return selectPhoto(photoBag.pop());}
$('random-photo').addEventListener('click',randomPhoto);
const heroPhotos=childrenPhotos.filter(photo=>['event-17.jpg','event-18.jpg','event-20.jpg'].includes(photo.src));
const heroPhoto=heroPhotos[Math.floor(Math.random()*heroPhotos.length)];const heroImage=document.querySelector('.photo-main img');heroImage.src='assets/'+heroPhoto.src;heroImage.alt=heroPhoto.alt;
const suggestions=['đã gửi hơi ấm và những món quà yêu thương đến chúng em. Chúng em kính chúc cô chú luôn mạnh khỏe, bình an và có thật nhiều niềm vui!','đã cùng chúng em viết nên một mùa xuân thật đẹp. Những món quà và tình yêu thương của cô chú sẽ luôn là kỷ niệm ấm áp trong lòng chúng em.','đã mang đến những chiếc áo ấm, những nụ cười và thật nhiều yêu thương. Chúng em chúc cô chú một mùa xuân an vui, hạnh phúc!'];let suggestionIndex=0;
$('suggest').addEventListener('click',()=>{$('message').value=suggestions[++suggestionIndex%suggestions.length];update();});
$('card-form').addEventListener('submit',event=>event.preventDefault());
$('download').addEventListener('click',async()=>{if(!$('card-form').reportValidity())return;try{await imageReady;await artworkReady;await document.fonts.ready;if(!cardBackground||!schoolLogo||!cardImage)throw new Error('Assets unavailable');drawCard();const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw new Error('empty');const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='thiep-ve-tay-xuan-yeu-thuong.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);$('studio-status').textContent='Thiệp đã sẵn sàng! Nếu dùng điện thoại, hãy xem trong mục Tệp đã tải về.';}catch{$('studio-status').textContent='Chưa tải được thiệp. Vui lòng thử lại.';}});
update();randomPhoto();document.fonts.ready.then(drawCard);
