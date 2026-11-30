// Biblioteca completa das demonstrações recebidas do Drive.
let hpeMediaQuery='',hpeMediaType='',hpeMediaMuscle='',hpeMediaPage=0;
const hpeMediaPageSize=24;
function hpeMediaLibraryScreen(){
 const groups=[...new Set(window.HPE_DRIVE_MEDIA.map(item=>item.muscle).filter(Boolean))].sort((a,b)=>(muscleLibrary[a]?.label||a).localeCompare(muscleLibrary[b]?.label||b,'pt-BR'));
 return `<section class="card hpe-drive-library"><div class="row"><div><span class="eyebrow">BIBLIOTECA HPE</span><h2>Vídeos e GIFs de exercícios</h2></div><span class="tag">${window.HPE_DRIVE_MEDIA.length} demonstrações</span></div><p>Busque um movimento, visualize a execução e adicione ao treino do aluno.</p><div class="hpe-media-filters"><label>Buscar demonstração<input type="search" id="hpe-media-search" placeholder="Ex.: agachamento, supino, tríceps" value="${esc(hpeMediaQuery)}" oninput="hpeFilterDriveMedia()"></label><label>Formato<select id="hpe-media-type" onchange="hpeFilterDriveMedia()"><option value="">Vídeos e GIFs</option><option value="image" ${hpeMediaType==='image'?'selected':''}>GIFs</option><option value="video" ${hpeMediaType==='video'?'selected':''}>Vídeos</option></select></label><label>Grupo muscular<select id="hpe-media-muscle" onchange="hpeFilterDriveMedia()"><option value="">Todos os grupos</option>${groups.map(group=>`<option value="${esc(group)}" ${hpeMediaMuscle===group?'selected':''}>${esc(muscleLibrary[group]?.label||group)}</option>`).join('')}</select></label></div><p id="hpe-media-count" role="status"></p><div id="hpe-media-results" class="hpe-media-grid"></div><div id="hpe-media-pages" class="hpe-media-pages"></div></section>`;
}
function hpeFilterDriveMedia(){hpeMediaQuery=document.querySelector('#hpe-media-search')?.value||'';hpeMediaType=document.querySelector('#hpe-media-type')?.value||'';hpeMediaMuscle=document.querySelector('#hpe-media-muscle')?.value||'';hpeMediaPage=0;hpeRenderDriveMedia()}
function hpeMediaMatches(item){const q=window.hpeExerciseNameKey(hpeMediaQuery);return (!hpeMediaType||item.type===hpeMediaType)&&(!hpeMediaMuscle||item.muscle===hpeMediaMuscle)&&(!q||window.hpeExerciseNameKey(`${item.name} ${item.folder}`).includes(q))}
function hpeRenderDriveMedia(){
 const target=document.querySelector('#hpe-media-results');if(!target)return;
 const matches=window.HPE_DRIVE_MEDIA.filter(hpeMediaMatches),pages=Math.ceil(matches.length/hpeMediaPageSize);
 hpeMediaPage=Math.min(hpeMediaPage,Math.max(0,pages-1));
 document.querySelector('#hpe-media-count').textContent=`${matches.length} demonstrações encontradas`;
 target.innerHTML=matches.slice(hpeMediaPage*hpeMediaPageSize,(hpeMediaPage+1)*hpeMediaPageSize).map(item=>`<article class="hpe-media-card"><div class="hpe-media-thumb">${item.type==='image'?hpeMediaElement({privateId:item.id,type:'image'},item.name):'<span aria-hidden="true">▶</span>'}</div><div class="hpe-media-info"><strong title="${esc(item.name)}">${esc(item.name)}</strong><small>${item.type==='image'?'GIF':'Vídeo'} · ${esc(muscleLibrary[item.muscle]?.label||'Outros exercícios')}</small></div><div class="hpe-media-actions"><button type="button" onclick="hpeOpenDriveMedia('${item.id}')">Visualizar</button><button type="button" class="primary" onclick="hpeAddDriveExercise('${item.id}')">+ Treino</button></div></article>`).join('')||'<div class="empty">Nenhuma demonstração encontrada. Tente outro nome ou grupo.</div>';
 document.querySelector('#hpe-media-pages').innerHTML=pages>1?`<button type="button" onclick="hpeDriveMediaPage(-1)" ${hpeMediaPage===0?'disabled':''}>← Anterior</button><span>Página ${hpeMediaPage+1} de ${pages}</span><button type="button" onclick="hpeDriveMediaPage(1)" ${hpeMediaPage>=pages-1?'disabled':''}>Próxima →</button>`:'';
 hpeObservePrivateMedia();
}
window.hpeFilterDriveMedia=hpeFilterDriveMedia;
window.hpeDriveMediaPage=delta=>{hpeMediaPage+=delta;hpeRenderDriveMedia();document.querySelector('.hpe-drive-library')?.scrollIntoView({block:'start',behavior:'smooth'})};
window.hpeOpenDriveMedia=id=>{const item=window.HPE_PRIVATE_MEDIA_BY_ID?.[id];if(item)hpeOpenMotion({privateId:id,type:item.type},item.name)};
window.hpeAddDriveExercise=id=>{const item=window.HPE_PRIVATE_MEDIA_BY_ID?.[id];if(!item||role!=='personal')return;const name=item.name.slice(0,100);window.editExercise(undefined,{name,sets:3,reps:12,weight:0,rest:60,gif:'',video:'',mediaId:id,muscle:item.muscle,notes:item.name.length>100?item.name:''})};
const hpeOriginalSetTrainingTab=window.setTrainingTab;
window.setTrainingTab=tab=>{if(tab==='midias'){trainingTab=tab;render()}else hpeOriginalSetTrainingTab(tab)};
const hpeMediaLibraryBaseRender=render;
render=function(){
 hpeMediaLibraryBaseRender();
 if(role!=='personal'||page!=='treinos')return;
 const tabs=document.querySelector('.training-tabs'),pane=document.querySelector('#training-pane');if(!tabs||!pane)return;
 tabs.insertAdjacentHTML('beforeend',`<button id="training-tab-midias" role="tab" aria-controls="training-pane" aria-selected="${trainingTab==='midias'}" class="${trainingTab==='midias'?'primary':''}" onclick="setTrainingTab('midias')">Vídeos e GIFs</button>`);
 if(trainingTab!=='midias')return;
 tabs.querySelectorAll('button:not(#training-tab-midias)').forEach(button=>{button.setAttribute('aria-selected','false');button.classList.remove('primary')});
 pane.className='pane-midias';pane.setAttribute('aria-labelledby','training-tab-midias');pane.innerHTML=hpeMediaLibraryScreen();hpeRenderDriveMedia();
};

function hpeTrainingTopButton(){return '<div class="exercise-page-actions"><button type="button" class="exercise-top-button" aria-label="Voltar ao início da criação de treino" onclick="window.scrollTo(0,0)">Voltar ao início</button></div>'}
const hpeReturnToTopOriginalRender=render;
render=function(){hpeReturnToTopOriginalRender();if(role!=='personal'||page!=='treinos')return;const pane=document.querySelector('#training-pane');if(!pane||pane.querySelector('.exercise-page-actions'))return;pane.insertAdjacentHTML('beforeend',hpeTrainingTopButton())};
