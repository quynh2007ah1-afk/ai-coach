
'use strict';
// Bản minh họa học thuật: xử lý ảnh cơ bản hoàn toàn phía trình duyệt, không có dịch vụ AI y khoa.
const OFFICIAL = {
  nourish: 'https://hadalabo.com.vn/danh-muc/dong-san-pham/advanced-nourish/',
  acne: 'https://hadalabo.com.vn/danh-muc/dong-san-pham/acne-care/',
  perfect: 'https://hadalabo.com.vn/danh-muc/dong-san-pham/perfect-white/',
  care: 'https://hadalabo.com.vn/san-pham/',
  full: 'https://hadalabo.com.vn/danh-muc/chu-trinh-duong-da/'
};
const catalog = {
  cleanser_ha: {name:'ADVANCED NOURISH Hyaluronic Acid Cleanser',sub:'Kem rửa mặt dưỡng ẩm · 80g',desc:'Làm sạch bụi bẩn và bã nhờn, là bước mở đầu của chu trình.',role:'Làm sạch',tone:'sky',form:'tube',url:'https://hadalabo.com.vn/san-pham/kem-rua-mat-duong-am-toi-uu-hada-labo-advanced-nourish/'},
  cleanser_sensitive: {name:'ADVANCED NOURISH For Sensitive Skin Cleanser',sub:'Gel rửa mặt cho da nhạy cảm · 80g',desc:'Lựa chọn làm sạch dịu nhẹ để tham khảo khi da dễ nhạy cảm.',role:'Làm sạch dịu nhẹ',tone:'sky',form:'tube',url:OFFICIAL.nourish},
  cleanser_acne: {name:'ACNE CARE Calming Cleanser',sub:'Kem rửa mặt cho da mụn, nhạy cảm · 80g',desc:'Dòng làm sạch dành cho nhu cầu chăm sóc da dầu mụn.',role:'Làm sạch',tone:'green',form:'tube',url:'https://hadalabo.com.vn/san-pham/kem-rua-mat-cho-da-mun-nhay-cam/'},
  cleanser_white: {name:'PERFECT WHITE Tranexamic Acid Cleanser',sub:'Kem rửa mặt dưỡng sáng · 80g',desc:'Sản phẩm làm sạch thuộc dòng dưỡng sáng Perfect White.',role:'Làm sạch',tone:'lilac',form:'tube',url:OFFICIAL.perfect},
  lotion_dry: {name:'ADVANCED NOURISH Hyaluronic Acid Lotion (Normal to Dry Skin)',sub:'Nước dưỡng ẩm cho da thường / da khô',desc:'Bổ sung bước nước dưỡng ẩm, phù hợp với nhu cầu cấp ẩm.',role:'Nước dưỡng',tone:'sky',form:'tall',url:OFFICIAL.nourish},
  lotion_oily: {name:'ADVANCED NOURISH Hyaluronic Acid Lotion (Oily Skin)',sub:'Nước dưỡng ẩm cho da dầu',desc:'Phiên bản nước dưỡng ẩm được phân loại dành cho da dầu.',role:'Nước dưỡng',tone:'sky',form:'tall',url:OFFICIAL.nourish},
  lotion_acne: {name:'ACNE CARE Calming Lotion',sub:'Nước dưỡng cho da mụn / nhạy cảm',desc:'Sản phẩm thuộc nhóm chăm sóc da dầu mụn, nhạy cảm.',role:'Nước dưỡng',tone:'green',form:'tall',url:'https://hadalabo.com.vn/san-pham/nuoc-duong-am-cho-da-mun-nhay-cam/'},
  lotion_white: {name:'PERFECT WHITE Tranexamic Acid Lotion',sub:'Nước dưỡng sáng · 170ml',desc:'Một lựa chọn nước dưỡng khi quan tâm đến dưỡng sáng.',role:'Nước dưỡng',tone:'lilac',form:'tall',url:OFFICIAL.perfect},
  cream_ha: {name:'ADVANCED NOURISH Hyaluronic Acid Cream',sub:'Kem dưỡng ẩm · 50g',desc:'Bước kem dưỡng giúp duy trì chu trình cấp ẩm.',role:'Kem dưỡng',tone:'sky',form:'short',url:'https://hadalabo.com.vn/san-pham/kem-duong-am-toi-uu-hada-labo-advanced-nourish-hyaluron-cream/'},
  cream_acne: {name:'ACNE CARE Calming Gel Cream',sub:'Gel dưỡng ẩm cho da mụn, nhạy cảm · 50g',desc:'Dạng gel dưỡng trong nhóm sản phẩm chăm sóc da mụn.',role:'Gel dưỡng',tone:'green',form:'short',url:OFFICIAL.acne},
  cream_white: {name:'PERFECT WHITE Tranexamic Acid Gel Cream',sub:'Gel dưỡng trắng · 50g',desc:'Gel dưỡng thuộc dòng Perfect White, ưu tiên nhu cầu dưỡng sáng.',role:'Gel dưỡng',tone:'lilac',form:'short',url:OFFICIAL.perfect},
  serum_ha: {name:'ADVANCED NOURISH Hyaluronic Acid Serum',sub:'Serum dưỡng ẩm · 30ml',desc:'Bước bổ sung có thể cân nhắc khi muốn dưỡng ẩm chuyên sâu.',role:'Serum bổ sung',tone:'sky',form:'tall',url:OFFICIAL.nourish},
  serum_acne: {name:'ACNE CARE Calming Serum',sub:'Serum dưỡng ẩm da mụn, nhạy cảm · 30ml',desc:'Lựa chọn bổ sung thuộc dòng Acne Care.',role:'Serum bổ sung',tone:'green',form:'tall',url:OFFICIAL.acne},
  serum_white: {name:'PERFECT WHITE Tranexamic Acid Serum',sub:'Serum dưỡng trắng · 30ml',desc:'Tinh chất thuộc dòng Perfect White cho nhu cầu dưỡng sáng.',role:'Serum bổ sung',tone:'lilac',form:'tall',url:OFFICIAL.perfect}
};

// Giá dưới đây là GIÁ GIẢ ĐỊNH phục vụ bài marketing, không phải giá bán của Hada Labo.
const demoPrices={cleanser_ha:85000,cleanser_sensitive:99000,cleanser_acne:99000,cleanser_white:99000,lotion_dry:175000,lotion_oily:175000,lotion_acne:189000,lotion_white:189000,cream_ha:169000,cream_acne:179000,cream_white:179000,serum_ha:219000,serum_acne:229000,serum_white:239000};
for(const [id,p] of Object.entries(catalog)){p.price=demoPrices[id]||0;p.group=id.split('_')[0];}
catalog.cleanser_ha.image='assets/cleanser_ha.webp';
catalog.lotion_dry.image='assets/lotion_dry.webp';

// Ảnh bao bì cụ thể: liên kết hình ảnh sản phẩm từ Rohto/nhà bán lẻ tại Việt Nam; kiểm tra phiên bản trước khi sử dụng.
catalog.cleanser_ha.image="https://cdn.tgdd.vn/Products/Images/2504/165156/bhx/kem-rua-mat-hada-labo-duong-am-sau-80g-202307011328526392.jpg";
catalog.lotion_dry.image="https://shop.rohto.com.vn/media/catalog/product/a/n/an_lotion_product_info_dry_170_h1.jpg?canvas=700%3A700&fit=bounds&height=700&optimize=medium&width=700";
catalog.lotion_oily.image="https://shop.rohto.com.vn/media/catalog/product/a/n/an_lotion_product_info_oily_170_h1.jpg?canvas=700%3A700&fit=bounds&height=700&optimize=medium&width=700";
catalog.lotion_acne.image="https://rohto.com.vn/images/2026/nuoc-duong-am-cho-da-mun-nhay-cam-hada-labo-acne-care-calming-lotion-0426-1.jpg";
catalog.lotion_white.image="https://www.lottemart.vn/media/catalog/product/cache/0x0/8/9/8935006544819-1.jpg.webp";
catalog.serum_acne.image="https://rohto.com.vn/images/2025/serum-duong-am-cho-da-mun-nhay-cam-hada-labo-acne-care-calming-serum-0925.jpg";
catalog.serum_white.image="https://medias.watsons.vn/publishing/WTCVN-BP_213931-front-zoom.jpg?version=1759160457";
catalog.cream_ha.image="https://down-vn.img.susercontent.com/file/51b9cd79067c92bfff3b871cc43829b5";
// Ảnh bổ sung cho các mã sản phẩm có bao bì riêng.
catalog.cleanser_white.image="https://down-vn.img.susercontent.com/file/vn-11134201-23030-02dosgbx1wovf3";
catalog.cleanser_sensitive.image="https://rohto.com.vn/images/2025/gel-rua-mat-duong-am-cho-da-nhay-cam-hada-labo-advanced-nourish-for-sensitive-skin-cleaner-80g-1.jpg";
catalog.cleanser_acne.image="https://bizweb.dktcdn.net/thumb/1024x1024/100/453/519/products/1-1-11zon-a66f42e5-5ba5-43fb-98c7-c73a548ab6d6.jpg?v=1745814094773";
catalog.cream_acne.image="https://medias.watsons.vn/publishing/WTCVN-215197-back-zoom.jpg?version=1721841607";
catalog.cream_white.image="https://www.lottemart.vn/media/catalog/product/cache/0x0/8/9/8935006544826-1.jpg.webp";
catalog.serum_ha.image="https://salt.tikicdn.com/ts/product/20/0d/41/8b5ec2ceb320c3c177468eab02768ffb.jpg";
catalog.micellar_hydrating={name:'MICELLAR WATER Hydrating',sub:'Nước tẩy trang dưỡng ẩm · 240ml',desc:'Nước tẩy trang dành cho nhu cầu làm sạch, tham khảo dùng trước bước rửa mặt.',role:'Làm sạch',tone:'sky',form:'tall',group:'cleanser',price:129000,image:'assets/micellar.webp',url:'https://hadalabo.com.vn/danh-muc/chu-trinh-duong-da/tay-trang/'};
const bundled={starter:['cleanser_ha','lotion_dry','cream_ha'],glow:['cleanser_white','lotion_white','cream_white']};
const vnd=n=>new Intl.NumberFormat('vi-VN',{style:'currency',currency:'VND',maximumFractionDigits:0}).format(n||0);
const state = {step:1, mode:'camera', stream:null, hasPhoto:false, imageInfo:null, selections:null, routine:null, routineTime:'morning', usingObjectUrl:null, sideImages:{left:null,right:null}, aiReport:null};
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const video=$('#camera-video'), canvas=$('#photo-canvas'), ctx=canvas.getContext('2d',{willReadFrequently:true}), surface=$('#camera-surface');

function stepTo(n){
  state.step=n;
  $('#step-photo').hidden=n!==1;
  $('#step-quiz').hidden=n!==2;
  $('#step-results').hidden=n!==3;
  $$('.progress-list li').forEach(li=>{const v=Number(li.dataset.sideStep);li.classList.toggle('active',v===n);li.classList.toggle('done',v<n);});
  $('#aside-step-label').textContent=`Bước ${n} / 3`;
  $('#aside-step-percent').textContent=`${Math.round(n/3*100)}%`;
  $('#aside-bar').style.width=`${n/3*100}%`;
  if(n!==1)stopCamera();
  const anchor=$('#coach'); if(anchor && window.scrollY>anchor.offsetTop+200)anchor.scrollIntoView({behavior:'smooth',block:'start'});
}
function msg(m){$('#camera-message').textContent=m;}
function stopCamera(){
  if(state.stream){state.stream.getTracks().forEach(t=>t.stop());state.stream=null;}
  video.srcObject=null;
  video.hidden=true;
  surface.classList.remove('camera-live');
  $('#take-photo').hidden=true;
}
function setMode(mode){
  state.mode=mode;
  $$('.mode-button').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));
  stopCamera();
  $('#start-camera').hidden=mode!=='camera';
  $('#select-upload').hidden=mode!=='upload';
  if(!state.hasPhoto){$('#camera-empty').hidden=false;canvas.hidden=true;surface.classList.remove('has-photo');}
  msg(mode==='camera'?'Camera yêu cầu HTTPS hoặc localhost.':'Chọn ảnh rõ mặt từ thiết bị của bạn.');
}
function requireConsent(){if(!$('#photo-consent').checked){msg('Hãy tích chọn đồng ý xử lý ảnh trên thiết bị trước khi sử dụng.');$('#photo-consent').focus();return false;}return true;}
async function startCamera(){
  if(!requireConsent())return;
  if(!navigator.mediaDevices?.getUserMedia){msg('Trình duyệt không hỗ trợ camera hoặc trang không mở bằng HTTPS/localhost. Hãy chuyển sang tải ảnh.');return;}
  $('#start-camera').disabled=true;msg('Đang xin quyền truy cập camera…');
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:1280},height:{ideal:960}}});
    state.stream=stream;
    video.srcObject=stream;await video.play();
    $('#camera-empty').hidden=true;canvas.hidden=true;video.hidden=false;
    surface.classList.add('camera-live');surface.classList.remove('has-photo');
    $('#start-camera').hidden=true;$('#take-photo').hidden=false;$('#retry-photo').hidden=true;
    msg('Đưa mặt vào giữa khung và nhấn “Chụp ảnh”.');
  }catch(e){msg(e.name==='NotAllowedError'?'Bạn chưa cấp quyền camera. Hãy bật quyền camera hoặc tải ảnh.':'Không thể mở camera. Bạn có thể dùng chức năng tải ảnh.');}
  finally{$('#start-camera').disabled=false;}
}
function cropToSquare(source,w,h,mirror=false){
  const s=Math.min(w,h),sx=(w-s)/2,sy=(h-s)/2;
  canvas.width=460;canvas.height=460;
  ctx.save();if(mirror){ctx.translate(canvas.width,0);ctx.scale(-1,1);}ctx.drawImage(source,sx,sy,s,s,0,0,canvas.width,canvas.height);ctx.restore();
}
function takePhoto(){
  if(!video.videoWidth)return msg('Camera chưa sẵn sàng. Vui lòng thử lại.');
  cropToSquare(video,video.videoWidth,video.videoHeight,true);
  stopCamera();showPhoto();
}
function loadUpload(file){
  if(!requireConsent())return;
  if(!file)return;
  if(!file.type.startsWith('image/'))return msg('Tệp này không phải hình ảnh. Hãy chọn JPG, PNG hoặc định dạng ảnh được hỗ trợ.');
  if(file.size>16*1024*1024)return msg('Ảnh vượt quá 16 MB; hãy chọn ảnh nhỏ hơn.');
  const objectUrl=URL.createObjectURL(file); const img=new Image();
  img.onload=()=>{cropToSquare(img,img.naturalWidth,img.naturalHeight);URL.revokeObjectURL(objectUrl);showPhoto();};
  img.onerror=()=>{URL.revokeObjectURL(objectUrl);msg('Không mở được ảnh. Vui lòng thử ảnh JPG hoặc PNG khác.');};
  img.src=objectUrl;
}
async function fileToCompressedDataUrl(file){
  if(!file||!file.type.startsWith('image/'))throw Error('Tệp không phải ảnh hợp lệ.');
  if(file.size>12*1024*1024)throw Error('Mỗi ảnh phải nhỏ hơn 12 MB.');
  const url=URL.createObjectURL(file);
  try{const img=await new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=url;});
    const max=1000,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
    const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.78);
  }finally{URL.revokeObjectURL(url);}
}
async function setSideImage(which,file){
  if(!file)return;
  if(!requireConsent())return;
  const status=$('#'+which+'-status');status.textContent='Đang xử lý ảnh…';
  try{state.sideImages[which]=await fileToCompressedDataUrl(file);status.textContent='✓ Đã chọn ảnh';}
  catch(e){state.sideImages[which]=null;status.textContent=e.message;}
}
function frontImageData(){return canvas.toDataURL('image/jpeg',.82);}
function aiStatus(message,kind=''){return `<div class="ai-status ${kind}">${esc(message)}</div>`;}
function renderAIReport(r){
 if(!r)return aiStatus('Chưa có báo cáo AI. Hãy tải đủ 3 góc ảnh và thử phân tích lại.');
 const k=r.summary||{};const zones=Array.isArray(r.zones)?r.zones:[];const acne=r.acne||{};const pigmentation=r.pigmentation||{};
 const lesionTotal=Number(acne.total_estimate)||0;
 return `<section class="ai-report"><h4>✦ Báo cáo phân tích hình ảnh AI</h4>${aiStatus(`Độ tin cậy tổng thể: ${r.confidence||'Trung bình'}. Số lượng tổn thương là ước tính quan sát, không phải kết quả chẩn đoán.`, 'ok')}<div class="ai-summary-grid"><div class="ai-kpi"><b>${esc(k.skin_type||'Chưa rõ')}</b><span>Loại da quan sát kết hợp khảo sát</span></div><div class="ai-kpi"><b>${lesionTotal}</b><span>Tổn thương mụn ước tính</span></div><div class="ai-kpi"><b>${esc(pigmentation.level||'Chưa rõ')}</b><span>Dấu hiệu sắc tố nhìn thấy</span></div></div><h4>Phân tích từng vùng da</h4><div class="ai-zone-grid">${zones.map(z=>`<article class="ai-zone"><b>${esc(z.zone||'Vùng da')}</b><span class="ai-tag">${esc(z.severity||'Chưa rõ')}</span><p>${esc(z.findings||'Không có mô tả')}</p>${(z.tags||[]).map(t=>`<span class="ai-tag">${esc(t)}</span>`).join('')}</article>`).join('')}</div><h4 style="margin-top:16px">Phân tích mụn</h4><div class="ai-zone-grid">${Object.entries(acne.types||{}).map(([name,v])=>`<article class="ai-zone"><b>${esc(name)}</b><p>Ước tính: <strong>${Number(v.count_estimate)||0}</strong> · ${esc(v.severity||'Chưa rõ')}</p><p>${esc(v.note||'')}</p></article>`).join('')||'<p>Chưa đủ dữ liệu để phân loại tổn thương.</p>'}</div><p><b>Vùng phân bố:</b> ${esc((acne.distribution||[]).join(', ')||'Chưa xác định')}</p><h4>Sắc tố, thâm sạm và khô</h4><p>${esc(pigmentation.description||'Chưa ghi nhận mô tả sắc tố.')}</p><p>${esc(r.dryness?.description||'Chưa ghi nhận dấu hiệu khô rõ.')}</p><p><b>Giới hạn:</b> ${esc(r.limitations||'Kết quả chỉ mô tả dấu hiệu nhìn thấy trên ảnh.')}</p></section>`;
}
// Bộ nhận diện khuôn mặt chạy trong trình duyệt: Native FaceDetector hoặc MediaPipe (CDN miễn phí).
// Nhận diện khuôn mặt cục bộ chỉ dùng để kiểm tra khung ảnh; phân tích chi tiết gửi qua Netlify Function khi có đồng ý.
let mpDetector=null,mpPromise=null;
async function detectFaceBox(){
  try{
    if('FaceDetector' in window){
      const faces=await new FaceDetector({fastMode:false,maxDetectedFaces:2}).detect(canvas);
      if(faces.length===1){const b=faces[0].boundingBox;return {x:b.x,y:b.y,width:b.width,height:b.height,engine:'Trình duyệt'};}
      if(faces.length>1)return {error:'multiple'};
    }
  }catch(_){/* API không được hỗ trợ đầy đủ */}
  try{
    if(!mpPromise)mpPromise=new Promise((resolve,reject)=>{
      if(window.FaceDetection)return resolve(window.FaceDetection);
      const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/@mediapipe/face_detection@0.4/face_detection.js';sc.async=true;
      sc.onload=()=>window.FaceDetection?resolve(window.FaceDetection):reject(Error('missing'));
      sc.onerror=()=>reject(Error('offline'));document.head.append(sc);
      setTimeout(()=>reject(Error('timeout')),8000);
    });
    let FaceDetection;
    try {FaceDetection=await mpPromise;} catch(e){mpPromise=null;throw e;}
    if(!mpDetector){
      mpDetector=new FaceDetection({locateFile:file=>`https://cdn.jsdelivr.net/npm/@mediapipe/face_detection@0.4/${file}`});
      mpDetector.setOptions({model:'short',minDetectionConfidence:0.65});
    }
    const result=await new Promise(async(resolve,reject)=>{
      const to=setTimeout(()=>reject(Error('model timeout')),9000);
      mpDetector.onResults(res=>{clearTimeout(to);resolve(res)});
      try{await mpDetector.send({image:canvas});}catch(e){clearTimeout(to);reject(e)}
    });
    if(result.detections?.length>1)return {error:'multiple'};
    if(result.detections?.length===1){
      const r=result.detections[0].boundingBox;
      return {x:(r.xCenter-r.width/2)*canvas.width,y:(r.yCenter-r.height/2)*canvas.height,width:r.width*canvas.width,height:r.height*canvas.height,engine:'MediaPipe'};
    }
  }catch(_){/* không có Internet để tải model hoặc máy không hỗ trợ */}
  return null;
}
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function skinLabel(value,lo,hi){return value>=hi?'Nổi bật':value>=lo?'Có dấu hiệu':'Ít nổi bật'}
function zoneStats(pixels,zone,face){
  const {width:w,height:h}=pixels;const data=pixels.data;
  const xs=clamp(Math.floor(face.x+zone[0]*face.width),0,w-1),xe=clamp(Math.ceil(face.x+zone[2]*face.width),0,w-1);
  const ys=clamp(Math.floor(face.y+zone[1]*face.height),0,h-1),ye=clamp(Math.ceil(face.y+zone[3]*face.height),0,h-1);
  let n=0,sumY=0,sumY2=0,sumRed=0,sumShine=0,edge=0,edgeN=0,sumDark=0;
  for(let y=ys+2;y<ye-2;y+=2)for(let x=xs+2;x<xe-2;x+=2){
    const j=(y*w+x)*4,r=data[j],g=data[j+1],b=data[j+2];
    const Y=.2126*r+.7152*g+.0722*b;
    if(Y<40||Y>247)continue;
    n++;sumY+=Y;sumY2+=Y*Y;
    // Redness is relative to the local RGB balance; not a measure of inflammation.
    sumRed+=clamp((r-g)*.65+(r-b)*.35,0,100);
    if(Y>205&&Math.max(r,g,b)-Math.min(r,g,b)<35)sumShine++;
    if(Y<105)sumDark++;
    const k=(y*w+x+2)*4;
    const Yn=.2126*data[k]+.7152*data[k+1]+.0722*data[k+2];
    edge+=Math.abs(Y-Yn);edgeN++;
  }
  if(n<80)return null;
  const mean=sumY/n;
  return {n,brightness:mean,variation:Math.sqrt(Math.max(0,sumY2/n-mean*mean)),redness:sumRed/n,shine:sumShine/n,shadow:sumDark/n,edge:edgeN?edge/edgeN:0};
}
function signal(title,status,desc){return {title,status,desc}}
function renderSkinCards(info){
 if(!info?.detected)return `<div class="scan-not-detected"><b>Ảnh chưa đủ điều kiện phân tích</b><p>${esc(info?.reason||'Không nhận diện được khuôn mặt.')}</p><p>Không có chỉ số nào được suy đoán từ vùng giữa ảnh. Kết quả phân loại da bên dưới sẽ dựa trên câu trả lời của bạn.</p></div>`;
 return `<p><b>${info.estimated?'Phân tích ảnh ở chế độ dự phòng, KHÔNG xác thực khuôn mặt':'Đã nhận diện mặt bằng '+esc(info.engine)}</b> · ${esc(info.light)} · ${esc(info.sharp)}</p><p class="scan-areas">${info.estimated?'Các vùng lấy mẫu chỉ là vị trí ước lượng ở giữa ảnh, không xác nhận trán, má, mũi hay cằm. Hãy chụp lại để nhận diện tự động.':'Vùng quan sát: trán, má trái, má phải, mũi và cằm. Viền xanh trên ảnh đánh dấu vùng lấy mẫu.'}</p><div class="skin-signal-grid">${info.signals.map(v=>`<div class="skin-signal"><b>${esc(v.title)}</b><span class="skin-state">${esc(v.status)}</span><p>${esc(v.desc)}</p></div>`).join('')}</div><p class="skin-explain">${esc(info.note)}</p>`;
}
function annotateZones(face,zones){
 ctx.save();ctx.strokeStyle='#52ebfd';ctx.lineWidth=2;ctx.setLineDash([6,5]);
 for(const z of Object.values(zones)){const [x1,y1,x2,y2]=z;ctx.strokeRect(face.x+face.width*x1,face.y+face.height*y1,face.width*(x2-x1),face.height*(y2-y1));}
 ctx.restore();
}
async function showPhoto(){
 state.hasPhoto=true;canvas.hidden=false;video.hidden=true;$('#camera-empty').hidden=true;surface.classList.add('has-photo');
 $('#continue-photo').disabled=false;$('#retry-photo').hidden=false;$('#start-camera').hidden=true;$('#take-photo').hidden=true;$('#select-upload').hidden=true;
 const panel=$('#photo-metrics');panel.hidden=false;panel.innerHTML='<b>✓ Ảnh chính diện đã sẵn sàng</b><p>Chọn thêm ảnh nghiêng trái và nghiêng phải bên dưới để hoàn tất bộ 3 góc. AI sẽ phân tích sau khi bạn trả lời 5 câu hỏi.</p>';
 msg('Đã nhận ảnh chính diện. Hãy bổ sung hai ảnh nghiêng.');
}
async function analyzeImage(){
 const pixels=ctx.getImageData(0,0,canvas.width,canvas.height),w=canvas.width,h=canvas.height;
 const fd=await detectFaceBox();
 if(fd?.error==='multiple')return {detected:false,reason:'Có nhiều khuôn mặt. Vui lòng dùng ảnh một người.',signals:[]};
 // Không lấy mẫu vùng giữa ảnh khi không phát hiện được khuôn mặt.
 if(!fd)return {detected:false,reason:'Chưa nhận diện được khuôn mặt trong ảnh. Không tạo chỉ số sắc đỏ, bóng dầu hoặc kết cấu từ vùng ảnh ước lượng. Hãy chụp lại chính diện, đủ sáng hoặc tiếp tục khảo sát 5 câu hỏi.',signals:[]};
 const estimated=false;
 const box=fd;
 const face={x:clamp(box.x,0,w-1),y:clamp(box.y,0,h-1),width:clamp(box.width,1,w-box.x),height:clamp(box.height,1,h-box.y)};
 if(face.width<125||face.height<125)return{detected:false,reason:'Khuôn mặt quá nhỏ để quan sát. Hãy chụp gần hơn.',signals:[]};
 // ROIs are approximate. Each is away from eyes, lips and most hairline; results are optical features, not diagnoses.
 const zones={tran:[.30,.15,.70,.30],maTrai:[.14,.49,.37,.67],maPhai:[.63,.49,.86,.67],mui:[.43,.41,.57,.68],cam:[.36,.76,.64,.88]};
 const stats=Object.fromEntries(Object.entries(zones).map(([k,v])=>[k,zoneStats(pixels,v,face)]));
 const sample=Object.values(stats).filter(Boolean);
 if(sample.length<3)return{detected:false,reason:'Không đủ vùng ảnh hợp lệ để đánh giá. Hãy chụp lại với ánh sáng đều.',signals:[]};
 const mean=(arr,key)=>arr.reduce((a,x)=>a+x[key],0)/arr.length;
 const y=mean(sample,'brightness'),edge=mean(sample,'edge');
 const light=y<90?'Ảnh thiếu sáng':y>213?'Ảnh quá sáng':'Ánh sáng chấp nhận được';
 const sharp=edge<2.3?'Ảnh hơi mờ':'Có chi tiết bề mặt';
 const usable=y>=90&&y<=213&&edge>=2.3;
 const cheeks=[stats.maTrai,stats.maPhai].filter(Boolean);
 const redness=mean(cheeks.length?cheeks:sample,'redness');
 const diff=Math.abs((stats.maTrai||sample[0]).brightness-(stats.maPhai||sample[0]).brightness);
 const variation=mean(sample,'variation');
 const shine=(stats.mui||sample[0]).shine;
 const texture=mean(cheeks.length?cheeks:sample,'edge');
 const signals=[];
 if(!usable){
  signals.push(signal('Chất lượng ảnh','Chụp lại', 'Ánh sáng hoặc độ nét chưa đủ để đánh giá đặc trưng hình ảnh ổn định.'));
 }else{
  signals.push(signal('Sắc đỏ vùng má',skinLabel(redness,19,28),`Mức sắc đỏ tương đối trong ảnh: ${redness.toFixed(1)} (đơn vị ảnh). Có thể do ánh sáng, trang điểm hoặc màu da tự nhiên; không khẳng định viêm hay mụn.`));
  signals.push(signal('Sắc độ / vùng tối',skinLabel(Math.max(diff,variation*.55),16,31),`Sự khác biệt màu và ánh sáng giữa các vùng có thể gợi ý khu vực kém đồng đều; không đủ để kết luận thâm hoặc nám.`));
  signals.push(signal('Vùng bóng sáng ở mũi',skinLabel(shine*100,5,13),`Tỷ lệ điểm sáng phản chiếu khoảng ${(shine*100).toFixed(0)}% ở vùng mũi; có thể do đèn, mỹ phẩm hoặc dầu trên da.`));
  signals.push(signal('Chi tiết bề mặt vùng má',skinLabel(texture,5.5,10),`Độ biến thiên cục bộ của ảnh: ${texture.toFixed(1)}. Không thể đếm mụn hay đo lỗ chân lông đáng tin cậy từ chỉ số này.`));
 }
 signals.push(signal('Mụn / nốt nhỏ','Chưa xác định','Bộ xử lý miễn phí này không có mô hình nhận diện mụn đã được kiểm chứng; hãy dựa thêm vào khảo sát hoặc tư vấn chuyên môn.'));
 signals.push(signal('Độ ẩm / thiếu ẩm','Cần hỏi thêm','Một bức ảnh thường không đo được độ ẩm. Câu hỏi về cảm giác khô căng giúp lựa chọn routine tham khảo.'));
 if(usable && !estimated)annotateZones(face,zones);
 return {detected:true,estimated,engine:box.engine,light,sharp,quality:usable?'usable':'poor',signals,observations:signals.map(x=>`${x.title}: ${x.status}. ${x.desc}`),note:estimated?'KHÔNG NHẬN DIỆN ĐƯỢC MẶT. Các số liệu chỉ mô tả vùng giữa ảnh, không thể khẳng định tình trạng da. Hãy thử chụp rõ mặt, đủ sáng hoặc chuyển sang khảo sát.':'Đây là kết quả xử lý tín hiệu ảnh trực tiếp, KHÔNG phải AI da liễu chẩn đoán. Mức “nổi bật” là mức tín hiệu hình ảnh theo ngưỡng minh họa, không phải mức độ bệnh hoặc xác suất mắc bệnh.'};
}
function retryPhoto(){state.hasPhoto=false;state.imageInfo=null;stopCamera();ctx.clearRect(0,0,canvas.width,canvas.height);canvas.hidden=true;$('#photo-metrics').hidden=true;$('#camera-empty').hidden=false;surface.classList.remove('has-photo');$('#retry-photo').hidden=true;$('#continue-photo').disabled=true;setMode(state.mode);$('#photo-upload').value='';}
function skipPhoto(){stopCamera();state.hasPhoto=false;state.imageInfo=null;ctx.clearRect(0,0,canvas.width,canvas.height);stepTo(2);}
function getSelection(form,name){return form.querySelector(`[name="${name}"]:checked`)?.value||null;}
function chooseRoutine(info){
  const {skinType,goal,style,afterWash,reactivity}=info;
  const oil=skinType==='oily'||skinType==='combination'||afterWash==='shiny';const sensitive=skinType==='sensitive'||reactivity==='often';
  let cleanser='cleanser_ha',lotion=oil?'lotion_oily':'lotion_dry',moist='cream_ha',serum='serum_ha';
  if(sensitive||goal==='gentle')cleanser='cleanser_sensitive';
  if(goal==='blemish') {cleanser='cleanser_acne';lotion='lotion_acne';moist='cream_acne';serum='serum_acne';}
  else if(goal==='brightening') {lotion='lotion_white';moist='cream_white';serum='serum_white';if(!sensitive)cleanser='cleanser_white';}
  else if(sensitive) {cleanser='cleanser_sensitive';}
  if(sensitive){cleanser='cleanser_sensitive';if(goal==='brightening'){lotion='lotion_dry';moist='cream_ha';serum='serum_ha';}}
  const selection=(id,step)=>({id,step,product:catalog[id]});
  const base=[selection(cleanser,'01 · Làm sạch'),selection(lotion,'02 · Nước dưỡng'),selection(moist,'03 · Dưỡng cuối')];
  const morning=style==='full'?[base[0],base[1],selection(serum,'03 · Serum (tùy chọn)'),selection(moist,'04 · Kem/Gel dưỡng')]:base;
  const evening=style==='full'?[base[0],base[1],selection(serum,'03 · Serum (tùy chọn)'),selection(moist,'04 · Kem/Gel dưỡng')]:base;
  return{morning,evening};
}
const humanSkin={dry:'Da khô / căng',oily:'Da dầu',combination:'Da hỗn hợp',normal:'Da bình thường',sensitive:'Da dễ nhạy cảm',unknown:'Chưa rõ loại da'};
const humanGoal={hydration:'Dưỡng ẩm',blemish:'Dầu thừa / da dễ nổi mụn',brightening:'Dưỡng sáng',gentle:'Chăm sóc dịu nhẹ'};
function imageMarkup(p){return p.image?`<img class="real-product-img" loading="lazy" src="${esc(p.image)}" alt="Ảnh sản phẩm ${esc(p.name)}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'photo-missing',textContent:'Ảnh chưa tải được · Hãy cập nhật đường dẫn ảnh thật'}))">`:`<div class="photo-missing"><strong>✧</strong>Chưa có ảnh sản phẩm thật<br><small>Cập nhật ở mục Quản lý sản phẩm</small></div>`;}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function productActions(id){const p=catalog[id];return `<div class="product-price">${vnd(p.price)} <small>Giá demo</small></div><div class="card-actions"><button type="button" data-add="${esc(id)}">＋ Thêm giỏ</button><button type="button" data-detail="${esc(id)}">Chi tiết</button><a target="_blank" rel="noopener noreferrer" href="${esc(p.url)}">Hada Labo ↗</a></div>`;}
function createProductCard(p){const d=p.product;const el=document.createElement('article');el.className='recommend-card';el.innerHTML=`<div class="recommend-graphic tone-${esc(d.tone)}">${imageMarkup(d)}</div><div class="recommend-body"><span class="recommend-step">${esc(p.step)}</span><h4>${esc(d.name)}</h4><p><b>${esc(d.sub)}.</b><br>${esc(d.desc)}</p>${productActions(p.id)}</div>`;return el;}
function renderTime(time){
 state.routineTime=time;
 const tip=$('.routine-foot-copy');
 tip.innerHTML=time==='morning'?'<b>Đừng quên chống nắng vào ban ngày</b><p>Chọn sản phẩm chống nắng phổ rộng SPF 30 trở lên phù hợp, theo hướng dẫn trên nhãn.</p>':'<b>Chăm sóc nhẹ nhàng vào buổi tối</b><p>Nếu có trang điểm hoặc dùng sản phẩm chống nắng, hãy làm sạch phù hợp trước các bước dưỡng.</p>';
 $('.sun-icon').textContent=time==='morning'?'☀':'☾';
 $$('.routine-tab').forEach(b=>b.classList.toggle('active',b.dataset.routine===time));
 const dest=$('#recommended-cards');dest.replaceChildren(...state.routine[time].map(createProductCard));
}
function assessSkinProfile(a){
 const score={dry:0,oily:0,combination:0,normal:0};
 if(a.afterWash==='tight')score.dry+=4;
 if(a.afterWash==='comfortable')score.normal+=3;
 if(a.afterWash==='shiny')score.oily+=4;
 if(a.afterWash==='varies')score.combination+=4;
 if(a.oilZones==='whole')score.oily+=5;
 if(a.oilZones==='tzone')score.combination+=5;
 if(a.oilZones==='none'){score.dry+=1;score.normal+=3;}
 if(a.dryness==='often')score.dry+=4;
 if(a.dryness==='sometimes')score.dry+=2;
 if(a.dryness==='rare')score.normal+=2;
 const sorted=Object.entries(score).sort((x,y)=>y[1]-x[1]);
 let profile=sorted[0][0];
 if(sorted[0][1]-sorted[1][1]<2){
   if(a.oilZones==='tzone')profile='combination';
   else if(a.oilZones==='whole')profile='oily';
   else if(a.afterWash==='tight'||a.dryness==='often')profile='dry';
   else if(a.afterWash==='comfortable'&&a.oilZones==='none')profile='normal';
   else profile='undetermined';
 }
 const profiles={
  dry:{title:'Da khô',detail:'Các dấu hiệu tự khai nghiêng về tình trạng da thiếu dầu: da dễ căng sau khi rửa mặt và/hoặc thường khô ráp, bong tróc. Da khô có thể cần sản phẩm làm sạch dịu nhẹ và kem dưỡng giúp củng cố hàng rào bảo vệ da.',signals:['Dễ căng sau khi rửa mặt','Có biểu hiện khô ráp hoặc bong tróc','Ít bóng dầu hơn các nhóm da dầu']},
  oily:{title:'Da dầu',detail:'Da có xu hướng tiết bã nhờn trên diện rộng và nhanh bóng trở lại sau vài giờ. Da dầu vẫn cần dưỡng ẩm; nên ưu tiên kết cấu nhẹ, làm sạch vừa đủ và tránh cố làm da khô kin kít.',signals:['Bóng dầu trên nhiều vùng mặt','Dầu xuất hiện trở lại tương đối nhanh','Có thể đi kèm lỗ chân lông dễ thấy hoặc bít tắc']},
  combination:{title:'Da hỗn hợp',detail:'Dầu tập trung chủ yếu ở vùng chữ T (trán, mũi, cằm), trong khi hai bên má có thể bình thường hoặc khô hơn. Nên điều chỉnh kết cấu và lượng dưỡng theo từng vùng.',signals:['Vùng chữ T dễ bóng dầu','Hai bên má có thể ít dầu hoặc khô hơn','Có thể cần chăm sóc khác nhau theo từng vùng']},
  normal:{title:'Da thường / tương đối cân bằng',detail:'Các câu trả lời cho thấy da tương đối dễ chịu, không quá khô và cũng không bóng dầu rõ rệt. Nên duy trì routine cơ bản, tránh làm sạch quá mức và điều chỉnh dưỡng ẩm theo mùa.',signals:['Cảm giác da tương đối dễ chịu','Ít biểu hiện khô ráp kéo dài','Không ghi nhận bóng dầu rõ trên diện rộng']},
  undetermined:{title:'Chưa đủ dấu hiệu để phân loại',detail:'Các biểu hiện đang đan xen hoặc chưa đủ rõ để xếp vào một nhóm da. Hãy quan sát da vào cùng thời điểm trong vài ngày, trước khi thoa sản phẩm mới, rồi thực hiện lại khảo sát.',signals:['Chưa kết luận loại da','Cần quan sát dầu và khô theo vùng','Không nên chọn sản phẩm đặc trị chỉ từ kết quả này']}
 };
 const sensitive=a.reactivity==='often'||a.reactivity==='sometimes';
 const oilText={whole:'Bóng dầu trên phần lớn khuôn mặt',tzone:'Bóng dầu chủ yếu ở trán, mũi và cằm',none:'Ít hoặc hầu như không bóng dầu',unsure:'Chưa xác định'}[a.oilZones]||'Chưa trả lời';
 const dryText={often:'Khô ráp / bong tróc thường xuyên',sometimes:'Khô ráp ở một vài thời điểm hoặc vùng da',rare:'Hiếm khi khô ráp',unsure:'Chưa xác định'}[a.dryness]||'Chưa trả lời';
 const acneMap={often:{title:'Mụn viêm / mụn đỏ thường xuyên',detail:'Người dùng tự khai thường gặp mụn viêm, đỏ hoặc mụn mủ. Không thể xác định loại mụn hay mức độ bệnh chỉ bằng khảo sát này.'},comedones:{title:'Xu hướng bít tắc / mụn đầu đen, đầu trắng',detail:'Người dùng tự khai dễ gặp mụn không viêm hoặc bít tắc. Nên ưu tiên làm sạch dịu nhẹ, tránh chà xát và chọn sản phẩm phù hợp.'},sometimes:{title:'Mụn xuất hiện không thường xuyên',detail:'Mụn thỉnh thoảng xuất hiện; cần theo dõi vị trí, tần suất và yếu tố kích hoạt.'},rare:{title:'Ít gặp mụn theo tự khai',detail:'Hiện chưa ghi nhận mụn thường xuyên qua câu trả lời.'}};
 const acne=acneMap[a.acne]||{title:'Chưa xác định tình trạng mụn',detail:'Chưa đủ thông tin để mô tả xu hướng mụn.'};
 const reactionMap={often:'Dễ phản ứng: thường xuyên đỏ, ngứa, châm chích hoặc nóng rát theo tự khai',sometimes:'Có biểu hiện phản ứng không thường xuyên; nên thử sản phẩm mới trên vùng nhỏ',rare:'Ít ghi nhận phản ứng với mỹ phẩm theo tự khai',unknown:'Chưa đủ thông tin về độ nhạy cảm'};
 const concern=[];
 if(profile==='dry'||a.dryness==='often'||a.afterWash==='tight')concern.push('Ưu tiên cải thiện cảm giác khô căng và duy trì độ ẩm');
 if(profile==='oily'||profile==='combination')concern.push('Ưu tiên cân bằng cảm giác dầu và chọn kết cấu dưỡng nhẹ');
 if(a.acne==='often'||a.acne==='comedones')concern.push('Ưu tiên routine dịu nhẹ cho da dễ nổi mụn / bít tắc');
 if(sensitive)concern.push('Ưu tiên công thức đơn giản, hạn chế thử nhiều sản phẩm cùng lúc');
 if(!concern.length)concern.push('Duy trì làm sạch dịu nhẹ, dưỡng ẩm và chống nắng');
 const scoreBars=Object.entries(score).map(([k,v])=>({label:{dry:'Khô',oily:'Dầu',combination:'Hỗn hợp',normal:'Cân bằng'}[k],value:Math.round(v/Math.max(...Object.values(score),1)*100)}));
 return {profile,title:profiles[profile].title,detail:profiles[profile].detail,signals:profiles[profile].signals,oilText,dryText,acneTitle:acne.title,acneDetail:acne.detail,sensitivity:reactionMap[a.reactivity]||reactionMap.unknown,sensitive,concerns:concern,scoreBars,confidence:profile==='undetermined'?'Chưa đủ dấu hiệu rõ': 'Đánh giá sơ bộ từ 5 câu trả lời'};
}
async function results(form){
 const afterWash=getSelection(form,'afterWash'),oilZones=getSelection(form,'oilZones'),dryness=getSelection(form,'dryness'),acne=getSelection(form,'acne'),reactivity=getSelection(form,'reactivity');
 if(!afterWash||!oilZones||!dryness||!acne||!reactivity){$('#form-error').hidden=false;$('#form-error').scrollIntoView({behavior:'smooth',block:'center'});return;}
 $('#form-error').hidden=true;
 state.selections={afterWash,oilZones,dryness,acne,reactivity};
 state.aiReport=null;
 const submit=form.querySelector('button[type="submit"]');submit.disabled=true;submit.textContent='AI đang phân tích ảnh…';
 const visual=$('#result-visual');visual.innerHTML=aiStatus('Đang gửi 3 ảnh đã nén tới AI để phân tích từng vùng da, tổn thương mụn và dấu hiệu sắc tố…');
 try{
   if(state.hasPhoto){
     if(!state.sideImages.left||!state.sideImages.right)throw Error('Bạn cần chọn đủ ảnh chính diện, nghiêng trái và nghiêng phải để chạy phân tích AI 3 góc.');
     const response=await fetch('/.netlify/functions/analyze-skin',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({images:{front:frontImageData(),left:state.sideImages.left,right:state.sideImages.right},answers:state.selections})});
     const payload=await response.json().catch(()=>({}));if(!response.ok)throw Error(payload.error||'Dịch vụ AI chưa sẵn sàng. Kiểm tra cấu hình OPENAI_API_KEY trên Netlify.');
     state.aiReport=payload.analysis;
   }
 }catch(e){state.aiReport={error:e.message};}
 finally{submit.disabled=false;submit.innerHTML='Phân tích tình trạng da <span>→</span>';}
 state.skinProfile=assessSkinProfile(state.selections);
 const sp=state.skinProfile;
 const inferredType=sp.sensitive?'sensitive':(sp.profile==='undetermined'?'normal':sp.profile);
 const goal=(acne==='often'||acne==='comedones')?'blemish':(dryness==='often'||afterWash==='tight')?'hydration':'gentle';
 state.routine=chooseRoutine({skinType:inferredType,goal,style:'simple',afterWash,reactivity});
 $('#result-intro').textContent='Trước tiên là kết quả đánh giá tình trạng da từ 5 câu trả lời; danh sách sản phẩm bên dưới được lựa chọn dựa trên những nhu cầu này.';
 visual.innerHTML=state.aiReport?.error?aiStatus(state.aiReport.error,'error'):(state.aiReport?renderAIReport(state.aiReport):'<p>Bạn đã bỏ qua ảnh. Báo cáo này chỉ dựa trên 5 câu trả lời tự khai, không có phân tích hình ảnh.</p>');
 $('#result-self').innerHTML=`<div class="profile-result"><span class="step-label">KẾT LUẬN LOẠI DA SƠ BỘ</span><h3>${esc(sp.title)}${sp.sensitive?' · có xu hướng nhạy cảm':''}</h3><p>${esc(sp.detail)}</p><div class="profile-signals">${sp.signals.map(x=>`<span>✓ ${esc(x)}</span>`).join('')}</div><div class="score-breakdown"><b>Mức độ tương thích của các nhóm dấu hiệu trong câu trả lời (không phải xác suất y khoa)</b>${sp.scoreBars.map(x=>`<div class="score-line"><span>${x.label}</span><div><i style="width:${x.value}%"></i></div><b>${x.value}%</b></div>`).join('')}</div></div><div class="profile-detail-list"><p><b>1. Tình trạng tiết dầu:</b> ${esc(sp.oilText)}</p><p><b>2. Tình trạng khô ráp:</b> ${esc(sp.dryText)}</p><p><b>3. Tình trạng mụn / bít tắc:</b> ${esc(sp.acneTitle)}. ${esc(sp.acneDetail)}</p><p><b>4. Xu hướng nhạy cảm:</b> ${esc(sp.sensitivity)}</p><p><b>5. Nhu cầu chăm sóc ưu tiên:</b></p><ul>${sp.concerns.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p><b>Độ đầy đủ dữ liệu:</b> ${esc(sp.confidence)} (5/5 câu đã trả lời)</p></div>`;
 if(state.aiReport&&!state.aiReport.error){
   const tags=new Set(state.aiReport.recommendation_tags||[]);const picks=[];
   if(tags.has('acne')||tags.has('comedones'))picks.push(['cleanser_acne','Làm sạch cho da dễ nổi mụn'],['lotion_acne','Dưỡng nhẹ cho da dầu mụn']);
   if(tags.has('dryness')||tags.has('dehydration'))picks.push(['lotion_dry','Bổ sung độ ẩm'],['cream_ha','Duy trì độ ẩm']);
   if(tags.has('pigmentation'))picks.push(['lotion_white','Chăm sóc da không đều màu'],['serum_white','Bổ sung bước dưỡng sáng']);
   if(tags.has('sensitivity'))picks.push(['cleanser_sensitive','Làm sạch dịu nhẹ']);
   if(tags.has('oiliness')&&!tags.has('acne'))picks.push(['lotion_oily','Dưỡng ẩm kết cấu phù hợp da dầu']);
   const unique=[...new Map(picks.map(x=>[x[0],x])).values()].slice(0,4);
   if(unique.length){const host=document.createElement('section');host.className='ai-report';host.innerHTML='<h4>Sản phẩm Hada Labo liên kết theo vấn đề được quan sát</h4><div class="ai-product-links">'+unique.map(([id,why])=>`<article class="ai-product-link">${imageMarkup(catalog[id])}<b>${esc(catalog[id].name)}</b><p>${esc(why)} · ${esc(catalog[id].desc)}</p>${productActions(id)}</article>`).join('')+'</div><p class="privacy-inline">Đề xuất dựa trên dấu hiệu quan sát và danh mục hiện có; kiểm tra thành phần và thử sản phẩm trên vùng nhỏ trước khi dùng.</p>';$('#result-visual').append(host);}
 }
 renderTime('morning');stepTo(3);
}
function resetAll(){stopCamera();state.hasPhoto=false;state.imageInfo=null;state.selections=null;state.skinProfile=null;state.routine=null;ctx.clearRect(0,0,canvas.width,canvas.height);$('#skin-form').reset();$('#photo-consent').checked=false;$('#photo-metrics').hidden=true;$('#photo-upload').value='';$('#photo-left').value='';$('#photo-right').value='';state.sideImages={left:null,right:null};$('#left-status').textContent='Chưa chọn ảnh';$('#right-status').textContent='Chưa chọn ảnh';state.aiReport=null;$('#camera-empty').hidden=false;canvas.hidden=true;$('#continue-photo').disabled=true;$('#retry-photo').hidden=true;surface.classList.remove('has-photo');setMode('camera');stepTo(1);}
function textRoutine(){
 const r=state.routine;if(!r)return '';
 const bullet=(items)=>items.map(v=>`• ${v.step}: ${v.product.name} — ${v.product.sub}`).join('\n');
 return`HADA LABO · AI SKIN ROUTINE COACH (BẢN MÔ PHỎNG)\nLoại da tự khai: ${humanSkin[state.selections.skinType]}\nNhu cầu: ${humanGoal[state.selections.goal]}\n\nBUỔI SÁNG\n${bullet(r.morning)}\n+ Thoa kem chống nắng phổ rộng SPF 30+ phù hợp.\n\nBUỔI TỐI\n${bullet(r.evening)}\n\nGợi ý tham khảo, không phải chẩn đoán y khoa. Thông tin sản phẩm: https://hadalabo.com.vn/san-pham/`;
}
async function copyRoutine(){let t=textRoutine();try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t);}else{let a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();if(!document.execCommand('copy'))throw Error('copy');a.remove();}$('#copy-message').textContent='Đã sao chép nội dung routine.';}catch(_){$('#copy-message').textContent='Trình duyệt không cho phép sao chép tự động. Bạn có thể chọn In / lưu PDF.';}}
function renderShowcase(){const q=($('#product-search')?.value||'').toLowerCase().trim(),f=$('#product-filter')?.value||'all';const ids=Object.keys(catalog).filter(id=>{const p=catalog[id];return(f==='all'||(p.group||id.split('_')[0])===f)&&(p.name+' '+p.sub+' '+p.desc).toLowerCase().includes(q)});$('#product-showcase').replaceChildren(...ids.map(id=>{const p=catalog[id],el=document.createElement('article');el.className='showcase-card';el.innerHTML=`${imageMarkup(p)}<h3>${esc(p.name)}</h3><p>${esc(p.sub)}. ${esc(p.desc)}</p>${productActions(id)}`;return el;}));}
function loadSaved(){try{const v=JSON.parse(localStorage.getItem('hlCatalogV2')||'{}');for(const [id,p] of Object.entries(v)){if(!/^[a-zA-Z0-9_-]{2,50}$/.test(id)||!p?.name)continue;catalog[id]={role:'Khác',tone:'sky',form:'tall',sub:'',desc:'',url:OFFICIAL.care,...p};}}catch(e){console.warn(e)}}
function chooseEdit(id){const p=catalog[id];const data=p||{name:'',sub:'',desc:'',role:'Khác',image:'',url:'',price:0};for(const [k,v] of Object.entries({id:id||'',name:data.name,sub:data.sub,desc:data.desc,role:data.role,image:data.image||'',url:data.url,price:data.price||0})){$('#edit-'+k).value=v;}}
function rebuildEditor(){const sel=$('#edit-product');sel.innerHTML='<option value="">+ Thêm sản phẩm mới</option>'+Object.entries(catalog).map(([id,p])=>`<option value="${esc(id)}">${esc(p.name)}</option>`).join('');}
function validUrl(url){try{let u=new URL(url,location.href);return ['http:','https:'].includes(u.protocol)||(!url.includes(':')&&!url.startsWith('//'))}catch{return false}}
function showDetail(id){const p=catalog[id];if(!p)return;$('#detail-content').innerHTML=`${imageMarkup(p)}<p class="eyebrow blue">HADA LABO · CHI TIẾT SẢN PHẨM</p><h2>${esc(p.name)}</h2><p><b>${esc(p.sub)}</b></p><p>${esc(p.desc)}</p><p class="product-price">${vnd(p.price)} · Giá minh họa</p><button type="button" class="btn btn-primary" data-add="${esc(id)}">＋ Thêm vào giỏ hàng</button><p class="privacy-inline">Thông tin tham khảo theo mô tả sản phẩm. Kiểm tra thành phần, cách dùng và tình trạng còn hàng trên trang Hada Labo.</p><div class="detail-links"><a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="${esc(p.url)}">Đến trang Hada Labo ↗</a><button type="button" class="btn btn-outline" id="detail-dismiss">Đóng</button></div>`;$('#product-dialog').showModal();$('#detail-dismiss').onclick=()=>$('#product-dialog').close();}
function initEditor(){loadSaved();rebuildEditor();$('#edit-product').addEventListener('change',e=>chooseEdit(e.target.value));$('#save-product').addEventListener('click',()=>{const id=$('#edit-id').value.trim(),name=$('#edit-name').value.trim(),url=$('#edit-url').value.trim(),image=$('#edit-image').value.trim();if(!/^[a-zA-Z0-9_-]{2,50}$/.test(id)||!name||!validUrl(url)||(image&&!validUrl(image))){$('#manage-message').textContent='Kiểm tra mã sản phẩm (chữ không dấu, số, dấu _ hoặc -), tên và link hợp lệ.';return;}const data={...catalog[id],name,sub:$('#edit-sub').value.trim(),desc:$('#edit-desc').value.trim(),role:$('#edit-role').value,image,url,price:Math.max(0,Number($('#edit-price').value)||0),tone:catalog[id]?.tone||'sky',form:catalog[id]?.form||'tall'};catalog[id]=data;const stored=JSON.parse(localStorage.getItem('hlCatalogV2')||'{}');stored[id]=data;localStorage.setItem('hlCatalogV2',JSON.stringify(stored));rebuildEditor();$('#edit-product').value=id;renderShowcase();$('#manage-message').textContent='Đã lưu trên trình duyệt. Xuất JSON để triển khai cho mọi người.';});$('#export-products').onclick=()=>{const blob=new Blob([JSON.stringify(catalog,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='hada-labo-catalog.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};$('#import-products').addEventListener('change',async e=>{try{const obj=JSON.parse(await e.target.files[0].text());if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error();for(const [id,p] of Object.entries(obj)){if(/^[a-zA-Z0-9_-]{2,50}$/.test(id)&&p?.name&&validUrl(p.url)&&(!p.image||validUrl(p.image)))catalog[id]={tone:'sky',form:'tall',...p};}localStorage.setItem('hlCatalogV2',JSON.stringify(catalog));rebuildEditor();renderShowcase();$('#manage-message').textContent='Đã nhập danh mục vào trình duyệt.';}catch{$('#manage-message').textContent='File JSON không hợp lệ.';}});document.addEventListener('click',e=>{const id=e.target.closest('[data-detail]')?.dataset.detail;if(id)showDetail(id)});$('#close-detail').onclick=()=>$('#product-dialog').close();}

const cart={};
function addCart(id,n=1){if(!catalog[id])return;cart[id]=Math.max(0,(cart[id]||0)+n);if(!cart[id])delete cart[id];renderCart();}
function discount(){const count=Object.values(cart).reduce((a,b)=>a+b,0);return count>=3?.15:count===2?.1:0;}
function renderCart(){const count=Object.values(cart).reduce((a,b)=>a+b,0),subtotal=Object.entries(cart).reduce((s,[id,n])=>s+(catalog[id]?.price||0)*n,0),rate=discount();$('#cart-count').textContent=count;$('#cart-items').innerHTML=Object.entries(cart).map(([id,n])=>{const p=catalog[id];return `<div class="cart-item">${imageMarkup(p)}<div><b>${esc(p.name)}</b><small>${vnd(p.price)} / sản phẩm</small><div class="quantity"><button type="button" data-minus="${esc(id)}">−</button><span>${n}</span><button type="button" data-add="${esc(id)}">＋</button></div></div><strong>${vnd(p.price*n)}</strong></div>`}).join('')||'<div class="cart-empty">Giỏ hàng chưa có sản phẩm. Hãy chọn sản phẩm phù hợp trước nhé.</div>';
$('#cart-summary').innerHTML=`<div>Tạm tính <b>${vnd(subtotal)}</b></div><div>Ưu đãi đề xuất ${Math.round(rate*100)}% <b>−${vnd(Math.round(subtotal*rate))}</b></div><div class="cart-total">Tổng dự kiến <b>${vnd(Math.round(subtotal*(1-rate)))}</b></div><small>Chưa tính phí giao hàng. Ưu đãi chỉ dành cho bản thử nghiệm, không phải khuyến mại đang áp dụng.</small>`;
$('#order-form').querySelector('button[type="submit"]').disabled=!count;
}
function initShop(){document.addEventListener('click',e=>{const add=e.target.closest('[data-add]')?.dataset.add,minus=e.target.closest('[data-minus]')?.dataset.minus,bundle=e.target.closest('[data-bundle]')?.dataset.bundle;if(add){addCart(add);if(!$('#product-dialog').open)$('#cart-dialog').showModal()}if(minus)addCart(minus,-1);if(bundle){bundled[bundle].forEach(id=>addCart(id));$('#cart-dialog').showModal()}});$('#open-cart').onclick=()=>{$('#cart-dialog').showModal();renderCart()};$('#close-cart').onclick=()=>$('#cart-dialog').close();$('#product-search').oninput=renderShowcase;$('#product-filter').onchange=renderShowcase;renderCart();
for(const [group,ids] of Object.entries(bundled)){$('#'+(group==='starter'?'starter-images':'glow-images')).innerHTML=ids.map(id=>`<div>${imageMarkup(catalog[id])}<small>${esc(catalog[id].name.split(' ').slice(0,2).join(' '))}</small></div>`).join('');}
$('#order-form').addEventListener('submit',async e=>{e.preventDefault();if(!Object.keys(cart).length)return;const form=e.currentTarget,btn=form.querySelector('[type=submit]');const count=Object.values(cart).reduce((a,b)=>a+b,0);const total=Object.entries(cart).reduce((s,[id,n])=>s+catalog[id].price*n,0);$('#order-json').value=JSON.stringify({items:Object.entries(cart).map(([id,quantity])=>({name:catalog[id].name,quantity,price:catalog[id].price})),count,discount_rate:discount(),total_demo:Math.round(total*(1-discount())),note:'DEMO only - no payment or fulfillment'});btn.disabled=true;$('#order-status').textContent='Đang gửi yêu cầu...';try{const body=new URLSearchParams(new FormData(form));const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body.toString()});if(!r.ok)throw Error('HTTP '+r.status);$('#order-status').textContent='Đã gửi biểu mẫu tới Netlify. Đây là đơn demo, chưa phải xác nhận mua hàng. Chủ website cần kiểm tra mục Forms trên Netlify.';form.reset();}catch(err){$('#order-status').textContent='Chưa gửi được yêu cầu. Netlify Forms cần website được deploy trên Netlify và được bật tính năng Forms; không chạy khi mở file HTML cục bộ.';}finally{btn.disabled=false;}});
}
let articles=[{"title":"Cách xác định loại da tại nhà: Da dầu, da khô hay da hỗn hợp?","slug":"xac-dinh-loai-da-tai-nha","keyword":"loại da","metaDescription":"Hướng dẫn nhận biết da dầu, da khô, da thường và da hỗn hợp qua cảm giác sau rửa mặt, vùng tiết dầu và biểu hiện trong ngày.","tag":"NHẬN BIẾT LOẠI DA","summary":"Việc xác định loại da giúp bạn chọn kết cấu sản phẩm và xây dựng chu trình chăm sóc phù hợp hơn.","body":"Muốn chăm sóc da hợp lý, bước đầu tiên là hiểu đặc điểm làn da của mình. Loại da không chỉ được xác định bằng cảm giác ngay sau khi rửa mặt mà còn phụ thuộc lượng dầu, mức độ khô và sự khác biệt giữa các vùng trên khuôn mặt.\n\n**Quan sát sau khi làm sạch.** Rửa mặt bằng sản phẩm dịu nhẹ, thấm khô và để da nghỉ khoảng 30–60 phút trước khi thoa sản phẩm khác. Nếu da căng, ráp hoặc có vảy nhỏ, da có thể đang thiên khô. Nếu vùng trán, mũi, cằm nhanh bóng, da có thể thiên dầu.\n\n**Phân biệt các nhóm da.** Da dầu thường bóng trên nhiều vùng và lỗ chân lông dễ nhìn thấy. Da khô dễ căng, thô ráp hoặc bong tróc. Da hỗn hợp thường dầu ở vùng chữ T nhưng hai bên má bình thường hoặc khô. Da thường tương đối cân bằng, ít gặp hai thái cực này.\n\n**Da nhạy cảm là đặc điểm phản ứng.** Da dễ đỏ, châm chích hoặc khó chịu khi thay đổi mỹ phẩm có thể được xem là có xu hướng nhạy cảm. Đặc điểm này có thể xuất hiện cùng da dầu, da khô hoặc da hỗn hợp.\n\nHãy quan sát trong nhiều ngày, ở điều kiện sinh hoạt tương tự. Thời tiết, nội tiết, thuốc, môi trường và sản phẩm đang dùng đều có thể làm thay đổi cảm giác da. Nếu tình trạng kích ứng kéo dài, nên hỏi ý kiến bác sĩ da liễu thay vì tự kết luận.","image":"assets/hero-campaign.webp"},{"title":"Da dầu có cần dưỡng ẩm không? Cách chăm sóc da dầu đúng cách","slug":"da-dau-co-can-duong-am-khong","keyword":"da dầu có cần dưỡng ẩm","metaDescription":"Giải thích vì sao da dầu vẫn cần dưỡng ẩm và cách xây dựng routine làm sạch, dưỡng ẩm, chống nắng đơn giản.","tag":"CHĂM SÓC DA DẦU","summary":"Da bóng dầu không đồng nghĩa với việc da đã đủ nước. Chọn kết cấu phù hợp giúp routine dễ duy trì.","body":"Da dầu thường có bề mặt bóng do tuyến bã nhờn hoạt động mạnh. Tuy nhiên, lượng dầu và lượng nước trong da là hai vấn đề khác nhau. Da dầu vẫn có thể mất nước, căng hoặc khó chịu, đặc biệt khi rửa mặt quá mạnh hay dùng sản phẩm làm sạch nhiều lần.\n\n**Làm sạch vừa đủ.** Chọn sản phẩm làm sạch dịu nhẹ, tránh chà xát và không rửa mặt liên tục để cố loại bỏ dầu. Thói quen làm sạch quá mức có thể khiến hàng rào bảo vệ da bị ảnh hưởng.\n\n**Dưỡng ẩm với kết cấu phù hợp.** Có thể ưu tiên lotion, gel hoặc sản phẩm mỏng nhẹ nếu da dễ bí khi dùng kem đặc. Thoa lượng vừa đủ và quan sát cảm giác sau khi sử dụng. Không cần chọn sản phẩm chỉ vì nhãn “dành cho da dầu”; hãy xem hướng dẫn và bảng thành phần.\n\n**Chống nắng mỗi sáng.** Chọn kem chống nắng phổ rộng có SPF 30 trở lên, phù hợp với tình trạng da và sử dụng theo hướng dẫn. Khi hoạt động ngoài trời, cần thoa lại theo chỉ dẫn trên nhãn.\n\nMột routine cơ bản có thể gồm làm sạch, dưỡng ẩm và chống nắng ban ngày; buổi tối làm sạch và dưỡng ẩm. Nếu mụn viêm nhiều, đau hoặc để lại sẹo, hãy tìm tư vấn chuyên môn.","image":"assets/hero-campaign.webp"},{"title":"Da khô nên dùng gì? Hướng dẫn chăm sóc da khô và thiếu ẩm","slug":"da-kho-nen-dung-gi","keyword":"da khô nên dùng gì","metaDescription":"Tìm hiểu biểu hiện da khô, cách làm sạch dịu nhẹ và duy trì độ ẩm với routine tối giản.","tag":"CHĂM SÓC DA KHÔ","summary":"Cảm giác căng, ráp và bong tróc là những dấu hiệu thường gặp ở da khô hoặc da đang thiếu ẩm.","body":"Da khô thường có cảm giác căng, thô ráp, dễ bong tróc và đôi khi ngứa. Mức độ khô có thể thay đổi theo thời tiết, môi trường điều hòa, tuổi tác và thói quen chăm sóc. Da thiếu ẩm tạm thời cũng có thể gây cảm giác tương tự, vì vậy cần quan sát thêm thay vì chỉ dựa vào một lần soi gương.\n\n**Giảm tác động làm khô da.** Dùng nước ấm vừa phải, tránh tắm hoặc rửa mặt quá lâu. Chọn sản phẩm làm sạch dịu nhẹ, không chà xát bằng khăn hoặc tẩy tế bào chết quá thường xuyên.\n\n**Dưỡng ẩm đều đặn.** Thoa kem dưỡng phù hợp sau khi làm sạch, khi da còn hơi ẩm. Các thành phần hút ẩm như glycerin và hyaluronic acid thường được dùng trong sản phẩm dưỡng ẩm; chất làm mềm và khóa ẩm có thể giúp giảm cảm giác khô. Hãy chọn công thức phù hợp và thử trước trên vùng da nhỏ nếu da dễ phản ứng.\n\n**Bảo vệ da ban ngày.** Sử dụng kem chống nắng phổ rộng SPF 30 trở lên. Trong môi trường khô, có thể cân nhắc máy tạo ẩm và hạn chế tiếp xúc lâu với luồng điều hòa trực tiếp.\n\nNếu da nứt nẻ, đau, đỏ kéo dài hoặc ngứa nhiều, cần được nhân viên y tế đánh giá. Không nên tự xem mọi tình trạng bong tróc là da khô thông thường.","image":"assets/hero-campaign.webp"},{"title":"Da hỗn hợp là gì? Cách chăm sóc vùng chữ T và hai bên má","slug":"da-hon-hop-la-gi","keyword":"da hỗn hợp","metaDescription":"Nhận biết da hỗn hợp thiên dầu hoặc thiên khô và điều chỉnh cách dưỡng theo từng vùng trên khuôn mặt.","tag":"DA HỖN HỢP","summary":"Da hỗn hợp có thể bóng ở vùng chữ T nhưng vẫn khô hoặc bình thường ở hai bên má.","body":"Da hỗn hợp là tình trạng các vùng trên khuôn mặt có đặc điểm khác nhau. Phổ biến nhất là vùng trán, mũi và cằm tiết dầu rõ hơn, trong khi hai bên má ít dầu hoặc có cảm giác khô. Có người thiên dầu, có người thiên khô và mức độ có thể thay đổi theo mùa.\n\n**Quan sát theo vùng.** Sau khi rửa mặt dịu nhẹ, theo dõi vùng chữ T và hai bên má trong khoảng một giờ. Nếu vùng trung tâm nhanh bóng nhưng má vẫn căng, bạn có thể thuộc nhóm hỗn hợp. Nên lặp lại quan sát vài ngày để tránh kết luận do thời tiết hoặc sản phẩm vừa dùng.\n\n**Chăm sóc linh hoạt.** Dùng sản phẩm làm sạch dịu nhẹ cho toàn mặt. Có thể chọn lotion mỏng nhẹ cho vùng dễ bóng và tăng lượng kem dưỡng ở vùng má khô nếu cần. Không nhất thiết phải mua hai bộ sản phẩm hoàn toàn khác nhau; hãy bắt đầu từ một routine cơ bản rồi điều chỉnh từng vùng.\n\n**Đừng bỏ qua chống nắng.** Chọn sản phẩm phổ rộng SPF 30 trở lên, phù hợp với cảm giác da. Khi thêm sản phẩm mới, thử từng món để dễ nhận biết phản ứng. Nếu có mụn viêm hoặc kích ứng kéo dài, nên hỏi bác sĩ da liễu.","image":"assets/hero-campaign.webp"},{"title":"Da nhạy cảm: Dấu hiệu nhận biết và cách xây dựng routine dịu nhẹ","slug":"da-nhay-cam-dau-hieu-va-cham-soc","keyword":"da nhạy cảm","metaDescription":"Nhận biết biểu hiện da dễ phản ứng và các nguyên tắc chăm sóc da nhạy cảm an toàn, tối giản.","tag":"DA NHẠY CẢM","summary":"Da dễ đỏ, châm chích hoặc khó chịu khi dùng mỹ phẩm cần routine đơn giản và theo dõi cẩn thận.","body":"Da nhạy cảm thường được mô tả qua phản ứng như châm chích, nóng rát, đỏ hoặc ngứa khi tiếp xúc với mỹ phẩm, nhiệt độ hay môi trường. Đây là đặc điểm phản ứng, không phải một loại da tách biệt khỏi da dầu hoặc da khô.\n\n**Tối giản các bước.** Khi da đang khó chịu, hạn chế thêm nhiều sản phẩm cùng lúc. Ưu tiên làm sạch nhẹ nhàng, dưỡng ẩm cơ bản và chống nắng phù hợp. Tránh chà xát, tẩy tế bào chết mạnh hoặc thử nhiều hoạt chất trong cùng một thời điểm.\n\n**Thử sản phẩm mới từng bước.** Đọc hướng dẫn sử dụng, thử trên vùng da nhỏ và quan sát phản ứng. Nếu có tiền sử dị ứng với thành phần nào, cần kiểm tra nhãn sản phẩm. Không có sản phẩm nào bảo đảm phù hợp với tất cả mọi người chỉ vì được quảng bá là dịu nhẹ.\n\n**Nhận biết lúc cần hỗ trợ.** Nếu da sưng, đau, nổi mụn nước, phát ban lan rộng hoặc phản ứng kéo dài, ngừng sản phẩm nghi ngờ và tìm tư vấn y tế. Khó thở hoặc sưng môi, lưỡi là tình huống cần cấp cứu.\n\nMột routine ổn định và ít bước thường dễ theo dõi hơn. Hãy ghi lại sản phẩm đã dùng và thời điểm xuất hiện phản ứng để trao đổi với chuyên gia khi cần.","image":"assets/hero-campaign.webp"},{"title":"Routine skincare cơ bản sáng và tối cho người mới bắt đầu","slug":"routine-skincare-sang-toi-cho-nguoi-moi","keyword":"routine skincare cơ bản","metaDescription":"Hướng dẫn thứ tự các bước skincare buổi sáng và tối, cách bắt đầu đơn giản và tránh dùng quá nhiều sản phẩm.","tag":"SKINCARE CƠ BẢN","summary":"Người mới bắt đầu có thể xây dựng routine từ làm sạch, dưỡng ẩm và chống nắng.","body":"Một routine chăm sóc da không cần có thật nhiều bước. Điều quan trọng là lựa chọn sản phẩm phù hợp, dùng đúng hướng dẫn và duy trì đều đặn. Người mới bắt đầu nên tập trung vào các bước nền tảng trước khi thêm sản phẩm chuyên biệt.\n\n**Buổi sáng:** làm sạch nhẹ nhàng nếu cần, dùng sản phẩm dưỡng ẩm phù hợp và thoa kem chống nắng phổ rộng SPF 30 trở lên. Lượng dùng và việc thoa lại cần theo hướng dẫn của sản phẩm, đặc biệt khi ở ngoài trời hoặc đổ mồ hôi.\n\n**Buổi tối:** làm sạch lớp chống nắng, trang điểm và bụi bẩn; sau đó dùng sản phẩm dưỡng ẩm. Nếu muốn thêm serum hoặc hoạt chất, hãy chọn theo một mục tiêu cụ thể và đưa vào từ từ.\n\n**Nguyên tắc khi bắt đầu.** Không đổi toàn bộ sản phẩm trong cùng một ngày. Dùng từng sản phẩm mới riêng lẻ để quan sát khả năng dung nạp. Nếu da đang kích ứng, tạm dừng các bước không thiết yếu và ưu tiên chăm sóc cơ bản.\n\nCác bước trên là hướng dẫn chung, không thay thế phác đồ điều trị. Người đang điều trị bệnh da hoặc dùng thuốc bôi nên làm theo hướng dẫn của bác sĩ.","image":"assets/hero-campaign.webp"},{"title":"Hyaluronic Acid là gì? Vai trò của HA trong dưỡng ẩm cho da","slug":"hyaluronic-acid-la-gi","keyword":"Hyaluronic Acid là gì","metaDescription":"Giải thích Hyaluronic Acid (HA), vai trò hút ẩm và cách kết hợp sản phẩm chứa HA trong routine skincare.","tag":"THÀNH PHẦN SKINCARE","summary":"Hyaluronic Acid là thành phần hút ẩm thường gặp trong serum, lotion và kem dưỡng.","body":"Hyaluronic Acid (HA) là một chất có khả năng liên kết với nước và được sử dụng rộng rãi trong mỹ phẩm dưỡng ẩm. Trong sản phẩm chăm sóc da, HA thường xuất hiện dưới dạng sodium hyaluronate hoặc các dạng dẫn xuất khác.\n\n**HA có tác dụng gì?** Thành phần này giúp giữ nước ở lớp ngoài của da, hỗ trợ cảm giác mềm mại và căng ẩm. Hiệu quả thực tế phụ thuộc công thức tổng thể, nồng độ, cách sử dụng và tình trạng da. Không nên hiểu HA là thành phần có thể điều trị mọi vấn đề da.\n\n**Cách sử dụng.** Có thể thoa sản phẩm chứa HA theo hướng dẫn của nhà sản xuất, sau bước làm sạch. Tiếp đó dùng kem dưỡng phù hợp nếu routine cần thêm lớp làm mềm hoặc khóa ẩm. Trong môi trường rất khô, việc kết hợp các thành phần dưỡng ẩm khác có thể giúp hạn chế cảm giác căng.\n\n**Chọn sản phẩm.** HA có thể có trong lotion, serum và kem dưỡng. Hãy chọn kết cấu phù hợp với loại da và không cần dùng nhiều sản phẩm có cùng công dụng nếu routine hiện tại đã đáp ứng nhu cầu.\n\nNếu da khô, ngứa hoặc bong tróc kéo dài, cần xem xét các nguyên nhân khác và tham khảo chuyên gia y tế khi cần.","image":"assets/hero-campaign.webp"},{"title":"Cách chọn serum phù hợp với từng loại da và nhu cầu chăm sóc","slug":"cach-chon-serum-phu-hop-voi-loai-da","keyword":"cách chọn serum","metaDescription":"Các tiêu chí chọn serum theo loại da, mục tiêu dưỡng ẩm, dưỡng sáng hoặc chăm sóc da dầu mụn.","tag":"CHỌN SERUM","summary":"Chọn serum theo nhu cầu thực tế và khả năng dung nạp của da thay vì chạy theo số lượng hoạt chất.","body":"Serum là sản phẩm chăm sóc da có nhiều dạng công thức và mục tiêu khác nhau. Có serum dưỡng ẩm, serum hỗ trợ làm đều màu, serum dành cho da dễ nổi mụn hoặc sản phẩm tập trung vào dấu hiệu lão hóa. Không phải serum nào cũng phù hợp với mọi loại da.\n\n**Xác định mục tiêu trước.** Nếu da thường xuyên căng khô, ưu tiên sản phẩm dưỡng ẩm. Nếu quan tâm đến thâm sạm, tìm hiểu thành phần và dữ liệu công bố của sản phẩm dưỡng sáng. Nếu da dễ nổi mụn, chọn sản phẩm được thiết kế cho nhu cầu này và tránh tự phối hợp quá nhiều hoạt chất.\n\n**Chọn kết cấu phù hợp.** Da dầu có thể thích kết cấu mỏng nhẹ; da khô có thể cần thêm kem dưỡng sau serum. Da nhạy cảm nên bắt đầu với công thức đơn giản, thử từng sản phẩm và theo dõi phản ứng.\n\n**Đọc hướng dẫn và thành phần.** Kiểm tra cách dùng, tần suất, cảnh báo và điều kiện bảo quản. Không nên tự tăng liều hoặc kết hợp nhiều hoạt chất mạnh chỉ để mong kết quả nhanh.\n\nSerum là bước bổ sung, không thay thế làm sạch, dưỡng ẩm và chống nắng. Nếu đang dùng thuốc điều trị hoặc có bệnh da, hãy hỏi ý kiến bác sĩ trước khi thêm hoạt chất.","image":"assets/hero-campaign.webp"},{"title":"Chăm sóc da mụn: Những bước cơ bản nên duy trì mỗi ngày","slug":"cham-soc-da-mun-cac-buoc-co-ban","keyword":"chăm sóc da mụn","metaDescription":"Các nguyên tắc chăm sóc da dễ nổi mụn: làm sạch dịu nhẹ, dưỡng ẩm, chống nắng và không tự nặn mụn.","tag":"CHĂM SÓC DA MỤN","summary":"Da dễ nổi mụn vẫn cần dưỡng ẩm và chăm sóc nhẹ nhàng; tránh làm sạch quá mức hoặc tự nặn tổn thương.","body":"Da dễ nổi mụn có thể đi kèm bóng dầu, bít tắc hoặc các tổn thương viêm. Mức độ mụn rất khác nhau giữa mỗi người, vì vậy bài viết này chỉ đề cập các nguyên tắc chăm sóc cơ bản, không phải phác đồ điều trị.\n\n**Làm sạch nhẹ nhàng.** Rửa mặt theo nhu cầu, không chà xát mạnh và tránh cố làm da khô kin kít. Dụng cụ cọ rửa hoặc tẩy tế bào chết quá thường xuyên có thể làm da khó chịu hơn.\n\n**Dưỡng ẩm và chống nắng.** Chọn sản phẩm dưỡng ẩm có kết cấu phù hợp, không gây cảm giác quá nặng trên da. Ban ngày dùng kem chống nắng phổ rộng SPF 30 trở lên. Nếu đang sử dụng thuốc trị mụn, cần tuân thủ hướng dẫn về chống nắng và chăm sóc đi kèm.\n\n**Không tự nặn mụn viêm.** Việc nặn hoặc cạy tổn thương có thể làm tăng nguy cơ viêm, thâm và sẹo. Giữ tay và vật dụng tiếp xúc với mặt sạch, thay vỏ gối định kỳ và tránh sản phẩm khiến da kích ứng.\n\nMụn bọc, mụn nang, mụn đau, mụn để lại sẹo hoặc ảnh hưởng tâm lý nên được bác sĩ da liễu đánh giá. Điều trị đúng có thể cần thời gian và theo dõi.","image":"assets/hero-campaign.webp"},{"title":"Skincare tiết kiệm cho sinh viên: Ưu tiên sản phẩm nào trước?","slug":"skincare-tiet-kiem-cho-sinh-vien","keyword":"skincare tiết kiệm","metaDescription":"Cách xây dựng routine chăm sóc da tiết kiệm cho sinh viên, ưu tiên sản phẩm thiết yếu và tránh mua theo trào lưu.","tag":"SKINCARE TỐI GIẢN","summary":"Một routine tiết kiệm nên bắt đầu từ sản phẩm thiết yếu, phù hợp và có thể duy trì lâu dài.","body":"Ngân sách hạn chế không có nghĩa là phải bỏ qua chăm sóc da. Thay vì mua nhiều sản phẩm theo xu hướng, hãy xây dựng routine nhỏ gọn và ưu tiên những bước có ích cho sinh hoạt hằng ngày.\n\n**Ưu tiên ba bước nền tảng.** Một sản phẩm làm sạch dịu nhẹ, một sản phẩm dưỡng ẩm phù hợp và kem chống nắng ban ngày là điểm bắt đầu hợp lý với nhiều người. Không nhất thiết phải mua toner, serum, mặt nạ và nhiều loại kem ngay từ đầu.\n\n**Mua theo nhu cầu, không theo quảng cáo.** Xác định da thường khô, dầu hay hỗn hợp; sau đó chọn kết cấu phù hợp. Kiểm tra dung tích, hạn sử dụng, hướng dẫn và nguồn bán đáng tin cậy. Giá thấp không phải lúc nào cũng đồng nghĩa với tiết kiệm nếu sản phẩm không phù hợp hoặc bị bỏ phí.\n\n**Dùng hết và đánh giá trước khi mua thêm.** Thử từng sản phẩm mới để dễ phát hiện nguyên nhân nếu da phản ứng. Không cần thay routine liên tục khi chưa có lý do rõ ràng.\n\nMột kế hoạch đơn giản, ổn định thường dễ duy trì hơn danh sách dài các món đồ skincare. Nếu có vấn đề da cần điều trị, nên dành ngân sách cho tư vấn chuyên môn thay vì tự mua nhiều sản phẩm cùng lúc.","image":"assets/hero-campaign.webp"}];
function renderArticles(){const box=$('#articles-grid');box.innerHTML=articles.map((a,i)=>`<article class="article-card"><div class="article-thumb">${a.image?`<img src="${esc(a.image)}" alt="">`:'<span>HADA LABO<br>JOURNAL ✦</span>'}</div><div><small>${esc(a.tag||'CHĂM SÓC DA')}</small><h3>${esc(a.title)}</h3><p>${esc(a.summary||'')}</p><a class="article-read-link" href="/kien-thuc/${esc(a.slug)}/">Đọc bài viết →</a></div></article>`).join('');}
function initArticles(){try{const cached=JSON.parse(localStorage.getItem('hlArticlesV1')||'null');if(Array.isArray(cached)&&cached.length)articles=cached;}catch{}renderArticles();$('#save-article').onclick=()=>{const title=$('#article-title').value.trim(),body=$('#article-body').value.trim();if(!title||!body){$('#article-status').textContent='Vui lòng nhập tiêu đề và nội dung bài.';return;}articles.unshift({title,body,summary:$('#article-summary').value.trim(),tag:$('#article-tag').value.trim(),image:$('#article-image').value.trim()});localStorage.setItem('hlArticlesV1',JSON.stringify(articles));renderArticles();$('#article-status').textContent='Đã lưu nháp trên trình duyệt này; xuất JSON để đưa lên web công khai.';};$('#export-articles').onclick=()=>{const blob=new Blob([JSON.stringify(articles,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='articles.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};document.addEventListener('click',e=>{const b=e.target.closest('[data-article]');if(!b)return;const a=articles[Number(b.dataset.article)];$('#article-content').innerHTML=`<p class="eyebrow blue">${esc(a.tag)}</p><h2>${esc(a.title)}</h2>${a.body.split(/\n\s*\n/).map(p=>`<p>${esc(p)}</p>`).join('')}`;$('#article-dialog').showModal()});$('#close-article').onclick=()=>$('#article-dialog').close();}
async function init(){
 try {let r=await fetch('./catalog.json',{cache:'no-store'});if(r.ok){const data=await r.json();for(const [id,p] of Object.entries(data))if(/^[a-zA-Z0-9_-]{2,50}$/.test(id)&&p?.name&&validUrl(p.url))catalog[id]={tone:'sky',form:'tall',...p};}}catch(_){}
 initEditor();renderShowcase();initShop();initArticles();stepTo(1);setMode('camera');
 $$('.mode-button').forEach(btn=>btn.addEventListener('click',()=>{if(state.hasPhoto)retryPhoto();setMode(btn.dataset.mode);}));
 $('#start-camera').addEventListener('click',startCamera);
 $('#take-photo').addEventListener('click',takePhoto);
 $('#select-upload').addEventListener('click',()=>{if(requireConsent())$('#photo-upload').click();});
 $('#photo-upload').addEventListener('change',e=>loadUpload(e.target.files?.[0]));
 $('#photo-left').addEventListener('change',e=>setSideImage('left',e.target.files?.[0]));
 $('#photo-right').addEventListener('change',e=>setSideImage('right',e.target.files?.[0]));
 $('#retry-photo').addEventListener('click',retryPhoto);
 $('#continue-photo').addEventListener('click',()=>{if(state.hasPhoto)stepTo(2);});
 $('#skip-photo').addEventListener('click',skipPhoto);
 $('#back-to-photo').addEventListener('click',()=>stepTo(1));
 $('#skin-form').addEventListener('submit',e=>{e.preventDefault();results(e.currentTarget);});
 $$('.routine-tab').forEach(btn=>btn.addEventListener('click',()=>renderTime(btn.dataset.routine)));
 $('#reset-all').addEventListener('click',resetAll);
 $('#copy-result').addEventListener('click',copyRoutine);
 $('#print-result').addEventListener('click',()=>window.print());
 window.addEventListener('pagehide',stopCamera);
}
document.addEventListener('DOMContentLoaded',init);

