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
 x.save();x.translate(cx,base);x.scale(scale,scale);
 const bob=Math.sin(t*5)*4,headY=-345+bob,shoulder=-220+bob,hip=-105+bob;
 const woman=kind==='woman',skin=woman?'#d99572':'#efbd91',shirt=woman?'#d94f78':'#397ca7',pants=woman?'#5a456c':'#35445c';
 const outline='#34232b';
 // grounded shadow, shoes and articulated legs
 el(0,5,76,13,'#18203155',null);
 const swing=Math.sin(t*(gesture==='run'?13:gesture==='dance'?10:6))*(gesture==='run'?58:gesture==='dance'?42:19);
 if(gesture==='sit'){ln(-20,hip,-66,-48,17,pants);ln(20,hip,55,-48,17,pants);rr(-83,-57,44,19,8,'#302b35',null,0);rr(36,-57,44,19,8,'#302b35',null,0)}
 else if(gesture==='kick'){ln(-20,hip,-34+swing,-8,17,pants);ln(20,hip,82,-75+Math.max(0,Math.sin(t*8))*35,17,pants);rr(-58+swing,-18,43,19,8,'#302b35',null,0);rr(65,-88,43,19,8,'#302b35',null,0)}
 else{ln(-20,hip,-34+swing,-8,17,pants);ln(20,hip,34-swing,-8,17,pants);rr(-58+swing,-18,43,19,8,'#302b35',null,0);rr(19-swing,-18,43,19,8,'#302b35',null,0)}
 // shaped torso, neck and clothing panels
 rr(-24,shoulder-15,48,48,16,skin,outline,5);
 x.fillStyle=shirt;x.strokeStyle=outline;x.lineWidth=9;x.beginPath();
 x.moveTo(-48,shoulder);x.quadraticCurveTo(-72,-174,-49,hip);x.quadraticCurveTo(0,hip+18,49,hip);x.quadraticCurveTo(72,-174,48,shoulder);x.closePath();x.fill();x.stroke();
 // shirt collar, seams and a small signature detail
 x.strokeStyle=woman?'#f6a5bc':'#8fc2db';x.lineWidth=5;x.beginPath();x.moveTo(-18,shoulder+3);x.lineTo(0,shoulder+22);x.lineTo(18,shoulder+3);x.stroke();
 ln(-35,-145,35,-145,3,outline);if(woman){el(0,-130,8,8,'#ffd76b',null)}else{rr(-13,-145,26,25,5,'#e8d9b8',outline,3)}
 // expressive arms with elbows and readable hand shapes
 const wave=Math.sin(t*5)*13;
 function arm(points){for(let i=0;i<points.length-1;i++)ln(points[i][0],points[i][1],points[i+1][0],points[i+1][1],i===0?17:14,skin);const p=points[points.length-1];el(p[0],p[1],12,13,skin,outline,3)}
 if(gesture==='raise'||gesture==='magic'){arm([[-42,shoulder+25],[-78,shoulder-28],[-90,shoulder-118+wave]]);arm([[42,shoulder+25],[78,shoulder-28],[90,shoulder-118-wave]])}
 else if(gesture==='run'){arm([[-42,shoulder+25],[-92,shoulder+55+swing*.25],[-112,shoulder+105+swing*.25]]);arm([[42,shoulder+25],[92,shoulder+55-swing*.25],[112,shoulder+105-swing*.25]])}
 else if(gesture==='point'){arm([[-42,shoulder+25],[-78,shoulder+82],[-95,shoulder+105]]);arm([[42,shoulder+25],[94,shoulder-12],[143,shoulder-42]])}
 else if(gesture==='hip'){arm([[-42,shoulder+25],[-84,shoulder+85],[-53,shoulder+125]]);arm([[42,shoulder+25],[83,shoulder+68],[61,shoulder+113]])}
 else if(gesture==='sleep'){arm([[-42,shoulder+25],[-86,shoulder+12],[-96,shoulder+28]]);arm([[42,shoulder+25],[86,shoulder+12],[96,shoulder+28]])}
 else if(gesture==='wave'){arm([[-42,shoulder+25],[-82,shoulder+65],[-92,shoulder-100+wave]]);arm([[42,shoulder+25],[82,shoulder+65],[104,shoulder+115]])}
 else if(gesture==='phone'){arm([[-42,shoulder+25],[-82,shoulder+68],[-100,shoulder+115]]);arm([[42,shoulder+25],[78,shoulder-15],[70,shoulder-88]])}
 else if(gesture==='clap'){arm([[-42,shoulder+25],[-65,shoulder+5],[-8+Math.sin(t*12)*10,shoulder-10]]);arm([[42,shoulder+25],[65,shoulder+5],[8-Math.sin(t*12)*10,shoulder-10]])}
 else if(gesture==='cry'){arm([[-42,shoulder+25],[-55,shoulder-5],[-30,headY+40]]);arm([[42,shoulder+25],[55,shoulder-5],[30,headY+40]])}
 else if(gesture==='dance'){arm([[-42,shoulder+25],[-82,shoulder-28],[-112,shoulder-95+wave]]);arm([[42,shoulder+25],[82,shoulder-28],[112,shoulder-95-wave]])}
 else if(gesture==='sit'){arm([[-42,shoulder+25],[-80,shoulder+65],[-50,shoulder+100]]);arm([[42,shoulder+25],[80,shoulder+65],[50,shoulder+100]])}
 else if(gesture==='kick'){arm([[-42,shoulder+25],[-86,shoulder-5],[-112,shoulder-48]]);arm([[42,shoulder+25],[86,shoulder+65],[112,shoulder+95]])}
 else{arm([[-42,shoulder+25],[-89,shoulder+72+wave],[-106,shoulder+118+wave]]);arm([[42,shoulder+25],[89,shoulder+72-wave],[106,shoulder+118-wave]])}
 // head, ears, hair silhouette and facial features
 el(-58,headY+3,13,20,skin,outline,4);el(58,headY+3,13,20,skin,outline,4);
 el(0,headY,62,72,skin,outline,6);
 if(woman){
  x.fillStyle='#3b2530';x.strokeStyle=outline;x.lineWidth=4;x.beginPath();x.moveTo(-61,headY-16);x.quadraticCurveTo(-72,headY-91,-5,headY-78);x.quadraticCurveTo(49,headY-92,62,headY-35);x.lineTo(57,headY+56);x.quadraticCurveTo(38,headY+30,44,headY-9);x.quadraticCurveTo(0,headY-28,-48,headY-4);x.lineTo(-54,headY+55);x.closePath();x.fill();x.stroke();
  el(-53,headY+43,15,42,'#3b2530',null);el(53,headY+43,15,42,'#3b2530',null);
 }else{
  x.fillStyle='#392a25';x.strokeStyle=outline;x.lineWidth=4;x.beginPath();x.moveTo(-61,headY-13);x.quadraticCurveTo(-60,headY-91,4,headY-78);x.quadraticCurveTo(59,headY-81,62,headY-25);x.quadraticCurveTo(20,headY-49,-8,headY-39);x.quadraticCurveTo(-35,headY-35,-61,headY-13);x.fill();x.stroke();
 }
 if(emotion==='sleep'){
  ln(-31,headY-5,-12,headY-5,5,outline);ln(12,headY-5,31,headY-5,5,outline);
 }else if(emotion==='shock'){
  el(-23,headY-8,10,13,'#fff',outline,2);el(23,headY-8,10,13,'#fff',outline,2);el(-23,headY-7,4,6,'#25202a',null);el(23,headY-7,4,6,'#25202a',null);el(0,headY+34,12,17,'#682d3b',outline,2);
 }else if(emotion==='cry'){
  el(-23,headY-8,7,9,'#25202a',null);el(23,headY-8,7,9,'#25202a',null);x.strokeStyle=outline;x.lineWidth=5;x.beginPath();x.arc(0,headY+45,19,Math.PI+0.2,Math.PI*2-0.2);x.stroke();el(-35,headY+16,5,12,'#7bd8ff',null);el(35,headY+16,5,12,'#7bd8ff',null);
 }else{
  el(-23,headY-8,7,9,'#25202a',null);el(23,headY-8,7,9,'#25202a',null);
  x.strokeStyle=outline;x.lineWidth=5;x.beginPath();x.arc(0,headY+24,emotion==='angry'?21:25,.15,Math.PI-.15);x.stroke();
 }
 if(emotion==='angry'){ln(-39,headY-31,-12,headY-21,7,outline);ln(12,headY-21,39,headY-31,7,outline)}
 else{ln(-34,headY-28,-12,headY-32,4,outline);ln(12,headY-32,34,headY-28,4,outline)}
 // nose and cheek blush make the face read as an illustrated character
 el(0,headY+10,5,7,'#c98268',null);el(-39,headY+24,10,5,'#e98f8b55',null);el(39,headY+24,10,5,'#e98f8b55',null);
 x.restore();
}
function bug(a,b,t){x.save();x.translate(a+Math.sin(t*8)*9,b+Math.cos(t*7)*7);x.rotate(Math.sin(t*5)*.3);el(0,0,13,7,'#29262c',null);ln(8,-1,22,-9,3);ln(20,-9,28,-18,2);ln(-3,4,-15,16,2);ln(3,4,16,17,2);el(-1,-13,10,5,'#c9e6f2','#59616d',2);el(10,-14,9,5,'#c9e6f2','#59616d',2);x.restore()}
function sceneType(s){if(/tidur|kasur|kamar|nyamuk|terbangun|bantal/i.test(s))return'bedroom';if(/sekolah|kelas|guru|murid|siswa|belajar/i.test(s))return'classroom';if(/lari|jalan|mengejar|berangkat|jalan raya|motor/i.test(s))return'street';if(/taman|pohon|rumput|burung/i.test(s))return'park';return'home'}
function wrap(s,max){let rows=[],line='';for(const word of s.split(/\s+/)){let n=(line+' '+word).trim();if(x.measureText(n).width>max&&line){rows.push(line);line=word}else line=n}if(line)rows.push(line);return rows}
function getVoice(){if(!('speechSynthesis'in window))return null;voiceList=speechSynthesis.getVoices();return voiceList.find(v=>/^id(-|_)/i.test(v.lang))||voiceList.find(v=>/indonesia/i.test(v.name))||null}
function speak(text){if($('cs-narration').value==='none'||!('speechSynthesis'in window))return;const voice=getVoice();if(!voice){status('Voice Indonesia belum tersedia. Aktifkan/pasang suara Bahasa Indonesia di pengaturan HP.');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='id-ID';u.voice=voice;u.rate=.96;u.pitch=1.02;speechSynthesis.speak(u)}
function draw(ts){const ss=scenes(),dur=Number($('cs-speed').value)||4,total=Math.max(1,ss.length)*dur;if(playing&&last)elapsed+=(ts-last)/1000;if(elapsed>=total){elapsed=total;playing=false;if(rec&&rec.state==='recording')rec.stop();else status('Cerita selesai. Tekan Putar untuk mengulang.')}last=ts;const i=Math.min(Math.max(0,ss.length-1),Math.floor(elapsed/dur)),local=elapsed%dur,txt=ss[i]||'Tulis cerita untuk memulai.',s=txt.toLowerCase(),t=ts/1000,kind=sceneType(s);
 if(i!==sceneSpoken&&playing){sceneSpoken=i;if($('cs-narration').value==='tts')speak(txt)}
 x.clearRect(0,0,W,H);x.save();const closeShot=/kaget|terkejut|marah|kesal|menangis|bingung|berbisik/i.test(s),wideShot=/semua|bersama|pemandangan|seluruh|ramai/i.test(s);const zoom=(closeShot?1.2:wideShot?.94:1)+Math.sin(Math.min(1,local/dur)*Math.PI)*.035;x.translate(W/2,H/2);x.scale(zoom,zoom);x.translate(-W/2,-H/2);backdrop(kind,t);
 const sleep=/tidur|terlelap|pulas/.test(s),run=/lari|berlari|mengejar|terburu/.test(s),fall=/jatuh|tersandung|terpeleset/.test(s),cry=/menangis|sedih|kecewa|hancur/.test(s),shock=/kaget|terkejut|diganggu|marah|kesal/.test(s),magic=/ajaib|sakti|cahaya|sihir/.test(s),trap=/botol|tertangkap|menangkap/.test(s),laugh=/tertawa|ketawa|lucu/.test(s),isBug=/nyamuk|serangga|digigit/.test(s),dance=/menari|joget|berdansa|goyang/.test(s),phone=/telepon|ponsel|handphone|chat|pesan/.test(s),eat=/makan|minum|lapar|haus/.test(s),clap=/tepuk|bertepuk|sorak/.test(s),sit=/duduk|bersantai/.test(s),kick=/menendang|tendang/.test(s),gesture=sleep?'sleep':run?'run':dance?'dance':cry?'cry':phone?'phone':eat?'clap':clap?'clap':sit?'sit':kick?'kick':magic?'magic':/lamba|dadah|menyapa/.test(s)?'wave':/angkat|hore|menang/.test(s)?'raise':/kosong|habis|dompet/.test(s)?'hip':/tunjuk|menegur|guru/.test(s)?'point':'walk';
 let cx=kind==='classroom'?165:run?-100+760*Math.min(1,local/dur):kind==='bedroom'?205:245+Math.sin(t*1.7)*12;
 actor(cx,760,t,'man',sleep?'sleep':cry?'cry':shock?'shock':'happy',gesture,1);
 const second=kind==='classroom'||/istri|suami|teman|guru|ayah|ibu|pasangan|mereka/.test(s);
 if(second)actor(kind==='classroom'?405:390,760,t+1.4,'woman',cry?'cry':shock?'angry':laugh?'happy':'happy',kind==='classroom'?'point':cry?'cry':shock?'hip':dance?'dance':phone?'phone':'walk',.82);
 if(isBug||magic||trap)bug(300+Math.sin(t*2)*75,390+Math.cos(t*3)*35,t);
  if(phone){rr(cx+80,480,42,72,8,'#263246','#d9e5f5',4);rr(cx+85,488,32,52,4,'#8ed9ee',null,0);x.fillStyle='#24344b';x.font='bold 13px system-ui';x.textAlign='center';x.fillText('TING!',cx+102,470)}
  if(eat){el(cx+110,590,43,29,'#f0b94f','#5c3b29',4);el(cx+110,580,23,13,'#f6e6bd',null);x.fillStyle='#fff1b9';x.font='bold 24px system-ui';x.textAlign='center';x.fillText('NYAM!',cx+110,530)}
  if(cry){x.fillStyle='#8bdcff';for(let q=0;q<4;q++)el(cx-42+q*28,500+Math.sin(t*9+q)*12,4,10,'#8bdcff',null)}
  if(dance){x.fillStyle='#ffe18a';x.font='bold 34px system-ui';x.textAlign='center';x.fillText('♪  ♫  ♪',270,330)}
  if(kick){x.fillStyle='#fff0a6';x.font='bold 40px system-ui';x.textAlign='center';x.fillText('BOOM!',cx+130,540)}
 if(magic){x.save();x.translate(cx+90,430);x.rotate(t*2);x.shadowColor='#7dff8a';x.shadowBlur=32;x.strokeStyle='#a0ff9b';x.lineWidth=10;x.beginPath();x.moveTo(0,-75);x.lineTo(0,75);x.moveTo(-48,-42);x.lineTo(48,42);x.moveTo(48,-42);x.lineTo(-48,42);x.stroke();x.restore();x.fillStyle='#caffb8';x.font='bold 30px system-ui';x.textAlign='center';x.fillText('ZAP!',cx+90,300)}
 if(trap){rr(390,535,82,185,20,'#9dc7bd99','#e3f0e7',7);rr(410,500,42,40,5,'#a5c4bd','#e3f0e7',5);el(430,650,10,6,'#29262c',null)}
 if(laugh){x.fillStyle='#fff0a6';x.font='bold 48px system-ui';x.textAlign='center';x.fillText('HA HA!',270,400)}
 if(fall){x.save();x.translate(400,680);x.rotate(Math.sin(t*8)*.15);x.fillStyle='#fff0a6';x.font='bold 48px system-ui';x.textAlign='center';x.fillText('DUAR!',0,0);x.restore()}
 // floating impact/sweat marks for expressive moments
 if(shock||run){x.strokeStyle='#fff1b9';x.lineWidth=6;for(let k=0;k<4;k++){let a=t*3+k*Math.PI/2;x.beginPath();x.moveTo(cx+Math.cos(a)*95,430+Math.sin(a)*95);x.lineTo(cx+Math.cos(a)*125,430+Math.sin(a)*125);x.stroke()}}
 x.restore();
 // short animated scene entrance gives every beat a visible transition
 const fade=Math.max(0,1-Math.min(1,local/.28));if(fade>0){x.fillStyle='rgba(8,12,22,'+(fade*.42)+')';x.fillRect(0,0,W,H)}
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