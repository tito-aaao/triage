// Inicio de la app, audio/volumen, menú de ajustes, trucos y ranking local

// --- FUNCIONES CORE Y BLINDAJE ---
function syncVolumeUI(val) {
    const pct = Math.round(val * 100);
    ['vol-slider-settings', 'vol-slider-pause'].forEach(id => {
        let el = document.getElementById(id);
        if (el) el.value = pct;
    });
    ['vol-label-settings', 'vol-label-pause'].forEach(id => {
        let el = document.getElementById(id);
        if (el) el.innerText = pct + '%';
    });
}

function applySavedVolume() {
    try {
        let savedVol = localStorage.getItem('gameVolume');
        let vol = (savedVol !== null) ? parseFloat(savedVol) : 0.6;

        previousVolume = vol;

        let isMuted = (vol === 0);
        ['bg-music', 'end-music'].forEach(id => {
            let audioEl = document.getElementById(id);
            if (audioEl) { audioEl.volume = vol; audioEl.muted = isMuted; }
        });
        syncVolumeUI(vol);
    } catch(e) { console.error("Error cargando volumen:", e); }
}

function applySavedCheats() {
    try {
        let savedSpeed = sessionStorage.getItem('cheatSpeed');
        if (savedSpeed) cheatSpeed = parseInt(savedSpeed) || 1;
        let savedGodMode = sessionStorage.getItem('cheatGodMode');
        if (savedGodMode === 'true') cheatGodMode = true;
        let savedPickNext = sessionStorage.getItem('cheatPickNext');
        if (savedPickNext === 'true') cheatPickNext = true;

        const btnSpeed = document.getElementById('btn-cheat-speed');
        const btnGod = document.getElementById('btn-cheat-god');
        const btnPick = document.getElementById('btn-cheat-pick');
        if(btnSpeed && cheatSpeed === 2) { btnSpeed.innerText = t('speed_cheat_on'); btnSpeed.style.color = "#0f0"; }
        if(btnGod && cheatGodMode) { btnGod.innerText = t('god_cheat_on'); btnGod.style.color = "#0f0"; }
        if(btnPick && cheatPickNext) { btnPick.innerText = t('pick_battles_on'); btnPick.style.color = "#0f0"; }
        if(cheatPickNext) {
            const panel = document.getElementById('panel-pick-next');
            if (panel) panel.classList.remove('hidden');
        }
    } catch(e) {}
}

function scaleGameContainer() {
    const container = document.getElementById('game-container');
    if (!container) return;
    const BASE_W = 720, BASE_H = 640;
    const scale = Math.min(window.innerWidth / BASE_W, window.innerHeight / BASE_H);
    const offsetX = (window.innerWidth  - BASE_W * scale) / 2;
    const offsetY = (window.innerHeight - BASE_H * scale) / 2;
    // Usar translate3d para activar aceleración de hardware y reducir aliasing
    container.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${scale})`;
    container.style.WebkitTransform = `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${scale})`;
    container.style.WebkitFontSmoothing = 'antialiased';
    // Aviso móvil
    const isMobile = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    const notice = document.getElementById('mobile-notice');
    if (notice) notice.style.display = (isMobile && !localStorage.getItem('urgencias_mobileNoticeDismissed')) ? 'block' : 'none';
}

function initApp() {
    // Forzar reflow para asegurar renderizado correcto
    const container = document.getElementById('game-container');
    if (container) {
        container.style.willChange = 'transform';
        container.offsetHeight; // Fuerza reflow
    }
    scaleGameContainer();
    window.addEventListener('resize', scaleGameContainer);
    applySavedVolume();
    applySavedCheats();

    document.addEventListener('keydown', (e) => {
        // EVITAR QUE ESPACIO/ENTER ACTIVE EL ÚLTIMO BOTÓN PRESIONADO
        if ((e.key === ' ' || e.code === 'Space' || e.key === 'Enter') && document.activeElement.tagName !== 'INPUT') {
            if(document.activeElement) document.activeElement.blur();
        }

        // ESC / P → PAUSA durante una run activa
        if (e.key === 'Escape' || e.key === 'Esc' || e.key === 'p' || e.key === 'P') {
            let gameScreen = document.getElementById('game-screen');
            let pauseModal = document.getElementById('pause-modal');
            if (gameScreen && !gameScreen.classList.contains('hidden') && !inTutorial) {
                if (pauseModal && !pauseModal.classList.contains('hidden')) {
                    resumeGame();
                } else {
                    openPauseMenu();
                }
                return;
            }
        }

        // SOLO ESPACIO Y ENTER AVANZAN DIÁLOGOS/TRANSICIONES
        let isAdvanceKey = (e.key === ' ' || e.code === 'Space' || e.key === 'Enter');

        let pressScreen = document.getElementById('intro-press');
        let preClick = document.getElementById('intro-pre-click');
        
        if(isAdvanceKey && preClick && !preClick.classList.contains('hidden')) {
            unlockAudioAndStart();
            return;
        }

        if(isAdvanceKey && pressScreen && !pressScreen.classList.contains('hidden')){
            handleStartAction(e);
            return;
        }
        // Avanzar prólogo exterior con teclado
        let prologueScr = document.getElementById('prologue-screen');
        if(isAdvanceKey && prologueScr && !prologueScr.classList.contains('hidden')) {
            advancePrologue();
            return;
        }

        let tutoDark = document.getElementById('tutorial-darkness');
        if(isAdvanceKey && inTutorial && tutoDark && !tutoDark.classList.contains('hidden')){
            nextTutorialStep();
            return;
        }
        let gameScreen = document.getElementById('game-screen');
        if(gameScreen && !gameScreen.classList.contains('hidden') && !inTutorial) {
            // Escena intro Garrado: solo avanzar diálogo, sin diagnóstico
            if(storyGarradoIntro) {
                if(isAdvanceKey) advanceGarradoTriage();
                return;
            }
            if(gamePhase === 'reading' && canClick) {
                if(e.key === '1') diagnose('C1');
                else if(e.key === '2') diagnose('C2');
                else if(e.key === '3') diagnose('C3');
                else if(e.key === '4') diagnose('ALTA');
                else if(isAdvanceKey) handleScreenClick();
            } else if(isAdvanceKey) {
                handleScreenClick();
            }
        }
    });

    let preClick = document.getElementById('intro-pre-click');
    if(preClick) {
        preClick.addEventListener('click', unlockAudioAndStart);
    }

    if(sessionStorage.getItem('skipIntro') === 'true') {
        sessionStorage.removeItem('skipIntro');
        if(preClick) preClick.classList.add('hidden');
        let menu = document.getElementById('main-menu');
        if(menu) menu.classList.remove('hidden');
        let audioEl = document.getElementById('bg-music');
        if(audioEl && audioEl.volume > 0 && !audioEl.muted) {
            audioEl.currentTime = 0;
            audioEl.play().catch(e=>{});
        }
        return;
    }
}

let hasUnlocked = false;
function unlockAudioAndStart() {
    if(hasUnlocked) return;
    hasUnlocked = true;

    let preClick = document.getElementById('intro-pre-click');
    if(preClick) preClick.classList.add('hidden');

    try { 
        initAudio(); 
        let qs = document.getElementById('quack-sfx'); 
        if(qs) qs.play().catch(e=>{}); 
        let np = document.getElementById('nuevapalabra-sfx'); 
        if(np) np.load(); 
    } catch(e){}
    
    let logo = document.getElementById('intro-logo');
    if(logo) logo.classList.remove('hidden');
    
    setTimeout(() => {
        if(logo) logo.classList.add('hidden');
        let disc = document.getElementById('intro-disclaimer');
        if(disc) disc.classList.remove('hidden');
        setTimeout(() => {
            if(disc) disc.classList.add('hidden');
            triggerAmbulance(); 
        }, 3000);
    }, 2000);
}

function triggerAmbulance() {
    let press = document.getElementById('intro-press');
    if(press) press.classList.add('hidden');
    const ambScreen = document.getElementById('intro-ambulance');
    if(ambScreen) ambScreen.classList.remove('hidden');
    
    try {
        initAudio();
        let sfx = document.getElementById('amb-sfx');
        if(sfx) sfx.play().catch(e=>{});
    } catch(err) { console.log("Audio autoplay bloqueado"); }

    const ambImg = document.getElementById('ambulance-container');
    if(ambImg) ambImg.classList.add('drive-ambulance');
    
    setTimeout(() => {
        if(ambScreen) ambScreen.classList.add('hidden');
        let menu = document.getElementById('main-menu');
        if(menu) menu.classList.remove('hidden');
        let audioEl = document.getElementById('bg-music');
        if(audioEl) {
            audioEl.currentTime = 0;
            if(audioEl.volume > 0 && !audioEl.muted) audioEl.play().catch(e=>{});
        }
    }, 2500); // ambulancia sale de pantalla ~2s, menú aparece 0.5s después
}

function toggleMute() {
    try { playSFX('click'); } catch(e) {}
    let bgm = document.getElementById('bg-music');
    let currentVol = bgm ? bgm.volume : (parseFloat(localStorage.getItem('gameVolume')) ?? 0.6);
    let isMuted = bgm ? bgm.muted : false;
    if (isMuted || currentVol === 0) {
        let volToSet = previousVolume > 0 ? previousVolume : 0.6;
        setVolume(volToSet);
    } else {
        previousVolume = currentVol;
        setVolume(0);
    }
}

function setVolumeFromSlider(pct) {
    let val = parseInt(pct) / 100;
    if (val > 0) previousVolume = val;
    setVolume(val, true);
}

function setVolume(val, silent) {
    if(val > 0 && !silent) { try { playSFX('click'); } catch(e) {} }
    let isMuted = (val === 0);

    ['bg-music', 'end-music'].forEach(id => {
        let audioEl = document.getElementById(id);
        if (audioEl) { audioEl.volume = val; audioEl.muted = isMuted; }
    });

    // Si se desmutea, reanudar la música de fondo si está parada
    if (val > 0) {
        let bgm = document.getElementById('bg-music');
        let endm = document.getElementById('end-music');
        // Tocar la que corresponde según el contexto (solo si está parada)
        if (bgm && bgm.paused && !endm.paused === false) {
            bgm.play().catch(e=>{});
        }
    }

    syncVolumeUI(val);
    localStorage.setItem('gameVolume', val);
}

function initAudio() {
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playSFX(type) {
    initAudio(); const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    if(type === 'click') { 
        osc.type = 'triangle'; osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.1);
        gain.gain.setValueAtTime(0.2, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now); osc.stop(now + 0.1); 
    } else if(type === 'alarm') {
        osc.type = 'square'; for(let i=0; i<6; i++) { osc.frequency.setValueAtTime(800, now + (i*0.25)); osc.frequency.setValueAtTime(600, now + (i*0.25) + 0.125); }
        gain.gain.setValueAtTime(0.02, now); osc.start(now); osc.stop(now + 1.5);
    } else if(type === 'bell') {
        osc.type = 'triangle'; osc.frequency.setValueAtTime(800, now); osc.frequency.exponentialRampToValueAtTime(100, now + 2);
        gain.gain.setValueAtTime(0.3, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 2);
        osc.start(now); osc.stop(now + 2);
    } else if(type === 'denied') {
        osc.type = 'sawtooth'; osc.frequency.setValueAtTime(100, now); osc.frequency.setValueAtTime(80, now + 0.1);
        gain.gain.setValueAtTime(0.2, now); gain.gain.linearRampToValueAtTime(0.01, now + 0.2);
        osc.start(now); osc.stop(now + 0.2);
    } else if(type === 'gibberish_phone') {
        // Efecto de voz por teléfono: bandpass + distorsión
        osc.disconnect(); // quitar conexión directa osc→gain, usar cadena con filtro
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass'; filter.frequency.value = 1200; filter.Q.value = 1.2;
        const ws = audioCtx.createWaveShaper();
        const curve = new Float32Array(256);
        for(let j=0;j<256;j++){const x=(j*2/255)-1; curve[j]=(Math.PI+80)*x/(Math.PI+80*Math.abs(x));} ws.curve=curve;
        osc.connect(filter); filter.connect(ws); ws.connect(gain); // gain sigue conectado a destination
        osc.type = 'sawtooth'; let baseP = 380;
        for(let i=0; i<7; i++) { osc.frequency.setValueAtTime(baseP+(Math.random()*80-40), now+(i*0.07)); gain.gain.setValueAtTime(0.12, now+(i*0.07)); gain.gain.linearRampToValueAtTime(0, now+(i*0.07)+0.04); }
        osc.start(now); osc.stop(now+0.55);
        return;
    } else if(type.startsWith('gibberish')) {
        osc.type = 'square'; let base = type.includes('_f') ? 400 : 200;
        for(let i=0; i<6; i++) { osc.frequency.setValueAtTime(base + (Math.random()*60-30), now + (i*0.08)); gain.gain.setValueAtTime(0.05, now + (i*0.08)); gain.gain.linearRampToValueAtTime(0, now + (i*0.08) + 0.05); }
        osc.start(now); osc.stop(now + 0.5);
    }
}

function openSettingsMenu() {
    try { playSFX('click'); } catch(e){}
    let m = document.getElementById('settings-menu');
    if(m) m.classList.remove('hidden');
}
function closeSettingsMenu() {
    try { playSFX('click'); } catch(e){}
    let m = document.getElementById('settings-menu');
    if(m) m.classList.add('hidden');
}
function checkCheatPassword() {
    try { playSFX('click'); } catch(e){}
    let pass = prompt(currentLang === 'en' ? "Enter admin password:" : "Ingrese contraseña de administrador:");
    if(pass === "CUCIPIOPIO123") {
        document.getElementById('settings-menu').classList.add('hidden');
        document.getElementById('cheats-menu').classList.remove('hidden');
    } else if (pass !== null) {
        alert(currentLang === 'en' ? "Incorrect password." : "Contraseña incorrecta.");
    }
}
function closeCheatsMenu() {
    try { playSFX('click'); } catch(e){}
    document.getElementById('cheats-menu').classList.add('hidden');
    document.getElementById('settings-menu').classList.remove('hidden');
}
function toggleSpeedCheat() {
    try { playSFX('click'); } catch(e){}
    if(cheatSpeed === 1) {
        cheatSpeed = 2;
        cheatsUsedThisRun = true;
        document.getElementById('btn-cheat-speed').innerText = t('speed_cheat_on');
        document.getElementById('btn-cheat-speed').style.color = "#0f0";
    } else {
        cheatSpeed = 1;
        document.getElementById('btn-cheat-speed').innerText = t('speed_cheat_off');
        document.getElementById('btn-cheat-speed').style.color = "#fff";
    }
    sessionStorage.setItem('cheatSpeed', cheatSpeed);
}
function toggleGodCheat() {
    try { playSFX('click'); } catch(e){}
    cheatGodMode = !cheatGodMode;
    if(cheatGodMode) {
        cheatsUsedThisRun = true;
        document.getElementById('btn-cheat-god').innerText = t('god_cheat_on');
        document.getElementById('btn-cheat-god').style.color = "#0f0";
    } else {
        document.getElementById('btn-cheat-god').innerText = t('god_cheat_off');
        document.getElementById('btn-cheat-god').style.color = "#fff";
    }
    sessionStorage.setItem('cheatGodMode', cheatGodMode);
}

function togglePickNextCheat() {
    try { playSFX('click'); } catch(e){}
    cheatPickNext = !cheatPickNext;
    if (cheatPickNext) cheatsUsedThisRun = true;
    sessionStorage.setItem('cheatPickNext', cheatPickNext);
    const btn = document.getElementById('btn-cheat-pick');
    if (cheatPickNext) {
        if (btn) { btn.innerText = t('pick_battles_on'); btn.style.color = '#0f0'; }
        const panel = document.getElementById('panel-pick-next');
        if (panel) { panel.classList.remove('hidden'); panel.classList.remove('pick-open'); }
        refreshPickNextPanel();
    } else {
        if (btn) { btn.innerText = t('pick_battles_off'); btn.style.color = '#fff'; }
        const panel = document.getElementById('panel-pick-next');
        if (panel) { panel.classList.remove('pick-open'); panel.classList.add('hidden'); }
        forcedNextPatient = null;
    }
}

function togglePickPanel() {
    const panel = document.getElementById('panel-pick-next');
    if (panel) panel.classList.toggle('pick-open');
}

function refreshPickNextPanel() {
    const panel = document.getElementById('panel-pick-next');
    if (!panel || !cheatPickNext) return;
    const titleEl = panel.querySelector('.panel-title');
    if (titleEl) titleEl.innerHTML = t('pick_next_title');
    const list = document.getElementById('pick-next-list');
    if (!list) return;
    list.innerHTML = '';
    if (isShiftOver) {
        const msg = document.createElement('div');
        msg.className = 'pick-disabled-msg';
        msg.textContent = t('pick_shift_over');
        list.appendChild(msg);
        return;
    }
    const allCases = baseCases;
    allCases.forEach(function(c, idx) {
        const item = document.createElement('div');
        item.className = 'pick-item' + (c.special ? ' pick-special' : '');
        const isSelected = forcedNextPatient && forcedNextPatient.name === c.name;
        if (isSelected) item.classList.add('pick-selected');
        const demoClean = c.demo ? c.demo.replace(/<br>/gi, ' | ').replace(/<[^>]+>/g, '') : '';
        item.innerHTML = '<span>' + c.name + (c.special ? ' \u2605' : '') + '</span><span style="color:#555; font-size:7px;">' + demoClean + '</span>';
        if (isSelected) {
            item.innerHTML += ' <span style="color:#ff8800; font-size:7px;">' + t('pick_selected') + '</span>';
        }
        item.addEventListener('click', function(e) { e.stopPropagation(); pickNextPatient(idx); });
        list.appendChild(item);
    });
}

function pickNextPatient(idx) {
    try { playSFX('click'); } catch(e){}
    const c = baseCases[idx];
    if (!c) return;
    forcedNextPatient = JSON.parse(JSON.stringify(c));
    forcedNextPatient = localizeCase(forcedNextPatient);
    forcedNextPatient.assignedImg = c.fixedImg || forcedNextPatient.assignedImg || 1;
    forcedNextPatient.historyUsed = false;
    forcedNextPatient.examUsed = false;
    forcedNextPatient.assistantUsed = false;
    refreshPickNextPanel();
}

async function saveScoreAndExit() {
    try { playSFX('click'); } catch(e){}
    let pct = parseInt(sessionStorage.getItem('finalPct')) || 0;
    let money = parseInt(sessionStorage.getItem('finalMoney')) || 0;
    let name = document.getElementById('player-name-input').value.trim().toUpperCase() || 'ANÓNIMO';

    // Deshabilitar botón mientras se guarda
    let saveBtn = document.querySelector('#signature-modal button[onclick="saveScoreAndExit()"]');
    if (saveBtn) { saveBtn.disabled = true; saveBtn.innerText = '...'; }

    // Intentar cargar ranking desde Firebase, si no cae a localStorage
    let ranking = (await loadRankingOnline()) || JSON.parse(localStorage.getItem('urgenciasRanking')) || [];
    let newEntry = { name: name, pct: pct, money: money, timestamp: Date.now() };
    ranking.push(newEntry);
    ranking.sort((a, b) => { if(b.money !== a.money) return b.money - a.money; return b.pct - a.pct; });
    let newlyAddedIndex = ranking.findIndex(r => r.timestamp === newEntry.timestamp);
    if (newlyAddedIndex >= 10) newlyAddedIndex = -1;
    ranking = ranking.slice(0, 10).map(r => ({name: r.name, pct: r.pct, money: r.money}));

    // Guardar en Firebase (online) y localStorage (offline fallback)
    await saveRankingOnline(ranking);
    localStorage.setItem('urgenciasRanking', JSON.stringify(ranking));

    document.getElementById('signature-modal').classList.add('hidden');
    justFinishedRun = true;
    openLeaderboard(newlyAddedIndex);
}

function skipScoreAndExit() { 
    try { playSFX('click'); } catch(e){} 
    resetAndGoToMenu(); 
}

async function openLeaderboard(highlightIdx = -1) {
    try { playSFX('click'); } catch(e){}
    let content = document.getElementById('leaderboard-content');
    document.getElementById('leaderboard-modal').classList.remove('hidden');
    // Mostrar cargando mientras se trae el ranking online
    if (FIREBASE_DB_URL) {
        content.innerHTML = `<p style='text-align:center; color:#aaa; margin-top:20px;'>${currentLang === 'en' ? 'Loading...' : 'Cargando...'}</p>`;
    }
    let ranking = (await loadRankingOnline()) || JSON.parse(localStorage.getItem('urgenciasRanking')) || [];
    content.innerHTML = renderRankingTable(ranking, highlightIdx);
}

function closeLeaderboard() { 
    try { playSFX('click'); } catch(e){} 
    document.getElementById('leaderboard-modal').classList.add('hidden'); 
    if (justFinishedRun) {
        resetAndGoToMenu();
    }
}
