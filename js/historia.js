// Modo historia: menú de modos, prólogo con Garrado, llamada, habitación, guardado/carga
// Al final, extensiones de showCaseData y endShift para el modo historia

// ============================================================
//  MODO HISTORIA — Variables de Estado
// ============================================================
let storyMode = false;
let storyDay = 1;
let storyPlayerTitle = 'Dr.';
let storyPlayerName = 'Nombre';
let storyPartnerName = 'Camila';
let storyPartnerPronoun = 'ella'; // 'ella' | 'él' | 'elle'
let storyDirtyFlag = false;      // hay cambios sin guardar
let phoneCallScheduled = false;
let phoneCallTimeout = null;
let phoneCallFireAt = null;   // wall-clock ms when the call should fire
let phoneStep = 0;
let phoneChoiceData = null;
let prologueStep = 0;
let prologuePhase = 'exterior'; // 'exterior' | 'triage_intro'
let prologueCharDark = false;

// ============================================================
//  MENÚ / MODO
// ============================================================
function openModeSelect() {
    try { playSFX('click'); } catch(e) {}
    hide('main-menu'); show('mode-select');
    // Bloquear botón de cargar historia si no hay partidas guardadas
    const saves = getSaves();
    const hasAnySave = saves.some(s => s !== null);
    const btnLoad = document.getElementById('btn-load-story');
    if (btnLoad) btnLoad.disabled = !hasAnySave;
}
function closeModeSelect() {
    try { playSFX('click'); } catch(e) {}
    hide('mode-select'); show('main-menu');
}
function startArcadeMode() {
    try { playSFX('click'); } catch(e) {}
    if (!localStorage.getItem('urgencias_hasPlayed')) {
        _pendingMode = 'arcade';
        hide('mode-select');
        document.getElementById('firsttime-modal').classList.remove('hidden');
        return;
    }
    hide('mode-select');
    storyMode = false;
    arcadeAllDecisions = [];
    cheatsUsedThisRun = false;
    startGame();
}

// ============================================================
//  SETUP DE HISTORIA
// ============================================================
function openStorySetup() {
    try { playSFX('click'); } catch(e) {}
    if (!localStorage.getItem('urgencias_hasPlayed')) {
        _pendingMode = 'story';
        hide('mode-select');
        document.getElementById('firsttime-modal').classList.remove('hidden');
        return;
    }
    hide('mode-select'); show('story-setup');
    // Adaptar UI al idioma
    const isEN = currentLang === 'en';
    const draBtn = document.getElementById('btn-title-dra');
    if (draBtn) draBtn.style.display = isEN ? 'none' : '';
    // Etiquetas de pronombres
    const pronounMap = isEN
        ? { ella: 'SHE', el: 'HE', elle: 'THEY' }
        : { ella: 'ELLA', el: 'ÉL', elle: 'ELLE' };
    const ellaBtn = document.getElementById('btn-pron-ella');
    const elBtn   = document.getElementById('btn-pron-el');
    const elleBtn = document.getElementById('btn-pron-elle');
    if (ellaBtn) ellaBtn.innerText = pronounMap.ella;
    if (elBtn)   elBtn.innerText   = pronounMap.el;
    if (elleBtn) elleBtn.innerText = pronounMap.elle;
    // Resetear selecciones
    selectTitle('Dr.');
    selectPronoun('ella');
}
function closeStorySetup() {
    try { playSFX('click'); } catch(e) {}
    hide('story-setup'); show('mode-select');
}
function firstTimeGoTutorial() {
    try { playSFX('click'); } catch(e) {}
    _pendingMode = null;
    document.getElementById('firsttime-modal').classList.add('hidden');
    show('mode-select');
    startTutorial();
}
function firstTimeProceed() {
    try { playSFX('click'); } catch(e) {}
    localStorage.setItem('urgencias_hasPlayed', '1');
    document.getElementById('firsttime-modal').classList.add('hidden');
    let pending = _pendingMode;
    _pendingMode = null;
    if (pending === 'arcade') { show('mode-select'); startArcadeMode(); }
    else if (pending === 'story') { show('mode-select'); openStorySetup(); }
}
function selectTitle(t) {
    storyPlayerTitle = t;
    document.getElementById('btn-title-dr').classList.toggle('selected', t === 'Dr.');
    document.getElementById('btn-title-dra').classList.toggle('selected', t === 'Dra.');
}
function selectPronoun(p) {
    storyPartnerPronoun = p;
    ['ella','él','elle'].forEach(x => {
        let id = 'btn-pron-' + (x === 'él' ? 'el' : x === 'elle' ? 'elle' : 'ella');
        let el = document.getElementById(id);
        if (el) el.classList.toggle('selected', x === p);
    });
}
function beginStoryMode() {
    try { playSFX('click'); } catch(e) {}
    let pn = document.getElementById('input-player-name').value.trim() || 'Nombre';
    let partnN = document.getElementById('input-partner-name').value.trim() || 'Camila';
    storyPlayerName = pn;
    storyPartnerName = partnN;
    storyMode = true;
    storyDay = 1;
    playerMoney = 0; playerLawyers = 0; playerAssistants = 0; availableCases = [];
    storyDirtyFlag = true;
    hide('story-setup');
    startPrologueExterior();
}

// ============================================================
//  PRÓLOGO — EXTERIOR
// ============================================================
// Expresiones: 'neutro' | 'enojado' | 'feliz'
function prologueExteriorLines() {
    if (currentLang === 'en') return [
        `Pleasure to meet you. I'm Dr. Borie, head of the emergency department at DLM Hospital.`,
        `You must be ${storyPlayerTitle} ${storyPlayerName}. You've come for the triage physician position, right?`,
        `I know, it sounds a little absurd. Doctors should be inside the emergency ward, not waiting outside.`,
        `However, we believe we can save the hospital money by applying medical rigor to these decisions.`,
        `It was my idea. And the success of this initiative depends on you.`,
        `But no pressure.`,
    ];
    return [
        `Es un gusto. Soy el Dr. Borie, jefe del departamento de urgencias del Hospital DLM.`,
        `Tú debes ser ${storyPlayerTitle === 'Dra.' ? 'la' : 'el'} ${storyPlayerTitle} ${storyPlayerName}. Vienes por el puesto de médico de triage, ¿no?`,
        `Ya lo sé, suena un poco ridículo. Los médicos deberían estar dentro de la urgencia, no esperando afuera.`,
        `Sin embargo, creemos que podremos ahorrarle dinero al hospital al aplicar el rigor médico a estas decisiones.`,
        `Fue mi idea. Y el éxito de esta iniciativa depende de ti.`,
        `Pero sin presiones.`,
    ];
}
const prologueExteriorExprs = ['neutro', 'neutro', 'neutro', 'neutro', 'enojado', 'feliz'];

function startPrologueExterior() {
    prologueStep = 0;
    prologuePhase = 'exterior';
    let bg = document.getElementById('prologue-bg');
    if (bg) bg.src = 'assets/ubicaciones/hospital.png';
    show('prologue-screen');
    renderPrologueStep();
}

function renderPrologueStep() {
    let lines = prologueExteriorLines();
    let exprs = prologueExteriorExprs;
    if (prologueStep >= lines.length) {
        startPrologueTriage();
        return;
    }
    let expr = exprs[prologueStep] || 'neutro';
    let charEl = document.getElementById('prologue-char');
    if (charEl) charEl.src = `assets/personajes/garrado/garrado_${expr}.png`;
    let speakerEl = document.getElementById('prologue-speaker');
    if (speakerEl) speakerEl.innerText = 'Dr. Borie';
    try { playSFX('gibberish_m'); } catch(e) {}
    typeWriter(lines[prologueStep], 'prologue-text', 28, null);
}

let _lastPrologueAdvance = 0;
function advancePrologue() {
    const now = Date.now();
    if (isTyping) { skipTypewriter(); _lastPrologueAdvance = now; return; }
    if (now - _lastPrologueAdvance < 200) return;
    _lastPrologueAdvance = now;
    prologueStep++;
    renderPrologueStep();
    try { playSFX('click'); } catch(e) {}
}

// ============================================================
//  PRÓLOGO — INTERIOR (Garrado como paciente en la pantalla de juego)
// ============================================================
let storyGarradoIntro = false;
let garradoTriageStep = 0;
function garradoTriageLines() {
    if (currentLang === 'en') return [
        `"I hope you watched the tutorial video about how this place works. Consider it your induction."`,
        `"You know the rules: if we end up in the negative or you make too many mistakes, that's it."`,
        `"You seem talented, ${storyPlayerTitle} ${storyPlayerName}. We'll see."`,
    ];
    return [
        `"Espero que te hayas visto el video tutorial sobre el funcionamiento de este lugar. Considéralo tu inducción."`,
        `"Ya sabes las reglas: quedamos en números negativos o te mandas muchos condoros y se acabó."`,
        `"Parece ${storyPlayerTitle === 'Dra.' ? 'talentosa' : 'talentoso'}, ${storyPlayerTitle} ${storyPlayerName}. Ya lo veremos."`,

    ];
}
const garradoTriageExprs = ['neutro', 'neutro', 'enojado'];

function startPrologueTriage() {
    // Transición: fade a negro 0.3s → espera 0.2s → fade out 0.3s mientras carga interior
    let fadeEl = document.getElementById('fade-overlay');
    if (fadeEl) {
        fadeEl.style.pointerEvents = 'all';
        fadeEl.style.opacity = '1';
        setTimeout(() => {
            _startPrologueTriageInner();
            setTimeout(() => {
                fadeEl.style.opacity = '0';
                fadeEl.style.pointerEvents = 'none';
            }, 200);
        }, 300);
    } else {
        _startPrologueTriageInner();
    }
}

function _startPrologueTriageInner() {
    hide('prologue-screen');
    storyGarradoIntro = true;
    garradoTriageStep = 0;

    // Mostrar la pantalla de juego
    let gs = document.getElementById('game-screen');
    if (gs) gs.classList.remove('hidden');

    // Fondo interior
    let bgEl = document.getElementById('stage-bg');
    if (bgEl) bgEl.src = 'assets/fondo_urgencia.png';

    // Garrado en el lugar del paciente (centro, sin animación de entrada)
    let sprite = document.getElementById('patient-sprite');
    if (sprite) {
        sprite.style.transition = 'none';
        sprite.classList.remove('pos-left', 'pos-right', 'move-slow', 'move-normal');
        sprite.classList.add('pos-center');
        void sprite.offsetWidth;
        sprite.style.transition = '';
    }
    let inner = document.getElementById('sprite-inner');
    if (inner) inner.className = 'anim-stop';
    let img = document.getElementById('patient-img');
    if (img) { img.classList.remove('img-error'); img.src = 'assets/personajes/tutor.png'; }

    // Ficha del personaje
    let pd = document.getElementById('p-demo');
    if (pd) pd.innerHTML = '<strong style="color:#ffeb3b;">Dr. Borie</strong><br><br>' + (currentLang === 'en' ? 'Head of Emergency Dept.<br>DLM Hospital' : 'Jefe de Urgencias<br>Hospital DLM');
    let pv = document.getElementById('p-vitals'); if (pv) pv.innerText = '';
    let pe = document.getElementById('p-extras'); if (pe) pe.innerHTML = '';
    let pds = document.getElementById('p-desc'); if (pds) pds.innerHTML = '';

    // Bloquear paneles de acción y triage
    let pi = document.getElementById('panel-investigate');
    if (pi) { pi.style.opacity = '0.2'; pi.style.pointerEvents = 'none'; }
    let pt = document.getElementById('panel-triage');
    if (pt) { pt.style.opacity = '0.2'; pt.style.pointerEvents = 'none'; }

    showGarradoTriageLine();
}

let _lastGarradoAdvance = 0;
function showGarradoTriageLine() {
    let lines = garradoTriageLines();
    if (garradoTriageStep >= lines.length) {
        endGarradoTriageScene();
        return;
    }
    let img = document.getElementById('patient-img');
    if (img) img.src = 'assets/personajes/tutor.png';
    try { playSFX('gibberish_m'); } catch(e) {}
    typeWriter(lines[garradoTriageStep], 'p-desc', 28, null);
}

function advanceGarradoTriage() {
    if (!storyGarradoIntro) return;
    const now = Date.now();
    if (isTyping) { skipTypewriter(); _lastGarradoAdvance = now; return; }
    if (now - _lastGarradoAdvance < 200) return;
    _lastGarradoAdvance = now;
    try { playSFX('click'); } catch(e) {}
    garradoTriageStep++;
    showGarradoTriageLine();
}

function endGarradoTriageScene() {
    storyGarradoIntro = false;
    // Restaurar paneles
    let pi = document.getElementById('panel-investigate'); if (pi) { pi.style.opacity = ''; pi.style.pointerEvents = ''; }
    let pt = document.getElementById('panel-triage'); if (pt) { pt.style.opacity = ''; pt.style.pointerEvents = ''; }
    // Borie sale por la derecha
    let sprite = document.getElementById('patient-sprite');
    if (sprite) {
        sprite.classList.remove('move-slow'); sprite.classList.add('move-normal');
        sprite.classList.remove('pos-center'); sprite.classList.add('pos-right');
    }
    gamePhase = 'walking_out_anim';
    _borieExiting = true;
    clearTimeout(walkTimer);
    walkTimer = setTimeout(() => {
        _borieExiting = false;
        let gs = document.getElementById('game-screen'); if (gs) gs.classList.add('hidden');
        startStoryShift();
    }, 1100);
}

function endPrologue() {
    hide('prologue-screen');
    startStoryShift();
}

// ============================================================
//  TURNO DE HISTORIA
// ============================================================
function startStoryShift() {
    storyMode = true;
    phoneCallScheduled = false;
    clearTimeout(phoneCallTimeout);
    if (storyDay === 1) {
        schedulePhoneCall();
    }
    startGame();
}

function startNextStoryShift() {
    try { playSFX('click'); } catch(e) {}
    hide('bedroom-screen');
    storyDay++;
    storyDirtyFlag = true;
    startStoryShift();
}

// ============================================================
//  LLAMADA TELEFÓNICA (Día 1)
// ============================================================
function schedulePhoneCall() {
    clearTimeout(phoneCallTimeout);
    phoneCallScheduled = false;
    // Llamada entre 20 y 45 segundos de turno
    let delay = (Math.random() * 25000) + 20000;
    phoneCallFireAt = Date.now() + delay;
    phoneCallTimeout = setTimeout(() => {
        const pauseModal = document.getElementById('pause-modal');
        const isPaused = pauseModal && !pauseModal.classList.contains('hidden');
        if (!isShiftOver && gamePhase === 'reading' && canClick && !isPaused) {
            triggerPhoneCall();
        } else {
            // Intentar de nuevo en 5s si el jugador estaba ocupado
            phoneCallTimeout = setTimeout(() => {
                const pauseModal = document.getElementById('pause-modal');
                const isPaused = pauseModal && !pauseModal.classList.contains('hidden');
                if (!isShiftOver && !phoneCallScheduled && !isPaused) triggerPhoneCall();
            }, 5000);
        }
    }, delay);
}

let storyPhoneDecision = null;

function triggerPhoneCall() {
    if (phoneCallScheduled) return;
    phoneCallScheduled = true;
    phoneCallFireAt = null;
    isTimerPaused = true;
    phoneStep = 0;
    storyPhoneDecision = null;

    // Sonar el teléfono
    let ringSfx = document.getElementById('phone-ring-sfx');
    if (ringSfx) { ringSfx.currentTime = 0; ringSfx.play().catch(e=>{}); }

    let widget = document.getElementById('phone-widget');
    if (widget) widget.classList.add('phone-ring');
    let header = document.getElementById('phone-header');
    if (header) header.innerText = storyPartnerName;
    let textEl = document.getElementById('phone-text');
    let choicesEl = document.getElementById('phone-choices');
    if (choicesEl) choicesEl.innerHTML = '';
    show('phone-overlay');

    // Primero: contestar o ignorar
    if (textEl) textEl.innerText = `${storyPartnerName} ${t('phone_calling')}`;
    showPhoneChoices([
        { label: t('phone_answer'), action: 'answer' },
        { label: t('phone_ignore'), action: 'ignore' },
    ]);
}

function showPhoneChoices(choices) {
    let el = document.getElementById('phone-choices');
    if (!el) return;
    el.innerHTML = '';
    choices.forEach(c => {
        let btn = document.createElement('button');
        btn.className = 'pixel-btn';
        btn.innerText = c.label;
        btn.onclick = () => phoneChoice(c.action);
        el.appendChild(btn);
    });
}

function phoneChoice(action) {
    try { playSFX('click'); } catch(e) {}
    let textEl = document.getElementById('phone-text');
    let choicesEl = document.getElementById('phone-choices');
    if (choicesEl) choicesEl.innerHTML = '';

    // Detener timbre en cualquier decisión
    let ringSfx = document.getElementById('phone-ring-sfx');
    if (ringSfx) { ringSfx.pause(); ringSfx.currentTime = 0; }
    let widget = document.getElementById('phone-widget');
    if (widget) widget.classList.remove('phone-ring');

    if (action === 'answer') {
        // Contestar: mostrar la conversación
        try { playSFX('gibberish_phone'); } catch(e) {}
        if (textEl) typeWriter(`${storyPartnerName}: ${t('phone_convo_hello')}`, 'phone-text', 30, () => {
            showPhoneChoices([
                { label: t('phone_choice_yes'), action: 'yes' },
                { label: t('phone_choice_no'), action: 'no' },
            ]);
        });
    } else if (action === 'ignore') {
        storyPhoneDecision = 'missed';
        endPhoneCall();
    } else if (action === 'yes') {
        storyPhoneDecision = 'answered_yes';
        try { playSFX('gibberish_phone'); } catch(e) {}
        if (textEl) typeWriter(`${storyPartnerName}: ${t('phone_convo_yes_resp')}`, 'phone-text', 30, () => {
            setTimeout(endPhoneCall, 2000);
        });
    } else if (action === 'no') {
        if (textEl) typeWriter(t('phone_why'), 'phone-text', 30, () => {
            showPhoneChoices([
                { label: t('phone_choice_work'), action: 'no_work' },
                { label: t('phone_choice_want'), action: 'no_want' },
            ]);
        });
    } else if (action === 'no_work') {
        storyPhoneDecision = 'answered_no_work';
        try { playSFX('gibberish_phone'); } catch(e) {}
        if (textEl) typeWriter(`${storyPartnerName}: ${t('phone_convo_no_work')}`, 'phone-text', 30, () => {
            setTimeout(endPhoneCall, 2000);
        });
    } else if (action === 'no_want') {
        storyPhoneDecision = 'answered_no_want';
        try { playSFX('gibberish_phone'); } catch(e) {}
        if (textEl) typeWriter(`${storyPartnerName}: ${t('phone_convo_no_want')}`, 'phone-text', 30, () => {
            setTimeout(endPhoneCall, 2000);
        });
    }
}

function endPhoneCall() {
    try { playSFX('click'); } catch(e) {}
    hide('phone-overlay');
    isTimerPaused = (gamePhase !== 'reading' || !canClick);
    if (gamePhase === 'reading' && canClick) isTimerPaused = false;
    // El próximo paciente tendrá una línea extra
    pendingPhoneComment = true;
}
let pendingPhoneComment = false;

// ============================================================
//  POST-TURNO (HABITACIÓN)
// ============================================================
let storyLastShiftGameOver = false;

function showBedroomScreen() {
    let title = document.getElementById('bedroom-title');
    let msg = document.getElementById('bedroom-msg');
    let btnStore = document.getElementById('btn-bedroom-store');
    let btnSave  = document.getElementById('btn-bedroom-save');
    let btnExit  = document.getElementById('btn-bedroom-exit');
    // 'siguiente turno' está siempre oculto (día 2 no implementado aún)
    if (storyLastShiftGameOver) {
        if (title) title.innerText = `${t('bedroom_day')} ${storyDay} — ${t('bedroom_fail_title')}`;
        if (msg) msg.innerText = t('bedroom_fail_body').replace('{name}', `${storyPlayerTitle} ${storyPlayerName}`);
        if (btnStore) btnStore.style.display = 'none';
        if (btnSave)  btnSave.style.display  = 'none';
        if (btnExit) btnExit.innerText = t('exit_btn');
    } else {
        if (title) title.innerText = `${t('bedroom_day')} ${storyDay} — ${t('bedroom_ok_title')}`;
        if (msg) msg.innerText = t('bedroom_ok_body').replace('{name}', `${storyPlayerTitle} ${storyPlayerName}`);
        if (btnStore) btnStore.style.display = '';
        if (btnSave)  btnSave.style.display  = '';
        if (btnExit) btnExit.innerText = t('quit_menu');
    }
    show('bedroom-screen');
}

// ============================================================
//  GUARDADO (3 SLOTS)
// ============================================================
const SAVE_KEY = 'urgencias_story_saves';

function getSaves() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || [null, null, null]; }
    catch(e) { return [null, null, null]; }
}
function setSaves(arr) {
    localStorage.setItem(SAVE_KEY, JSON.stringify(arr));
}

function openSaveModal() {
    try { playSFX('click'); } catch(e) {}
    renderSaveSlots();
    show('save-modal');
}
function closeSaveModal() {
    try { playSFX('click'); } catch(e) {}
    hide('save-modal');
}
function renderSaveSlots() {
    let saves = getSaves();
    let container = document.getElementById('save-slots-container');
    if (!container) return;
    container.innerHTML = '';
    saves.forEach((s, i) => {
        let div = document.createElement('div');
        div.className = 'save-slot ' + (s ? 'occupied' : 'empty');
        if (s) {
            div.innerHTML = `<span class="slot-title">${t('slot')} ${i+1}</span><br>${s.title} ${s.playerName} — ${t('slot_day')} ${s.day} — $${s.money}`;
        } else {
            div.innerHTML = `<span class="slot-title">${t('slot')} ${i+1}</span><br><span style="color:#555">${t('slot_empty')}</span>`;
        }
        div.onclick = () => saveToSlot(i);
        container.appendChild(div);
    });
}
function saveToSlot(idx) {
    try { playSFX('click'); } catch(e) {}
    let saves = getSaves();
    saves[idx] = {
        title: storyPlayerTitle,
        playerName: storyPlayerName,
        partnerName: storyPartnerName,
        partnerPronoun: storyPartnerPronoun,
        phoneDecision: storyPhoneDecision,
        day: storyDay,
        money: playerMoney,
        lawyers: playerLawyers,
        assistants: playerAssistants,
        ts: Date.now()
    };
    setSaves(saves);
    storyDirtyFlag = false;
    closeSaveModal();
    alert(`${t('saved_ok')} ${idx+1}.`);
}

// ============================================================
//  CARGA DE PARTIDA
// ============================================================
function openLoadModal() {
    try { playSFX('click'); } catch(e) {}
    renderLoadSlots();
    show('load-modal');
}
function closeLoadModal() {
    try { playSFX('click'); } catch(e) {}
    hide('load-modal');
}
function renderLoadSlots() {
    let saves = getSaves();
    let container = document.getElementById('load-slots-container');
    if (!container) return;
    container.innerHTML = '';
    saves.forEach((s, i) => {
        let div = document.createElement('div');
        if (s) {
            div.className = 'save-slot occupied';
            div.innerHTML = `<span class="slot-title">${t('slot')} ${i+1}</span><br>${s.title} ${s.playerName} — ${t('slot_day')} ${s.day} — $${s.money}`;
            div.onclick = () => loadFromSlot(i);
        } else {
            div.className = 'save-slot empty';
            div.innerHTML = `<span class="slot-title">${t('slot')} ${i+1}</span><br><span style="color:#555">${t('slot_empty')}</span>`;
        }
        container.appendChild(div);
    });
}
function loadFromSlot(idx) {
    try { playSFX('click'); } catch(e) {}
    let saves = getSaves();
    let s = saves[idx];
    if (!s) return;
    storyPlayerTitle    = s.title       || 'Dr.';
    storyPlayerName     = s.playerName  || 'Nombre';
    storyPartnerName    = s.partnerName || 'Camila';
    storyPartnerPronoun = s.partnerPronoun || 'ella';
    storyPhoneDecision  = s.phoneDecision || null;
    storyDay            = s.day          || 1;
    playerMoney         = s.money        || 0;
    playerLawyers       = s.lawyers      || 0;
    playerAssistants    = s.assistants   || 0;
    storyMode           = true;
    storyDirtyFlag      = false;
    storyLastShiftGameOver = false;
    closeLoadModal();
    hide('mode-select');
    // Ir directamente a la habitación (comienzo del siguiente turno)
    showBedroomScreen();
}

// ============================================================
//  SALIR AL MENÚ DESDE HISTORIA
// ============================================================
function storyExitToMenu() {
    try { playSFX('click'); } catch(e) {}
    if (storyDirtyFlag) {
        hide('bedroom-screen');
        show('confirm-exit-modal');
    } else {
        doExitToMenu();
    }
}
function saveBeforeExit() {
    try { playSFX('click'); } catch(e) {}
    hide('confirm-exit-modal');
    openSaveModal();
    // After save, user needs to exit manually — we add a post-save exit button
    let container = document.getElementById('save-slots-container');
    if (container) {
        let exitAfterSave = document.createElement('button');
        exitAfterSave.className = 'pixel-btn';
        exitAfterSave.style.cssText = 'width:100%;margin-top:10px;background:#8b0000;';
        exitAfterSave.innerText = t('exit_no_save');
        exitAfterSave.onclick = () => { hide('save-modal'); doExitToMenu(); };
        container.appendChild(exitAfterSave);
    }
}
function exitWithoutSaving() {
    try { playSFX('click'); } catch(e) {}
    hide('confirm-exit-modal');
    doExitToMenu();
}
function cancelExit() {
    try { playSFX('click'); } catch(e) {}
    hide('confirm-exit-modal');
    show('bedroom-screen');
}
function doExitToMenu() {
    storyMode = false;
    storyDirtyFlag = false;
    clearTimeout(phoneCallTimeout);
    hide('bedroom-screen');
    hide('phone-overlay');
    playerMoney = 0; playerLawyers = 0; playerAssistants = 0; availableCases = [];
    sessionStorage.setItem('skipIntro', 'true');
    setTimeout(() => location.reload(), 200);
}

// ============================================================
//  HELPERS
// ============================================================
function show(id) { let el = document.getElementById(id); if(el) el.classList.remove('hidden'); }
function hide(id) { let el = document.getElementById(id); if(el) el.classList.add('hidden'); }

// ============================================================
//  PATCHES — startGame, endShift, walkInSequence
//  Hook story mode into existing flow without rewriting
// ============================================================
const _origStartGame = startGame;
// Patch walkInSequence to inject phone comment
const _origShowCaseData = showCaseData;
window.showCaseData = function() {
    _origShowCaseData();
    if (storyMode && pendingPhoneComment) {
        pendingPhoneComment = false;
        // After the typewriter finishes, append the extra line
        let origCallback = typeCompleteCallback;
        typeCompleteCallback = function() {
            if (origCallback) origCallback();
            setTimeout(() => {
                let pd = document.getElementById('p-desc');
                if (pd) pd.innerHTML += '<br><span style="color:#aaa; font-size:8px;">Paciente: "¿Estuvo buena la llamada?"</span>';
                let cd = document.getElementById('clinical-data');
                if (cd) cd.scrollTop = cd.scrollHeight;
            }, 400);
        };
    }
};

// Patch endShift to route story mode to bedroom
const _origEndShift = endShift;
window.endShift = function() {
    _origEndShift();
    if (storyMode) {
        // Calcular game over para historia
        let correctCount = playerDecisions.filter(d => d.correct).length;
        let total = playerDecisions.length;
        let pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
        storyLastShiftGameOver = (pct < 70 || playerMoney < 0) && total > 0;

        // Ocultar botones arcade
        let btnNext = document.getElementById('btn-next-shift');
        let btnStore = document.getElementById('btn-store');
        let btnEnd = document.getElementById('btn-end-run');
        if (btnNext) btnNext.style.display = 'none';
        if (btnStore) btnStore.style.display = 'none';
        if (btnEnd) btnEnd.style.display = 'none';

        // Botón "Ir a casa" (o "Fin" si game over)
        let eo = document.getElementById('end-options');
        if (eo) {
            let alreadyHas = eo.querySelector('#btn-go-home');
            if (!alreadyHas) {
                let btn = document.createElement('button');
                btn.id = 'btn-go-home';
                btn.className = 'pixel-btn';
                btn.style.background = storyLastShiftGameOver ? '#8b0000' : '#004444';
                btn.innerText = storyLastShiftGameOver ? (currentLang === 'en' ? 'END OF SHIFT' : 'FIN DE GUARDIA') : (currentLang === 'en' ? 'GO HOME' : 'IR A CASA');
                btn.onclick = () => {
                    try { playSFX('click'); } catch(ex) {}
                    hide('summary-screen');
                    showBedroomScreen();
                };
                eo.appendChild(btn);
            }
        }
    }
};
