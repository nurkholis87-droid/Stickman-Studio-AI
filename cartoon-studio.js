(()=>{
if(document.getElementById('cartoon-studio'))return;
const css="#cartoon-studio{margin-top:18px;padding:16px;border:1px solid #3a4560;border-radius:20px;background:#171e30;color:#fff}#cartoon-studio h2{margin:0 0 6px;font-size:20px}#cartoon-studio p{color:#aab6cc;font-size:12px;line-height:1.5}#cartoon-studio .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}#cartoon-studio canvas{width:100%;height:auto;aspect-ratio:9/16;border-radius:14px;background:#101727}#cartoon-studio input,#cartoon-studio textarea,#cartoon-studio select{width:100%;padding:11px;border:1px solid #405171;border-radius:10px;background:#0d1528;color:#fff;font:inherit}#cartoon-studio textarea{min-height:180px}#cartoon-studio label{display:block;margin:10px 0 5px;font-size:12px;color:#d4dced}#cartoon-studio .actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}#cartoon-studio button{padding:11px;border:0;border-radius:10px;background:#ffd65a;color:#17213b;font-weight:800}#cartoon-studio button.alt{background:#2a3853;color:#fff}#cartoon-studio .status{color:#ffd65a;min-height:20px;font-size:12px}#cartoon-studio .check{display:flex;align-items:center;gap:8px;margin-top:8px}#cartoon-studio .check input{width:auto}#cartoon-studio .hint{padding:9px;border-radius:10px;background:#10182a}@media(max-width:760px){#cartoon-studio .grid{grid-template-columns:1fr}}";
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const root=document.createElement('section');root.id='cartoon-studio';
root.innerHTML='<h2>🎬 Cartoon Comedy Studio — PRO</h2><p>Studio animasi cerita multiadegan dengan karakter konsisten, ekspresi, gerak tubuh, latar dinamis, subtitle, dan narasi perangkat.</p><div class="grid"><div><canvas id="cs-stage" width="540" height="960"></canvas><div class="actions"><button id="cs-play">▶ Putar cerita</button><button class="alt" id="cs-pause">Ⅱ Jeda</button><button id="cs-record">● Rekam video</button><button class="alt" id="cs-download" disabled>Unduh hasil</button><button class="alt" id="cs-voice">🔊 Dengarkan narasi</button><button class="alt" id="cs-stopvoice">Matikan suara</button></div><div class="status" id="cs-status">Studio siap. Isi cerita lalu tekan Putar.</div></div><div><label>Judul cerita</label><input id="cs-title" value="Malam Paling Apes: Nyamuk Sakti"><label>Naskah (satu adegan per baris)</label><textarea id="cs-story">Malam itu, suami dan istri sedang santai di kamar tidur.|Seekor nyamuk nakal datang dan mengganggu mereka.|Suami terbangun kaget, sementara istrinya kesal.|Suami mengangkat tangan, muncul cahaya hijau ajaib.|Nyamuk tertangkap dan masuk ke dalam botol kaca.|Mereka saling menatap lega, lalu tertawa bersama!</textarea><label>Durasi setiap adegan</label><select id="cs-speed"><option value="3">3 detik</option><option value="4" selected>4 detik</option><option value="5">5 detik</option><option value="6">6 detik</option><option value="8">8 detik</option></select><label>Suara narator</label><select id="cs-narration"><option value="tts" selected>Suara Bahasa Indonesia perangkat</option><option value="none">Tanpa narasi</option></select><label class="check"><input id="cs-subtitles" type="checkbox" checked> Tampilkan subtitle pada video</label><label class="check"><input id="cs-mic" type="checkbox"> Rekam suara sekitar/mikrofon (opsional)</label><p class="hint">Catatan audio: browser tidak mengizinkan suara TTS internal langsung dimasukkan ke rekaman canvas. Jika ingin suara TTS ikut terekam, aktifkan mikrofon dan gunakan speaker HP (jangan earphone); hasil tergantung mikrofon dan lingkungan. Ekspor memilih MP4 jika browser mendukung, jika tidak otomatis WebM.</p></div></div>';
const host=document.querySelector('.wrap')||document.body;
const legacy=host.querySelector('.layout');
if(legacy){
 const note=document.createElement('div');
 note.id='legacy-studio-note';
 note.innerHTML='<h2>Studio Klasik</h2><p>Renderer lama tetap tersedia di bawah sebagai pembanding. Untuk membuat cerita kartun, gunakan Cartoon Comedy Studio di atas.</p>';
 note.style.cssText='margin:24px 0 10px;padding:14px 16px;border:1px solid #3a4560;border-radius:14px;background:#111a2c;color:#fff';
 host.insertBefore(root,legacy);
 host.insertBefore(note,legacy);
}else host.appendChild(root);
const $=id=>document.getElementById(id),c=$('cs-stage'),x=c.getContext('2d'),W=540,H=960;
let elapsed=0,last=0,playing=false,raf=0,rec=null,parts=[],blob=null,stream=null,recordTimer=null,sceneSpoken=-1,voiceList=[];
const status=s=>$('cs-status').textContent=s;
const scenes=()=> $('cs-story').value.split(/\n|\|/).map(s=>s.trim()).filter(Boolean).slice(0,16);
function rr(a,b,w,h,r,col,stroke='#382d35',lw=5){x.fillStyle=col;x.strokeStyle=stroke;x.lineWidth=lw;x.beginPath();x.roundRect(a,b,w,h,r);x.fill();if(stroke)x.stroke()}
function ln(a,b,d,e,w=8,col='#30252b'){x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(a,b);x.lineTo(d,e);x.stroke()}
function el(a,b,rx,ry,col,stroke='#382d35',lw=5){x.beginPath();x.ellipse(a,b,rx,ry,0,0,Math.PI*2);x.fillStyle=col;x.fill();if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.stroke()}}
function backdrop(kind,t){
 let g=x.createLinearGradient(0,0,0,H);
 if(kind==='bedroom'){g.addColorStop(0,'#20294a');g.addColorStop(1,'#58658a')}else if(kind==='street'){g.addColorStop(0,'#8bd0f1');g.addColorStop(.7,'#dcebdc');g.addColorStop(1,'#687d75')}else if(kind==='classroom'){g.addColorStop(0,'#c7e0f2');g.addColorStop(1,'#9fb9d0')}else if(kind==='park'){g.addColorStop(0,'#9bd5ee');g.addColorStop(1,'#78a978')}else{g.addColorStop(0,'#29364f');g.addColorStop(1,'#665363')}
 x.fillStyle=g;x.fillRect(0,0,W,H);
 if(kind==='bedroom'){
  el(430,130,48,48,'#f8e5a7',null);rr(28,455,485,260,25,'#70566a','#332b37',10);rr(48,475,195,88,22,'#eee1db','#55464e',5);rr(260,500,220,190,20,'#8c9bb9','#55464e',5);rr(390,280,100,95,15,'#323c58','#d4d9e8',4);x.fillStyle='#ffdf72';x.font='bold 26px system-ui';x.textAlign='center';x.fillText('23:45',440,340);
 }else if(kind==='classroom'){
  rr(35,100,470,285,15,'#eee9d9','#8799a8',7);rr(65,130,410,195,7,'#315b78');x.fillStyle='#fff';x.font='bold 30px system-ui';x.textAlign='center';x.fillText('RUANG KELAS',270,235);for(let i=0;i<3;i++){rr(30+i*170,590,135,90,8,'#b87945','#754d31',5);ln(45+i*170,680,38+i*170,770,12,'#754d31');ln(150+i*170,680,158+i*170,770,12,'#754d31')}
 }else if(kind==='street'){
  for(let i=0;i<4;i++){let bx=i*155-20;rr(bx,300-(i%2)*45,115,390,5,['#d8b5a0','#b8c9d8','#d7c6a2','#b8c2a8'][i]);for(let j=0;j<3;j++)for(let k=0;k<2;k++){x.fillStyle='#edf5f5';x.fillRect(bx+18+k*48,340+j*85,28,43)}}
  x.fillStyle='#555d65';x.fillRect(0,700,W,260);x.strokeStyle='#f8e7a1';x.lineWidth=8;x.setLineDash([35,25]);x.beginPath();x.moveTo(0,825);x.lineTo(W,825);x.stroke();x.setLineDash([]);
 }else if(kind==='park'){
  x.fillStyle='#65966d';x.fillRect(0,650,W,310);for(let i=0;i<5;i++){el(70+i*110,470+(i%2)*40,70,105,'#4f8b61',null);ln(70+i*110,540+(i%2)*40,70+i*110,740,16,'#75513d')}
 }else{
  x.fillStyle='#584555';x.fillRect(0,700,W,260);rr(25,120,145,100,4,'#b38a68','#3b3035',7);x.fillStyle='#33262d';x.font='bold 20px Georgia';x.textAlign='center';x.fillText('SWEET HOME',98,180);rr(370,90,130,270,8,'#172841','#242331',7);el(460,145,23,23,'#f8e5a7',null);rr(22,500,496,250,25,'#705665','#332b37',10);
 }
 // moving atmospheric particles
 for(let i=0;i<9;i++){let px=(i*73+t*(12+i%3)*8)%560,py=(i*119+Math.sin(t+i)*22)%690;x.globalAlpha=.12;x.fillStyle='#fff';el(px,py,2,2,'#fff',null)}x.globalAlpha=1;
}
function actor(cx,base,t,kind,emotion,gesture,scale=1){
 x.save();x.translate(cx,base);x.scale(scale,scale);const bob=Math.sin(t*5)*5,headY=-340+bob,shoulder=-220+bob,hip=-100+bob,skin=kind==='woman'?'#d99a79':'#f0f0f2',shirt=kind==='woman'?'#e889a5':'#8ca7bd';
 // legs
 let swing=Math.sin(t*(gesture==='run'?13:6))*(gesture==='run'?58:20);
 ln(-20,hip,-34+swing,0,15,kind==='woman'?'#bd7890':'#e7e7e7');ln(20,hip,34-swing,0,15,kind==='woman'?'#bd7890':'#e7e7e7');
 // torso and shirt
 x.fillStyle=shirt;x.strokeStyle='#30252b';x.lineWidth=9;x.beginPath();x.moveTo(-48,shoulder);x.quadraticCurveTo(-68,-150,-45,hip);x.quadraticCurveTo(0,hip+20,45,hip);x.quadraticCurveTo(68,-150,48,shoulder);x.closePath();x.fill();x.stroke();
 if(gesture==='raise'||gesture==='magic'){ln(-42,shoulder+25,-80,shoulder-40,16,skin);ln(-80,shoulder-40,-90,shoulder-130+Math.sin(t*5)*10,13,skin);ln(42,shoulder+25,82,shoulder-40,16,skin);ln(82,shoulder-40,90,shoulder-130,13,skin)}
 else if(gesture==='run'){ln(-42,shoulder+25,-95,shoulder+85+swing*.3,16,skin);ln(42,shoulder+25,95,shoulder+85-swing*.3,16,skin)}
 else if(gesture==='point'){ln(-42,shoulder+25,-85,shoulder+90,16,skin);ln(42,shoulder+25,105,shoulder-25,16,skin);ln(105,shoulder-25,150,shoulder-50,9,skin)}
 else if(gesture==='hip'){ln(-42,shoulder+25,-90,shoulder+100,16,skin);ln(42,shoulder+25,83,shoulder+60,16,skin);ln(83,shoulder+60,60,shoulder+115,13,skin)}
 else if(gesture==='sleep'){ln(-42,shoulder+25,-95,shoulder+20,16,skin);ln(42,shoulder+25,95,shoulder+20,16,skin)}
 else{ln(-42,shoulder+25,-95,shoulder+90+Math.sin(t*4)*18,16,skin);ln(42,shoulder+25,95,shoulder+90-Math.sin(t*4)*18,16,skin)}
 // head
 el(0,headY,61,70,skin,'#30252b',6);
 if(kind==='woman'){x.fillStyle='#392830';x.beginPath();x.arc(0,headY-25,63,Math.PI,Math.PI*2);x.lineTo(58,headY+25);x.quadraticCurveTo(35,headY-5,0,headY-2);x.quadraticCurveTo(-38,headY+5,-58,headY+25);x.fill();el(-53,headY+28,16,42,'#392830',null);el(53,headY+28,16,42,'#392830',null)}
 else{x.fillStyle='#4a342d';x.beginPath();x.arc(0,headY-37,59,Math.PI,Math.PI*2);x.lineTo(48,headY-12);x.quadraticCurveTo(0,headY-60,-50,headY-10);x.fill()}
 if(emotion==='sleep'){ln(-30,headY-5,-12,headY-5,5);ln(12,headY-5,30,headY-5,5)}else if(emotion==='shock'){el(-22,headY-8,8,11,'#fff',null);el(22,headY-8,8,11,'#fff',null);el(-22,headY-8,3,5,'#222',null);el(22,headY-8,3,5,'#222',null);el(0,headY+30,11,15,'#592a35',null)}else{el(-22,headY-8,6,8,'#24202a',null);el(22,headY-8,6,8,'#24202a',null);x.beginPath();x.arc(0,headY+20,25,.15,Math.PI-.15);x.strokeStyle='#693a42';x.lineWidth=5;x.stroke()}
 if(emotion==='angry'){ln(-38,headY-31,-12,headY-22,6);ln(12,headY-22,38,headY-31,6)}
 x.restore();
}
function bug(a,b,t){x.save();x.translate(a+Math.sin(t*8)*9,b+Math.cos(t*7)*7);x.rotate(Math.sin(t*5)*.3);el(0,0,13,7,'#29262c',null);ln(8,-1,22,-9,3);ln(20,-9,28,-18,2);ln(-3,4,-15,16,2);ln(3,4,16,17,2);el(-1,-13,10,5,'#c9e6f2','#59616d',2);el(10,-14,9,5,'#c9e6f2','#59616d',2);x.restore()}
function sceneType(s){if(/tidur|kasur|kamar|nyamuk|terbangun|bantal/i.test(s))return'bedroom';if(/sekolah|kelas|guru|murid|siswa|belajar/i.test(s))return'classroom';if(/lari|jalan|mengejar|berangkat|jalan raya|motor/i.test(s))return'street';if(/taman|pohon|rumput|burung/i.test(s))return'park';return'home'}
function wrap(s,max){let rows=[],line='';for(const word of s.split(/\s+/)){let n=(line+' '+word).trim();if(x.measureText(n).width>max&&line){rows.push(line);line=word}else line=n}if(line)rows.push(line);return rows}
function getVoice(){if(!('speechSynthesis'in window))return null;voiceList=speechSynthesis.getVoices();return voiceList.find(v=>/^id(-|_)/i.test(v.lang))||voiceList.find(v=>/indonesia/i.test(v.name))||null}
function speak(text){if($('cs-narration').value==='none'||!('speechSynthesis'in window))return;const voice=getVoice();if(!voice){status('Voice Indonesia belum tersedia. Aktifkan/pasang suara Bahasa Indonesia di pengaturan HP.');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='id-ID';u.voice=voice;u.rate=.96;u.pitch=1.02;speechSynthesis.speak(u)}
function draw(ts){const ss=scenes(),dur=Number($('cs-speed').value)||4,total=Math.max(1,ss.length)*dur;if(playing&&last)elapsed+=(ts-last)/1000;if(elapsed>=total){elapsed=total;playing=false;if(rec&&rec.state==='recording')rec.stop();else status('Cerita selesai. Tekan Putar untuk mengulang.')}last=ts;const i=Math.min(Math.max(0,ss.length-1),Math.floor(elapsed/dur)),local=elapsed%dur,txt=ss[i]||'Tulis cerita untuk memulai.',s=txt.toLowerCase(),t=ts/1000,kind=sceneType(s);
 if(i!==sceneSpoken&&playing){sceneSpoken=i;if($('cs-narration').value==='tts')speak(txt)}
 x.clearRect(0,0,W,H);x.save();const zoom=1+Math.sin(Math.min(1,local/dur)*Math.PI)*.035;x.translate(W/2,H/2);x.scale(zoom,zoom);x.translate(-W/2,-H/2);backdrop(kind,t);
 const sleep=/tidur|terlelap|pulas/.test(s),run=/lari|berlari|mengejar|terburu/.test(s),fall=/jatuh|tersandung|terpeleset/.test(s),shock=/kaget|terkejut|diganggu|marah|kesal/.test(s),magic=/ajaib|sakti|cahaya|sihir/.test(s),trap=/botol|tertangkap|menangkap/.test(s),laugh=/tertawa|ketawa|lucu/.test(s),isBug=/nyamuk|serangga|digigit/.test(s),gesture=sleep?'sleep':run?'run':magic?'magic':/angkat|hore|menang/.test(s)?'raise':/kosong|habis|dompet/.test(s)?'hip':/tunjuk|menegur|guru/.test(s)?'point':'walk';
 let cx=kind==='classroom'?165:run?-100+760*Math.min(1,local/dur):kind==='bedroom'?205:245+Math.sin(t*1.7)*12;
 actor(cx,760,t,'man',sleep?'sleep':shock?'shock':'happy',gesture,1);
 const second=kind==='classroom'||/istri|suami|teman|guru|ayah|ibu|pasangan|mereka/.test(s);
 if(second)actor(kind==='classroom'?405:390,760,t+1.4,'woman',shock?'angry':'happy',kind==='classroom'?'point':'walk',.82);
 if(isBug||magic||trap)bug(300+Math.sin(t*2)*75,390+Math.cos(t*3)*35,t);
 if(magic){x.save();x.translate(cx+90,430);x.rotate(t*2);x.shadowColor='#7dff8a';x.shadowBlur=32;x.strokeStyle='#a0ff9b';x.lineWidth=10;x.beginPath();x.moveTo(0,-75);x.lineTo(0,75);x.moveTo(-48,-42);x.lineTo(48,42);x.moveTo(48,-42);x.lineTo(-48,42);x.stroke();x.restore();x.fillStyle='#caffb8';x.font='bold 30px system-ui';x.textAlign='center';x.fillText('ZAP!',cx+90,300)}
 if(trap){rr(390,535,82,185,20,'#9dc7bd99','#e3f0e7',7);rr(410,500,42,40,5,'#a5c4bd','#e3f0e7',5);el(430,650,10,6,'#29262c',null)}
 if(laugh){x.fillStyle='#fff0a6';x.font='bold 48px system-ui';x.textAlign='center';x.fillText('HA HA!',270,400)}
 if(fall){x.save();x.translate(400,680);x.rotate(Math.sin(t*8)*.15);x.fillStyle='#fff0a6';x.font='bold 48px system-ui';x.textAlign='center';x.fillText('DUAR!',0,0);x.restore()}
 // floating impact/sweat marks for expressive moments
 if(shock||run){x.strokeStyle='#fff1b9';x.lineWidth=6;for(let k=0;k<4;k++){let a=t*3+k*Math.PI/2;x.beginPath();x.moveTo(cx+Math.cos(a)*95,430+Math.sin(a)*95);x.lineTo(cx+Math.cos(a)*125,430+Math.sin(a)*125);x.stroke()}}
 x.restore();
 // cinematic title, scene counter and subtitles
 rr(18,18,504,58,14,'#191b2ddd','#f2d9b5',3);x.fillStyle='#fff3da';x.font='bold 21px system-ui';x.textAlign='center';x.fillText(($('cs-title').value||'CARTOON STORY').slice(0,38),270,54);
 rr(20,790,500,8,4,'#5b5662',null);rr(20,790,500*Math.min(1,elapsed/total),8,4,'#f3d28b',null);
 if($('cs-subtitles').checked){rr(18,818,504,120,18,'#101522ed','#e3c9b0',3);x.fillStyle='#f6d79d';x.font='bold 14px system-ui';x.fillText('ADEGAN '+(i+1)+' / '+Math.max(1,ss.length),270,844);x.fillStyle='#fff';x.font='bold 21px system-ui';wrap(txt,455).slice(0,2).forEach((r,j)=>x.fillText(r,270,880+j*28))}
 if(playing)raf=requestAnimationFrame(draw)}
function play(){if(!scenes().length){status('Isi naskah minimal satu adegan.');return}if(elapsed>=scenes().length*(Number($('cs-speed').value)||4))elapsed=0;playing=true;last=0;sceneSpoken=-1;cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);status('Cerita sedang diputar…')}
function pause(){playing=false;cancelAnimationFrame(raf);if('speechSynthesis'in window)speechSynthesis.cancel();status('Animasi dijeda.')}
$('cs-play').onclick=play;$('cs-pause').onclick=pause;$('cs-voice').onclick=()=>{if(!scenes().length)return;let i=Math.min(scenes().length-1,Math.floor(elapsed/(Number($('cs-speed').value)||4)));speak(scenes()[i]||'')};$('cs-stopvoice').onclick=()=>{if('speechSynthesis'in window)speechSynthesis.cancel();status('Narasi dihentikan.')};
$('cs-record').onclick=async()=>{if(rec&&rec.state==='recording'){rec.stop();return}if(!c.captureStream||!window.MediaRecorder){status('Perekaman tidak didukung browser ini.');return}parts=[];stream=c.captureStream(30);if($('cs-mic').checked){try{const mic=await navigator.mediaDevices.getUserMedia({audio:true});mic.getAudioTracks().forEach(track=>stream.addTrack(track));status('Mikrofon aktif. Untuk menangkap suara narator, gunakan speaker HP, bukan earphone.')}catch(e){status('Izin mikrofon ditolak; video direkam tanpa audio.')}}let mime='';for(const m of ['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'])if(MediaRecorder.isTypeSupported(m)){mime=m;break}try{rec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined)}catch(e){stream.getTracks().forEach(t=>t.stop());status('Format rekaman tidak didukung perangkat.');return}rec.ondataavailable=e=>{if(e.data&&e.data.size)parts.push(e.data)};rec.onstop=()=>{blob=new Blob(parts,{type:rec.mimeType||mime||'video/webm'});stream.getTracks().forEach(track=>track.stop());stream=null;$('cs-download').disabled=!blob.size;$('cs-record').textContent='● Rekam video';pause();status(blob.size?'Rekaman selesai. Format: '+(blob.type.includes('mp4')?'MP4':'WebM')+'.':'Rekaman kosong; coba lagi.')};elapsed=0;sceneSpoken=-1;playing=true;last=0;rec.start(500);cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);$('cs-record').textContent='■ Hentikan rekaman';status('Merekam animasi. Pastikan suara TTS terdengar melalui speaker jika mikrofon diaktifkan.');recordTimer=setTimeout(()=>{if(rec&&rec.state==='recording')rec.stop()},Math.max(1,scenes().length*(Number($('cs-speed').value)||4))*1000+1000)};
$('cs-download').onclick=()=>{if(!blob)return;const a=document.createElement('a'),url=URL.createObjectURL(blob),ext=blob.type.includes('mp4')?'mp4':'webm';a.href=url;a.download='cartoon-comedy-story.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)};
draw(0);
})();