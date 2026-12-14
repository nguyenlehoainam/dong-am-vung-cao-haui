(() => {
  'use strict';
  const albums = JOURNEY_ALBUMS.filter(album => album.photos.length).sort((a,b) => a.year.localeCompare(b.year));
  const get = id => document.getElementById(id);
  const tabs=get('journey-years'), panel=get('journey-panel'), summary=get('journey-summary');
  const book=get('album-book'), left=get('album-left'), right=get('album-right'), sheet=get('album-turn-sheet');
  const open=get('journey-open'), fold=get('album-fold'), controls=get('album-controls');
  const previousPage=get('album-previous'), nextPage=get('album-next'), pageCount=get('album-page-count');
  const viewer=get('journey-viewer'), fullImage=get('journey-full-image'), loading=get('journey-loading');
  const previousImage=get('journey-previous'), nextImage=get('journey-next');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let selected=albums.at(-1), spread=0, opened=false, busy=false, transition=0, activeImage=0, opener=null, turnAnimation=null;
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,reducedMotion.matches?0:ms));
  const painted=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));

  function updateControls() {
    previousPage.disabled=busy||spread===0;
    nextPage.disabled=busy||spread>=Math.ceil(selected.photos.length/2)-1;
    fold.disabled=busy;
    open.setAttribute('aria-expanded',String(opened));
    book.setAttribute('aria-busy',String(busy));
    open.inert=opened;
    left.inert=right.inert=!opened||busy;
    controls.hidden=fold.hidden=!opened;
    const first=spread*2+1,last=Math.min(first+1,selected.photos.length);
    pageCount.textContent=`Ảnh ${first===last?first:first+'–'+last} / ${selected.photos.length}`;
  }

  function fillLeaf(leaf,index) {
    const photo=selected.photos[index], button=leaf.querySelector('.album-photo'), image=button.querySelector('img');
    leaf.querySelector('.album-page-heading').textContent=`Xuân yêu thương ${selected.year}`;
    leaf.querySelector('.album-empty').hidden=!!photo;
    button.hidden=!photo;
    leaf.querySelector('.album-photo-caption').hidden=!photo;
    leaf.querySelector('.album-photo-number').hidden=!photo;
    if(!photo) { image.removeAttribute('src'); return; }
    image.src=photo.thumb;image.alt=photo.alt;image.width=photo.thumbWidth;image.height=photo.thumbHeight;
    button.setAttribute('aria-label',`Xem ảnh năm ${selected.year}: ${photo.alt}`);
    button.dataset.index=String(index);
    leaf.querySelector('.album-photo-caption').textContent=photo.alt;
    leaf.querySelector('.album-photo-number').textContent=String(index+1).padStart(2,'0');
  }

  function renderSpread() { fillLeaf(left,spread*2);fillLeaf(right,spread*2+1);updateControls(); }
  function markYear(album) {
    for(const tab of tabs.children){const active=tab.dataset.year===album.year;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;}
    panel.setAttribute('aria-labelledby',`journey-year-${album.year}`);
  }

  async function selectYear(album) {
    const token=++transition;
    turnAnimation?.cancel();sheet.hidden=true;
    const wasOpen=opened||busy;
    busy=true;opened=false;book.classList.remove('is-open');updateControls();markYear(album);
    summary.textContent=`Đang mở cuốn album năm ${album.year}…`;
    if(wasOpen) await wait(820);
    if(token!==transition)return;
    selected=album;spread=0;
    get('album-cover-year').textContent=album.year;
    open.setAttribute('aria-label',`Mở album Xuân yêu thương ${album.year}`);
    renderSpread();await painted();
    if(token!==transition)return;
    opened=true;book.classList.add('is-open');updateControls();
    await wait(820);
    if(token!==transition)return;
    busy=false;updateControls();summary.textContent=`Xuân yêu thương ${selected.year} · ${selected.photos.length} ảnh`;
  }

  async function closeBook() {
    const token=++transition;
    turnAnimation?.cancel();sheet.hidden=true;busy=true;opened=false;book.classList.remove('is-open');updateControls();
    summary.textContent=`Album năm ${selected.year}. Chọn một năm hoặc chạm bìa để mở lại.`;
    await wait(820);
    if(token!==transition)return;
    busy=false;updateControls();open.focus();
  }

  function makeFace(photo,back) {
    const face=document.createElement('div');face.className='album-turn-face'+(back?' is-back':'');
    const label=document.createElement('span');label.className='album-page-heading';label.textContent=`Xuân yêu thương ${selected.year}`;
    face.append(label);
    if(photo){const img=document.createElement('img');img.src=photo.thumb;img.alt='';const caption=document.createElement('p');caption.textContent=photo.alt;face.append(img,caption);}
    return face;
  }

  async function turnPage(direction) {
    const target=spread+direction;
    if(!opened||busy||target<0||target>=Math.ceil(selected.photos.length/2))return;
    const token=++transition;busy=true;updateControls();
    if(reducedMotion.matches){spread=target;busy=false;renderSpread();return;}
    const forward=direction>0;
    const departing=selected.photos[spread*2+(forward?1:0)];
    const arriving=selected.photos[target*2+(forward?0:1)];
    sheet.replaceChildren(makeFace(departing,false),makeFace(arriving,true));
    sheet.dataset.direction=forward?'next':'previous';sheet.hidden=false;
    fillLeaf(forward?right:left,target*2+(forward?1:0));
    turnAnimation=sheet.animate([{transform:'rotateY(0deg)'},{transform:`rotateY(${forward?-180:180}deg)`}],{duration:680,easing:'cubic-bezier(.22,.7,.25,1)',fill:'forwards'});
    try {await turnAnimation.finished;}catch{return;}
    if(token!==transition)return;
    spread=target;renderSpread();sheet.hidden=true;turnAnimation.cancel();turnAnimation=null;busy=false;updateControls();
  }

  function showImage(index) {
    activeImage=(index+selected.photos.length)%selected.photos.length;
    const photo=selected.photos[activeImage];
    get('journey-counter').textContent=`${activeImage+1} / ${selected.photos.length}`;
    get('journey-caption').textContent=`${photo.alt} · ${selected.year}`;
    loading.hidden=false;loading.textContent='Đang tải ảnh…';fullImage.setAttribute('aria-busy','true');
    fullImage.alt=`${photo.alt}, năm ${selected.year}`;
    fullImage.onload=()=>{loading.hidden=true;fullImage.setAttribute('aria-busy','false');};
    fullImage.onerror=()=>{loading.textContent='Ảnh chưa tải được. Anh chị có thể bấm Tải lại ảnh để thử lại.';fullImage.setAttribute('aria-busy','false');};
    fullImage.src=photo.src;previousImage.disabled=nextImage.disabled=selected.photos.length<2;
  }

  for(const leaf of [left,right])leaf.querySelector('.album-photo').addEventListener('click',event=>{
    opener=event.currentTarget;get('journey-viewer-title').textContent=`Kỷ niệm năm ${selected.year}`;showImage(Number(opener.dataset.index));viewer.showModal();
  });
  for(const [index,album] of albums.entries()){
    const tab=document.createElement('button');tab.type='button';tab.className='journey-year';tab.id=`journey-year-${album.year}`;tab.dataset.year=album.year;
    tab.setAttribute('role','tab');tab.setAttribute('aria-controls','journey-panel');
    const year=document.createElement('span');year.textContent=album.year;const total=document.createElement('small');total.textContent=`${album.photos.length} ảnh`;
    tab.append(year,total);tab.addEventListener('click',()=>selectYear(album));
    tab.addEventListener('keydown',event=>{let target;if(event.key==='ArrowRight')target=(index+1)%albums.length;if(event.key==='ArrowLeft')target=(index-1+albums.length)%albums.length;if(event.key==='Home')target=0;if(event.key==='End')target=albums.length-1;if(target===undefined)return;event.preventDefault();selectYear(albums[target]);tabs.children[target].focus();});
    tabs.append(tab);
  }
  open.addEventListener('click',()=>selectYear(selected));fold.addEventListener('click',closeBook);
  previousPage.addEventListener('click',()=>turnPage(-1));nextPage.addEventListener('click',()=>turnPage(1));
  get('album-scene').addEventListener('keydown',event=>{if(!opened||!['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();turnPage(event.key==='ArrowRight'?1:-1);});
  get('journey-close').addEventListener('click',()=>viewer.close());
  previousImage.addEventListener('click',()=>showImage(activeImage-1));nextImage.addEventListener('click',()=>showImage(activeImage+1));
  viewer.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();showImage(activeImage+(event.key==='ArrowRight'?1:-1));}});
  viewer.addEventListener('click',event=>{if(event.target!==viewer)return;const rect=viewer.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)viewer.close();});
  viewer.addEventListener('close',()=>{if(opener?.isConnected)opener.focus();});
  if(selected){get('album-cover-year').textContent=selected.year;open.setAttribute('aria-label',`Mở album Xuân yêu thương ${selected.year}`);markYear(selected);renderSpread();}
  else summary.textContent='Bộ ảnh hành trình đang được cập nhật.';
})();
