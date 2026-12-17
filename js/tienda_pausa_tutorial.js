// Tienda, menú de pausa y tutorial

function openStore() { try { playSFX('click'); } catch(e){} let sm = document.getElementById('store-modal'); if(sm) sm.classList.remove('hidden'); }
function closeStore() { try { playSFX('click'); } catch(e){} let sm = document.getElementById('store-modal'); if(sm) sm.classList.add('hidden'); }
function buyItem(type, cost) {
    if(playerMoney >= cost) { 
        try { let c = document.getElementById('cashing-sfx'); if(c) c.play().catch(e=>{}); } catch(e){} 
        playerMoney -= cost; 
        if(type === 'lawyer') { playerLawyers++; alert(currentLang === 'en' ? "The union has your back! Lawyer acquired." : "¡Sindicato te respalda! Abogado adquirido."); } 
        else if (type === 'assistant') { playerAssistants++; alert(currentLang === 'en' ? `Assistant acquired! You have ${playerAssistants} use(s).` : `¡Asistente adquirido! Tienes ${playerAssistants} uso(s).`); }
        updateUI(); 
    } else { try { playSFX('denied'); } catch(e){} alert(currentLang === 'en' ? "Insufficient funds." : "Fondos insuficientes."); }
}
let _pausedGamePhase = null;
let _frozenRemainingMs = null;
let _borieExiting = false;
function openPauseMenu() {
    try { playSFX('click'); } catch(e){}
    isTimerPaused = true;
    // Pausar el typewriter si está activo
    if (isTyping) { clearInterval(typeInterval); _typewriterPaused = true; }
    _pausedGamePhase = gamePhase;
    _frozenRemainingMs = null;
    clearTimeout(walkTimer);
    // Pausar el timer de llamada telefónica
    if (phoneCallTimeout !== null && phoneCallFireAt !== null) {
        clearTimeout(phoneCallTimeout);
        phoneCallTimeout = null;
    }
    // Congelar sprite en su posición visual exacta capturando el transform computado
    if (gamePhase === 'walking_in' || gamePhase === 'walking_out_anim') {
        let s = document.getElementById('patient-sprite');
        if (s) {
            let computedT = window.getComputedStyle(s).transform;
            let frozenX = 0;
            if (computedT && computedT !== 'none') {
                let m = computedT.match(/matrix\(([^)]+)\)/);
                if (m) frozenX = parseFloat(m[1].split(',')[4]);
            }
            let isSlow = s.classList.contains('move-slow');
            let fullDuration = isSlow ? 2800 : 1000;
            let destX = (gamePhase === 'walking_in') ? 0 : (s.classList.contains('pos-right') ? 500 : -500);
            let remainingDist = Math.abs(destX - frozenX);
            _frozenRemainingMs = Math.round((remainingDist / 500) * fullDuration);
            s.style.transition = 'none';
            s.style.transform = 'translateX(' + frozenX + 'px)';
            void s.offsetWidth;
        }
    }
    let pm = document.getElementById('pause-modal'); if(pm) pm.classList.remove('hidden');
}
function resumeGame() { 
    try { playSFX('click'); } catch(e){} 
    let pm = document.getElementById('pause-modal'); if(pm) pm.classList.add('hidden');
    // Reanudar typewriter si estaba activo al pausar
    if (_typewriterPaused && isTyping) {
        _typewriterPaused = false;
        let twEl = document.getElementById(currentElementId);
        if (twEl) {
            let cSpeed = cheatSpeed || 1;
            typeInterval = setInterval(() => {
                twEl.innerHTML += currentFullText.charAt(_typewriterI);
                _typewriterI++;
                if (_typewriterI >= currentFullText.length) {
                    clearInterval(typeInterval);
                    isTyping = false;
                    if (currentHighlightAfterType) highlightTerms(currentElementId);
                    if (typeCompleteCallback) typeCompleteCallback();
                }
            }, _typewriterSpeed / cSpeed);
        }
    }
    // Reprogramar llamada telefónica con el tiempo que realmente faltaba
    if (!phoneCallScheduled && phoneCallFireAt !== null) {
        let remaining = phoneCallFireAt - Date.now();
        if (remaining <= 0) remaining = 500;
        phoneCallTimeout = setTimeout(() => {
            phoneCallFireAt = null;
            const pauseModal2 = document.getElementById('pause-modal');
            const isPaused2 = pauseModal2 && !pauseModal2.classList.contains('hidden');
            if (!isShiftOver && gamePhase === 'reading' && canClick && !isPaused2) {
                triggerPhoneCall();
            } else if (!isShiftOver && !phoneCallScheduled) {
                phoneCallFireAt = Date.now() + 5000;
                phoneCallTimeout = setTimeout(() => {
                    phoneCallFireAt = null;
                    const pm2 = document.getElementById('pause-modal');
                    if (!isShiftOver && !phoneCallScheduled && !(pm2 && !pm2.classList.contains('hidden'))) triggerPhoneCall();
                }, 5000);
            }
        }, remaining);
    }
    let s = document.getElementById('patient-sprite');
    const ph = _pausedGamePhase;
    _pausedGamePhase = null;
    let cSpeed = cheatSpeed || 1;
    if (ph === 'reading' && canClick) {
        isTimerPaused = false;
    } else if (ph === 'walking_in') {
        if (s && _frozenRemainingMs !== null) {
            // Reanudar la transición desde la posición congelada hacia pos-center
            let remaining = Math.round(_frozenRemainingMs / cSpeed);
            _frozenRemainingMs = null;
            s.style.transition = 'transform ' + remaining + 'ms linear';
            void s.offsetWidth;
            s.style.transform = ''; // la clase pos-center ya está — el browser anima hasta allí
            walkTimer = setTimeout(showCaseData, remaining);
        } else {
            if(s) { s.style.transform = ''; s.style.transition = 'none'; s.classList.remove('pos-left','pos-right'); s.classList.add('pos-center'); void s.offsetWidth; s.style.transition = ''; }
            showCaseData();
        }
    } else if (ph === 'reacting' || ph === 'walking_out_delay') {
        if (s) { s.style.transform = ''; s.style.transition = ''; }
        walkOutSequence();
    } else if (ph === 'walking_out_anim') {
        const isBorie = _borieExiting;
        const borieFinish = () => {
            _borieExiting = false;
            let gs = document.getElementById('game-screen'); if (gs) gs.classList.add('hidden');
            startStoryShift();
        };
        const normalFinish = () => {
            if(isShiftOver) endShift(); else setTimeout(walkInSequence, 300 / cSpeed);
        };
        const continuation = isBorie ? borieFinish : normalFinish;
        if (s && _frozenRemainingMs !== null) {
            // Reanudar la transición de salida desde la posición congelada
            let remaining = Math.round(_frozenRemainingMs / cSpeed);
            _frozenRemainingMs = null;
            s.style.transition = 'transform ' + remaining + 'ms linear';
            void s.offsetWidth;
            s.style.transform = ''; // la clase pos-right/pos-left ya está — anima hasta allí
            walkTimer = setTimeout(continuation, remaining + 100);
        } else {
            if(s) { s.style.transform = ''; s.style.transition = 'none'; s.classList.remove('pos-center','pos-left'); s.classList.add('pos-right'); void s.offsetWidth; s.style.transition = ''; }
            gamePhase = 'idle';
            continuation();
        }
    } else {
        if (s) { s.style.transform = ''; s.style.transition = ''; }
    }
}

function startTutorial() {
    localStorage.setItem('urgencias_hasPlayed', '1');
    try { playSFX('click'); } catch(e){} inTutorial = true; canClick = false; 
    let mm = document.getElementById('main-menu'); if(mm) mm.classList.add('hidden');
    let ms = document.getElementById('mode-select'); if(ms) ms.classList.add('hidden');
    let gs = document.getElementById('game-screen'); if(gs) gs.classList.remove('hidden');
    let td = document.getElementById('tutorial-darkness'); if(td) td.classList.remove('hidden');
    let tc = document.getElementById('tuto-character'); if(tc) tc.classList.remove('hidden');
    applySavedVolume(); 
    let bgm = document.getElementById('bg-music'); if(bgm) { bgm.currentTime = 0; if(bgm.volume > 0 && !bgm.muted) bgm.play().catch(e=>{}); }
    let pDemo = document.getElementById('p-demo'); if(pDemo) pDemo.innerHTML = currentLang === 'en'
        ? `<strong style="color:white;">Patient 0</strong><br><br>Age: ??<br>Sex: ?`
        : `<strong style="color:white;">Paciente 0</strong><br><br>Edad: ??<br>Sexo: ?`;
    let pv = document.getElementById('p-vitals'); if(pv) pv.innerText = (currentLang === 'en' ? 'VITALS: 120/80 | HR: 80 | SpO2: 99%' : 'VITALES: 120/80 | FC: 80 | Sat: 99%');
    let pd = document.getElementById('p-desc'); if(pd) pd.innerText = '"' + t('mannequin') + '"';
    let pi = document.getElementById('patient-img'); if(pi) { pi.classList.remove('img-error'); pi.src = "assets/personajes/0.png"; }
    const s = document.getElementById('patient-sprite'); if(s) { s.classList.remove('pos-left'); s.classList.add('pos-center'); }
    tutoStep = 0; showTutorialStep();
}
let tutoStep = 0;
function getTutoData() {
    if (currentLang === 'en') return [
        { text: "Hello! I'm Dr. Borie, emergency expert. Welcome to your first shift. Click to advance.", target: null },
        { text: "This is Patient 0. Pay attention to their CLINICAL RECORD and what they tell you.", target: "patient-box" },
        { text: "Use these ACTIONS to gather vital information. (Costs $5 each).", target: "panel-investigate" },
        { text: "Finally, categorize the patient by severity. (You can use the mouse or keys 1, 2, 3, 4)", target: "panel-triage" },
        { text: "Resuscitation (C1): Imminent risk of death. Goes directly to the resuscitation room.", target: "btn-c1" },
        { text: "Observation (C2): Medium severity. Quick care but no imminent risk.", target: "btn-c2" },
        { text: "Can Wait (C3): General care. Can wait their turn.", target: "btn-c3" },
        { text: "Discharge (ALTA): Low complexity. Goes home or to a clinic.", target: "btn-alta" },
        { text: "Lawsuits cost us -$150. Correct calls earn +$100. Good luck!", target: null },
        { text: "You WIN if you finish with positive funds AND 60%+ accuracy. Fall below either — Dr. Borie fires you.", target: null }
    ];
    return [
        { text: "¡Hola! Soy el Dr. Borie, experto en urgencias. Bienvenido a tu primer turno. Haz clic para avanzar.", target: null },
        { text: "Este es el Paciente 0. Fíjate en su FICHA CLÍNICA y lo que te dice para orientarte.", target: "patient-box" },
        { text: "Usa estas ACCIONES para obtener información vital. (Cuesta $5 cada una).", target: "panel-investigate" },
        { text: "Finalmente, categoriza al paciente según su gravedad. (Puedes usar el mouse o teclas 1, 2, 3, 4)", target: "panel-triage" },
        { text: "Reanimación (o C1): Riesgo de muerte inminente. Pasa directo al reanimador.", target: "btn-c1" },
        { text: "Observación (o C2): Mediana gravedad. Atención rápida pero sin riesgo inminente.", target: "btn-c2" },
        { text: "Puede Esperar (o C3): Atención general. Puede aguardar su turno.", target: "btn-c3" },
        { text: "ALTA: Baja complejidad (Se va a casa o consultorio).", target: "btn-alta" },
        { text: "Las demandas nos costarán -$150. Acertar te da +$100. ¡Buena suerte!", target: null },
        { text: "Pasas el turno si terminas con dinero positivo Y al menos 60% de aciertos. Si fallas en alguno, el Dr. Borie te despedirá.", target: null }
    ];
}
function showTutorialStep() {
    document.querySelectorAll('.highlight-tuto').forEach(el => el.classList.remove('highlight-tuto'));
    if(tutoStep >= getTutoData().length) { 
        let td = document.getElementById('tutorial-darkness'); if(td) td.classList.add('hidden');
        let tc = document.getElementById('tuto-character'); if(tc) tc.classList.add('hidden');
        let gs = document.getElementById('game-screen'); if(gs) gs.classList.add('hidden');
        let bgm = document.getElementById('bg-music'); if(bgm) bgm.pause();
        sessionStorage.setItem('skipIntro', 'true'); location.reload(); return; 
    }
    const tutoData = getTutoData();
    if(tutoData[tutoStep].target) { let hEl = document.getElementById(tutoData[tutoStep].target); if(hEl) hEl.classList.add('highlight-tuto'); }
    try { playSFX('gibberish_m'); } catch(e){} typeWriter(tutoData[tutoStep].text, 'tuto-bubble', 30, null);
}
function nextTutorialStep() { if(isTyping) skipTypewriter(); else { tutoStep++; showTutorialStep(); } }
