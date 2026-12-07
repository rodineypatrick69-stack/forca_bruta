// Exact aliases only: different equipment and variations must never share a guessed demo.
const hpeMediaCatalog=[
 ['supino-reto-barra',['Supino reto','Supino Reto com Barra']],
 ['supino-reto-halteres',['Supino Reto com Halteres','Supino halter']],
 ['supino-inclinado-barra',['Supino Inclinado com Barra','Supino inclinado']],
 ['supino-inclinado-30-halteres',['Supino Inclinado com Halteres','Supino Inclinado 30']],
 ['supino-declinado-halteres',['Supino Declinado com Halteres']],
 ['supino-sentado-maquina',['Supino Sentado','Supino Sentado na Máquina']],
 ['voador-peitoral',['Voador / Pec Deck / Borboleta','Voador','Peck deck','Voador peitoral']],
 ['crucifixo-crossover-alto',['Crossover na Polia Alta (Puxando de cima para baixo)','Crucifixo Crossover Polia Alta']],
 ['cadeira-extensora',['Cadeira Extensora']],
 ['agachamento-livre-barra',['Agachamento Livre','Agachamento Livre com Barra']],
 ['agachamento-frontal',['Agachamento Frontal','Agachamento Frontal (Front Squat)']],
 ['agachamento-smith',['Agachamento no Smith']],
 ['agachamento-hack',['Agachamento Hack','Hack Machine']],
 ['agachamento-goblet',['Agachamento Goblet','Agachamento Goblet (Halter segurado à frente do peito)']],
 ['belt-squat',['Agachamento com cinto — belt squat','Belt Squat']]
];
function hpeMediaName(name){return String(name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' ')}
const hpeMediaByName=new Map(hpeMediaCatalog.flatMap(([file,names])=>names.map(name=>[hpeMediaName(name),`exercise-media/${file}.mp4`])));
function hpeSafeMedia(url){if(!url)return '';try{const u=new URL(url,location.href);return u.protocol==='https:'||u.origin===location.origin?u.href:''}catch{return ''}}
function hpeExerciseMedia(x){const gif=hpeSafeMedia(x.gif);if(gif)return {url:gif,type:'image'};const video=hpeSafeMedia(x.video);if(video&&/\.(mp4|webm|ogg)$/i.test(new URL(video).pathname))return {url:video,type:'video'};const privateItem=window.HPE_PRIVATE_MEDIA_BY_ID?.[x.mediaId]||window.HPE_PRIVATE_MEDIA_BY_NAME?.[window.hpeExerciseNameKey?.(x.name)];if(privateItem)return {privateId:privateItem.id,type:privateItem.type};const legacyUrl=window.HPE_EXERCISE_DEMOS_BY_ID?.[x.mediaId];if(legacyUrl){const safeLegacy=hpeSafeMedia(legacyUrl);if(safeLegacy)return {url:safeLegacy,type:'image'}}const imported=window.HPE_EXERCISE_DEMOS?.[window.hpeExerciseNameKey?.(x.name)];if(imported){const url=hpeSafeMedia(imported);if(url)return {url,type:'image'}}const file=hpeMediaByName.get(hpeMediaName(x.name));return file?{url:new URL(file,location.href).href,type:'video'}:null}
// These six source files have no animated frames.
const hpeInvalidDemoIds=new Set(["1kCrq9YRYfo8gQ5L7qZz1RG78HSQhz2jM", "15g5PpcacDKqkN7_dwjjow6M-F2EBoKaV", "10C9WYKCqcAo5hGUQwOeFzfxOUZHPUbEN", "1KnzCAzxCQ0vmQ7BfvdRFjuVUAzot1wkZ", "13dma-7i5ZKfKZNO0onzH5N4Txs2aQrEJ", "1o9ZAAGZcPkfXtADkaKUoH4hbEh2RZUss"]);
for(const item of hpeDriveExerciseLibrary){if(hpeInvalidDemoIds.has(item.id))delete window.HPE_EXERCISE_DEMOS[window.hpeExerciseNameKey(item.name)]}
// Reviewed exact equivalents from the Drive collection; never guess equipment.
const hpeDemoAliases={"Kick back":"KICKBACK","Supino reto máquina": "supino horizontal maquina", "Supino reto na máquina": "supino horizontal maquina", "Crucifixo 45º com halter": "CRUCIFIXO INCLINADO COM HALTERES", "Crucifixo 45° com halter": "CRUCIFIXO INCLINADO COM HALTERES", "Crucifixo Reto com Halteres": "dumbbell-chest-fly-muscles", "Elevação lateral na máquina": "lateral-raise-machine", "Face pull": "cable-face-pull", "Facepull": "cable-face-pull", "Face pull (cabo)": "cable-face-pull", "Puxada no rosto": "cable-face-pull", "Rosca direta com barra": "ROSCA DIRETA NA BARRA", "Rosca Direta com Barra W": "ROSCA DIRETA W", "Rosca direta na polia": "ROSCA DIRETA POLIA BAIXA", "Rosca direta polia": "ROSCA DIRETA POLIA BAIXA", "Tríceps barra V": "TRÍCEPS V", "Tríceps Corda na Polia": "TRÍCEPS CORDA", "Tríceps na Polia com Corda": "TRÍCEPS CORDA", "Tríceps Corda no Pulley": "TRÍCEPS CORDA", "TRÍCEPS CORDA POLIA": "TRÍCEPS CORDA", "Stiff com barra": "STIFF BARRA", "Prancha isométrica": "PRANCHA FRONTAL", "Prancha Abdominal": "PRANCHA FRONTAL", "Desenvolvimento Arnold": "ARNOLD PRESS", "Elevação lateral sentado": "LATERAL SENTADO", "Tríceps na maquina": "TRÍCEPS MÁQUINA", "Supino Reto no Smith": "RETO NO SMITH"};
for(const [alias,name] of Object.entries(hpeDemoAliases)){const url=window.HPE_EXERCISE_DEMOS[window.hpeExerciseNameKey(name)];if(url)window.HPE_EXERCISE_DEMOS[window.hpeExerciseNameKey(alias)]=url}
const hpePrivateLoaded=new Map(),hpePrivatePending=new Map();
async function hpePrivateMediaUrl(id){
 if(hpePrivateLoaded.has(id))return hpePrivateLoaded.get(id);
 if(hpePrivatePending.has(id))return hpePrivatePending.get(id);
 const task=(async()=>{
  const item=window.HPE_PRIVATE_MEDIA_BY_ID?.[id];if(!item)throw new Error('Mídia não cadastrada');
  const ext=item.type==='video'?'mp4':'webp',path=`drive/${id}.${ext}`,key=new URL(`hpe-private-media/${id}.${ext}`,location.href).href;
  let cache,response;
  try{cache=await caches.open('hpe-private-media-v1');response=await cache.match(key)}catch{}
  if(!response){
   if(typeof hpeAuth==='undefined'||!hpeAuth)throw new Error('Entre na sua conta para carregar a demonstração');
   const signed=await hpeAuth.storage.from('hpe-exercise-media').createSignedUrl(path,3600);
   if(signed.error||!signed.data?.signedUrl)throw signed.error||new Error('Não foi possível liberar a demonstração');
   response=await fetch(signed.data.signedUrl);
   if(!response.ok)throw new Error(`Falha ao carregar demonstração (${response.status})`);
   try{await cache?.put(key,response.clone())}catch{}
  }
  const url=URL.createObjectURL(await response.blob());hpePrivateLoaded.set(id,url);return url;
 })().finally(()=>hpePrivatePending.delete(id));
 hpePrivatePending.set(id,task);return task;
}
function hpeMediaElement(media,name,large=false){const privateAttr=media.privateId?` data-hpe-private-id="${esc(media.privateId)}"`:'';const source=media.privateId?'':` src="${esc(media.url)}"`;return media.type==='video'?`<video ${large?'controls autoplay':''} muted loop playsinline preload="${large?'auto':'none'}" aria-label="Movimento de ${esc(name)}"${privateAttr}${source} onerror="hpeMediaFailed(this)"></video>`:`<img${privateAttr}${source} alt="Movimento de ${esc(name)}" loading="lazy" onerror="hpeMediaFailed(this)">`}
window.hpeMediaFailed=element=>{const box=element.closest('.hpe-motion');if(box){box.classList.add('unavailable');box.innerHTML='<span>Demonstração indisponível</span>'}else element.replaceWith(Object.assign(document.createElement('p'),{textContent:'Não foi possível carregar a demonstração. Confira sua conexão ou peça ao personal para atualizar o arquivo.'}))};
function hpeMotionSquare(x){const media=hpeExerciseMedia(x);return media?`<button type="button" class="hpe-motion" data-motion-name="${esc(x.name)}" data-motion-url="${esc(media.url||'')}" data-motion-id="${esc(media.privateId||'')}" data-motion-type="${media.type}" aria-label="Ampliar movimento de ${esc(x.name)}">${hpeMediaElement(media,x.name)}<span>⤢ Ampliar</span></button>`:'<div class="hpe-motion unavailable"><span>Demonstração não cadastrada</span></div>'}
const motionDialog=document.createElement('dialog');motionDialog.id='hpe-motion-dialog';motionDialog.innerHTML='<button type="button" class="close" aria-label="Fechar demonstração">×</button><div class="hpe-motion-body"></div>';document.body.append(motionDialog);
let motionTrigger;
function hpeOpenMotion(media,name){motionTrigger=document.activeElement;motionDialog.querySelector('.hpe-motion-body').innerHTML=`<span class="eyebrow">DEMONSTRAÇÃO DO MOVIMENTO</span><h2>${esc(name)}</h2>${hpeMediaElement(media,name,true)}<p>Use a tela na horizontal para visualizar o movimento maior.</p>`;motionDialog.showModal();hpeObservePrivateMedia()}
motionDialog.querySelector('.close').onclick=()=>motionDialog.close();motionDialog.addEventListener('click',event=>{if(event.target===motionDialog){const r=motionDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)motionDialog.close()}});motionDialog.addEventListener('close',()=>{motionDialog.querySelector('.hpe-motion-body').innerHTML='';motionTrigger?.focus()});
document.addEventListener('click',event=>{const b=event.target.closest('button.hpe-motion');if(b)hpeOpenMotion({url:b.dataset.motionUrl,privateId:b.dataset.motionId,type:b.dataset.motionType},b.dataset.motionName)});
function hpeStudentOverview(){return `<section class="card hpe-session-list"><h2>Exercícios do treino</h2><p>Confira séries, repetições e o movimento de cada exercício.</p>${plan().map((x,i)=>`<div class="exercise ${done.has(i)?'motion-complete':''}"><span class="num">${done.has(i)?'✓':i+1}</span><div class="details"><b>${esc(x.name)}</b><p>${x.sets} séries × ${esc(x.reps)} repetições · ${x.weight} kg</p>${x.notes?`<p>${esc(x.notes)}</p>`:''}</div>${hpeMotionSquare(x)}</div>`).join('')}</section>`}
const motionRender=render;render=function(){motionRender();if(document.body.classList.contains('signed-out')||page!=='treinos')return;document.querySelectorAll('#content .exercise').forEach(row=>{if(row.querySelector('.hpe-motion'))return;const name=row.querySelector('.details b')?.textContent;if(!name)return;const item=row.closest('#muscle-exercises')?{name}:plan().find(x=>x.name===name)||{name};row.classList.add('with-motion');row.querySelector('.details').insertAdjacentHTML('beforebegin',hpeMotionSquare(item))});if(role==='aluno'&&workoutStarted){const runner=document.querySelector('.series-runner'),x=plan()[activeExercise];if(runner&&x)runner.querySelector('h2').insertAdjacentHTML('afterend',`<div class="hpe-active-motion">${hpeMotionSquare(x)}</div>`);document.querySelector('.workout-controls')?.insertAdjacentHTML('afterend',hpeStudentOverview())}hpeObserveMotion()};
const hpeMotionObserver=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting)target.play().catch(()=>{});else target.pause()}),{rootMargin:'100px'});
const hpePrivateObserver=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){hpePrivateObserver.unobserve(target);hpeSetPrivateSource(target)}}),{rootMargin:'250px'});
async function hpeSetPrivateSource(element){if(element.dataset.hpeLoading)return;element.dataset.hpeLoading='1';try{const url=await hpePrivateMediaUrl(element.dataset.hpePrivateId);if(!element.isConnected)return;element.src=url;if(element.tagName==='VIDEO'&&element.hasAttribute('autoplay'))element.play().catch(()=>{})}catch{if(element.isConnected)hpeMediaFailed(element)}}
function hpeObservePrivateMedia(){hpePrivateObserver.disconnect();document.querySelectorAll('[data-hpe-private-id]:not([src])').forEach(element=>hpePrivateObserver.observe(element))}
function hpeObserveMotion(){hpeMotionObserver.disconnect();document.querySelectorAll('#content .hpe-motion video').forEach(video=>hpeMotionObserver.observe(video));hpeObservePrivateMedia()}
const motionDemo=window.demo;window.demo=index=>{const x=plan()[index];if(!x)return;const media=hpeExerciseMedia(x);if(media)hpeOpenMotion(media,x.name);else if(x.video)motionDemo(index);else modal(`<h2>${esc(x.name)}</h2><p>Demonstração não cadastrada. Peça ao seu personal para adicionar o GIF ou vídeo deste exercício.</p>`)};
