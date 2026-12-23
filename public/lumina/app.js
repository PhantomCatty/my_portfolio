'use strict';
const $ = selector => document.querySelector(selector);
const clips = {
  idle: { poster: 'focus', title: 'Companion mode gameplay recording', description: "A companion experience that sits alongside the player's own activities." },
  streaming: { poster: 'streaming', title: 'Streaming life gameplay recording', description: 'A simulated VTuber broadcast with character performance, audience chat, and streaming controls.' },
  time: { poster: 'resident', title: 'Time and atmosphere gameplay recording', description: 'The game environment across changing time and lighting conditions.' }
};
const states = {
  idle: { status: 'IMPLEMENTED LOGIC', title: 'A character with her own intentions.', description: 'IdleBehaviorTree evaluates configured behaviors and uses their positive utility scores as weights for random selection. Available smart objects, mood, and configured needs affect which actions can occur.', flow: ['Read behavior configuration', 'Evaluate eligibility and utility', 'Draw a weighted selection', 'Execute, release, then reconsider'], detail: 'Despite its name, IdleBehaviorTree currently acts as a utility-based behavior dispatcher. It does not simply choose the highest score.' },
  action: { status: 'IMPLEMENTED LOGIC', title: 'A routine that can hold its place.', description: 'Scheduled streaming and companion focus sessions use dedicated action runners. Configuration resolves the intended behavior, destination, and action sequence. Work and rest are phases inside the same focus session.', flow: ['Resolve configuration and destination', 'Navigate and acquire object ownership', 'Run entry, loop, and transitions', 'Evaluate or exit, then release'], detail: 'ActionStreaming uses ActionStateRunner. ActionFocus and ActionFocusStreaming use FocusActionRunner. A focus setup failure ends character companionship quietly without cancelling the player’s focus timer.' },
  interaction: { status: 'IMPLEMENTED LOGIC', title: 'Make room for the player.', description: 'Player requests can take over from autonomous behavior when interruption is allowed. FollowModule drives following inside the Interaction state, while dialogue and cutscene systems explicitly manage the interaction lifecycle.', flow: ['Receive the interaction request', 'Check whether interruption is allowed', 'Follow or perform the requested beat', 'End explicitly and return to Idle'], detail: 'The automatic interaction watchdog is currently disabled in the controller’s Tick branch. A long conversation is not presented here as a timed interruption.' },
  task: { status: 'RESERVED EXTENSION', title: 'A boundary for future task logic.', description: 'Task is part of the character state contract. In the current controller, its Tick branch is reserved for future quest-driven behavior and contains a TODO.', flow: ['State exists in the enum', 'Task ownership boundary defined', 'Quest behavior branch reserved', 'Implementation evidence pending'], detail: 'This is an architecture extension point, not a completed quest behavior tree. Its inclusion makes the boundary of the current implementation explicit.' },
  cutscene: { status: 'SEPARATE CONTROL STATE', title: 'Give the scene the stage.', description: 'Cutscene hands control to authored Timeline sequences. Autonomous idle behavior and action runners do not run in this branch. Explicit locomotion overrides can still update the presentation.', flow: ['Enter authored sequence control', 'Suspend autonomous behavior', 'Apply authored performance', 'Release control when the scene ends'], detail: 'The source enum includes Cutscene in addition to the four regular states. It is shown separately because it changes who controls the character.' }
};
function setupTabs(selector, activate) {
  const tabs = [...document.querySelectorAll(selector)];
  const select = tab => {
    tabs.forEach(item => { item.setAttribute('aria-selected', String(item === tab)); item.tabIndex = item === tab ? 0 : -1; });
    activate(tab);
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      const vertical = tab.parentElement.getAttribute('aria-orientation') === 'vertical';
      let index;
      if(event.key === 'Home') index = 0;
      else if(event.key === 'End') index = tabs.length - 1;
      else if(event.key === (vertical ? 'ArrowDown' : 'ArrowRight')) index = (i + 1) % tabs.length;
      else if(event.key === (vertical ? 'ArrowUp' : 'ArrowLeft')) index = (i - 1 + tabs.length) % tabs.length;
      if(index !== undefined) { event.preventDefault(); tabs[index].focus(); select(tabs[index]); }
    });
  });
}
setupTabs('[data-clip]', tab => {
  const key = tab.dataset.clip, data = clips[key], video = $('#game-video');
  video.pause(); video.poster = `assets/${data.poster}.webp`; video.src = `assets/${key}.mp4`;
  video.setAttribute('aria-label', data.title); video.load();
  $('#clip-description').textContent = data.description;
  $('#clip-download').href = `assets/${key}.mp4`;
  $('#clip-panel').setAttribute('aria-labelledby', tab.id);
  document.dispatchEvent(new CustomEvent('lumina:clip', {detail:key}));
});
setupTabs('[data-state]', tab => {
  const data = states[tab.dataset.state];
  for(const key of ['status','title','description','detail']) $(`#state-${key}`).textContent = data[key];
  $('#state-flow').replaceChildren(...data.flow.map(text => {const li = document.createElement('li');li.textContent = text;return li;}));
  $('#state-panel').setAttribute('aria-labelledby', tab.id);
  document.dispatchEvent(new CustomEvent('lumina:state', {detail:tab.dataset.state}));
});
const phases = [
  ['Navigating','Find the shared place.','Resolve the configured focus spot, reserve its smart object, and navigate to the destination.','Acquiring','Starting','Locomotion'],
  ['WorkEntering','Arrive once.','Play the configured WorkAnimStart to enter the work position. This is the session’s initial entry, not a repeated step at every phase change.','Retained','Same session','WorkAnimStart'],
  ['Working','Settle into the activity.','Run WorkAnimLoop at the shared focus spot. The character remains in the Action state while the focus session proceeds.','Retained','Same session','WorkAnimLoop'],
  ['RestEntering','A break, without leaving.','RestAnimStart bridges work to rest. It does not use the final work-exit animation or send the character back through navigation.','Retained','Same session','RestAnimStart'],
  ['Resting','Keep the shared rhythm.','Play RestAnimLoop at the same destination. The work/rest transition has preserved the session rather than creating another one.','Retained','Same session','RestAnimLoop'],
  ['WorkResuming','Return to work in place.','RestToWorkAnim bridges back to WorkAnimLoop. The role of this bridge is different from ending the rest session and leaving the spot.','Retained','Same session','RestToWorkAnim'],
  ['Evaluating','Acknowledge the time together.','On natural completion, hold the activity loop, face the player, and enable gaze while the dialogue evaluation and settlement complete.','Retained','Evaluating','Loop + gaze'],
  ['Exiting','An ending that belongs to the session.','Play the final work or rest exit animation, release the object, and clean up. Manual cancellation follows a separate immediate-cleanup path.','Released at end','Finishing','Work / Rest exit']
];
let phase = 0;
function renderPhase() {
  const data = phases[phase];
  ['code','title','description','destination','session','animation'].forEach((key,index) => $(`#phase-${key}`).textContent = data[index]);
  $('#phase-count').textContent = `${String(phase + 1).padStart(2,'0')} / 08`;
  document.querySelectorAll('#phase-track li').forEach((item,i) => {
    item.classList.toggle('current', i === phase); item.classList.toggle('passed', i < phase);
    if(i === phase) item.setAttribute('aria-current','step'); else item.removeAttribute('aria-current');
  });
  $('#sequence-prev').disabled = phase === 0;
  $('#sequence-next').disabled = phase === phases.length - 1;
  document.dispatchEvent(new CustomEvent('lumina:phase', {detail:phase}));
}
$('#sequence-next').addEventListener('click', () => {phase = Math.min(phases.length - 1, phase + 1);renderPhase();});
$('#sequence-prev').addEventListener('click', () => {phase = Math.max(0, phase - 1);renderPhase();});
$('#sequence-reset').addEventListener('click', () => {phase = 0;renderPhase();});
renderPhase();
const media = window.LUMINA_MEDIA || {};
function makeVideo(src, poster, label, captions) {
  const video = document.createElement('video');
  video.controls = true;video.playsInline = true;video.preload = 'none';video.src = src;
  video.poster = poster; video.setAttribute('aria-label',label);
  if(captions){const track = document.createElement('track');track.kind = 'captions';track.srclang = 'en';track.label = 'English';track.src = captions;video.append(track);}
  return video;
}
if(media.characterReel) {
  const slot = $('#character-evidence');
  slot.replaceChildren();
  const label = document.createElement('p');label.className = 'mono';label.textContent = 'CHARACTER SYSTEM / ANNOTATED GAMEPLAY';
  slot.append(label,makeVideo(media.characterReel,media.characterReelPoster,'Annotated character system demonstration',media.characterReelCaptions));
}
if(media.characterTurntable) {
  $('#model-stage').replaceChildren(makeVideo(media.characterTurntable,'assets/selfie.webp','Astalia character model turntable'));
  $('#model-status').textContent = 'Character model turntable. Modeling by Zhenming Duan; original illustration by DaiDie.';
}
if(media.characterModel) {
  const button = document.createElement('button');button.className = 'button primary model-load';button.textContent = 'Load interactive 3D model';
  $('#model-stage').append(button);
  $('#model-status').textContent = 'The 3D model loads only when requested. Web materials may differ from the Unity presentation.';
  button.addEventListener('click',async () => {
    button.disabled = true;button.textContent = 'Loading 3D viewer…';
    const stage = $('#model-stage');
    try {
      await import('./vendor/model-viewer.min.js');
      customElements.get('model-viewer').dracoDecoderLocation = new URL('./vendor/draco/',document.baseURI).href;
      const viewer = document.createElement('model-viewer');
      viewer.setAttribute('alt','Astalia character model by Zhenming Duan');viewer.setAttribute('camera-controls','');viewer.setAttribute('touch-action','pan-y');viewer.setAttribute('shadow-intensity','0.4');viewer.setAttribute('camera-orbit','180deg 80deg 105%');viewer.setAttribute('src',media.characterModel);
      viewer.addEventListener('error',()=>{const p=document.createElement('p');p.className='error';p.textContent='The model could not be loaded. Reload this page to return to the in-game image.';stage.append(p);});
      stage.replaceChildren(viewer);
      const controls=document.createElement('div');controls.className='model-controls';
      const reset=document.createElement('button');reset.className='button';reset.textContent='Reset camera';reset.onclick=()=>{viewer.cameraOrbit='180deg 80deg 105%';viewer.cameraTarget='auto auto auto';viewer.fieldOfView='auto';};
      const rotate=document.createElement('button');rotate.className='button';rotate.textContent='Auto-rotate';rotate.setAttribute('aria-pressed','false');rotate.onclick=()=>{const active=viewer.hasAttribute('auto-rotate');viewer.toggleAttribute('auto-rotate',!active);rotate.setAttribute('aria-pressed',String(!active));};
      controls.append(reset,rotate);stage.append(controls);
    } catch {button.disabled=false;button.textContent='Retry loading 3D viewer';$('#model-status').textContent='3D viewer unavailable. The in-game character image remains visible.';}
  });
}
if(media.characterWireframe) {
  const figure=document.createElement('figure');figure.className='wireframe-link';
  const img=document.createElement('img');img.src=media.characterWireframe;img.alt='Astalia model wireframe and topology';img.loading='lazy';
  const caption=document.createElement('figcaption');caption.textContent='Character model topology / Zhenming Duan';figure.append(img,caption);$('.character-making-copy').append(figure);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('video').forEach(video=>video.pause());});
const navObserver = new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){document.querySelectorAll('.rail a').forEach(a=>{const active=a.hash===`#${entry.target.id}`;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
},{rootMargin:'-10% 0px -60% 0px'});
document.querySelectorAll('#overview,#systems,#origins,#process').forEach(section=>navObserver.observe(section));
