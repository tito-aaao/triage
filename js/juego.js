// Bucle principal: entrada del paciente, pistas, diagnóstico, salida y fin de turno

function updateUI() {
    try {
        let m = document.getElementById('money-display'); if(m) m.innerText = playerMoney;
        let sr = document.getElementById('saldo-final-reporte'); if(sr) sr.innerText = "$" + playerMoney;
        let lc = document.getElementById('lawyer-count'); if(lc) lc.innerText = playerLawyers;
        
        let ld = document.getElementById('lawyer-display');
        if(ld) {
            if(playerLawyers > 0 || ld.classList.contains('active-this-shift')) {
                ld.classList.remove('hidden');
                if (playerLawyers > 0) ld.classList.add('active-this-shift');
            } else { ld.classList.add('hidden'); }
        }

        let btnAst = document.getElementById('btn-assistant');
        if(btnAst) {
            if(playerAssistants > 0 && (!currentPatient || !currentPatient.assistantUsed)) {
                btnAst.disabled = false; btnAst.innerText = t('btn_assistant') + " (" + playerAssistants + ")"; btnAst.style.opacity = "1"; btnAst.style.pointerEvents = "auto";
            } else {
                btnAst.disabled = true; btnAst.innerText = t('btn_assistant') + " (" + playerAssistants + ")"; btnAst.style.opacity = "0.5"; btnAst.style.pointerEvents = "none";
            }
        }
    } catch(e) { console.error("Error en updateUI:", e); }
}

function startTimer() {
    clearInterval(timerInterval); timeLeft = 75; isShiftOver = false; isTimerPaused = true;
    forcedNextPatient = null;
    let sw = document.getElementById('shift-warning'); if(sw) sw.classList.add('hidden');
    if (cheatPickNext) refreshPickNextPanel();
    resumeTimer();
}

function resumeTimer() {
    let speedMult = cheatSpeed || 1;
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if(isTimerPaused) return; 
        
        timeLeft--;
        let m = Math.floor(timeLeft / 60); let s = timeLeft % 60;
        let td = document.getElementById('timer-display');
        if(td) td.innerText = `${m}:${s.toString().padStart(2, '0')}`;
        if(timeLeft <= 0) {
            clearInterval(timerInterval); isShiftOver = true;
            forcedNextPatient = null;
            refreshPickNextPanel();
            try { playSFX('bell'); } catch(e) {}
            let sw = document.getElementById('shift-warning'); if(sw) sw.classList.remove('hidden');
            if(gamePhase === 'idle' || gamePhase === 'walking_out_anim') endShift();
        }
    }, 1000 / speedMult);
}

function useAssistant() {
    if(playerAssistants <= 0 || !canClick || (currentPatient && currentPatient.assistantUsed)) return;
    try { playSFX('click'); } catch(e) {}
    playerAssistants--;
    if(currentPatient) currentPatient.assistantUsed = true;
    
    let correctCount = playerDecisions.filter(d => d.correct).length;
    let total = playerDecisions.length;
    let percentage = total > 0 ? Math.round((correctCount / total) * 100) : 100;
    
    let ext = document.getElementById('p-extras');
    const astMsg = currentLang === 'en' ? `> Assistant: You have $${playerMoney} and ${percentage}% success rate.` : `> Asistente: Llevas $${playerMoney} y ${percentage}% de éxito.`;
    if(ext) ext.innerHTML += `<span class="extra-text" style="color:#0f0;">${astMsg}</span>`;
    updateUI(); 
    let cd = document.getElementById('clinical-data'); if(cd) cd.scrollTop = cd.scrollHeight;
}

function refillCaseBag() {
    availableCases = JSON.parse(JSON.stringify(baseCases.filter(c => !c.special)));
    availableCases.forEach(c => {
        if (c.fixedImg !== undefined) {
            c.assignedImg = c.fixedImg;
        } else {
            let maxImg = 1;
            if(c.folder === "masculino/adulto") maxImg = 4;
            else if(c.folder === "femenino/adulto") maxImg = 5;
            else if(c.folder === "masculino/viejo" || c.folder === "femenino/viejo") maxImg = 3;
            else if(c.folder === "masculino/nino" || c.folder === "femenino/nina") maxImg = 2;
            c.assignedImg = Math.floor(Math.random() * maxImg) + 1;
        }
        c.historyUsed = false; c.examUsed = false; c.assistantUsed = false;
    });
    availableCases = availableCases.map(localizeCase);
    for (let i = availableCases.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [availableCases[i], availableCases[j]] = [availableCases[j], availableCases[i]];
    }
}

function startGame() {
    try {
        try { playSFX('click'); } catch(e) {}
        inTutorial = false;
        let mm = document.getElementById('main-menu'); if(mm) mm.classList.add('hidden');
        let ss = document.getElementById('summary-screen'); if(ss) ss.classList.add('hidden');
        let gs = document.getElementById('game-screen'); if(gs) gs.classList.remove('hidden');
        // mostrar/ocultar panel pick si el cheat está activo
        const ppn = document.getElementById('panel-pick-next');
        if (ppn) { if (cheatPickNext) ppn.classList.remove('hidden'); else ppn.classList.add('hidden'); }
        
        let em = document.getElementById('end-music'); if(em) em.pause(); 
        applySavedVolume(); 
        let bg = document.getElementById('bg-music');
        if(bg) { bg.currentTime = 0; if(bg.volume > 0 && !bg.muted) bg.play().catch(e=>{}); }
        
        let ld = document.getElementById('lawyer-display');
        if (playerLawyers === 0 && ld) ld.classList.remove('active-this-shift');
        
        patientsSeenThisShift = 0; playerDecisions = []; 
        startTimer();
        walkInSequence();
    } catch(err) {
        console.error("Error crítico en startGame:", err);
        alert("Error al iniciar partida. Revisa la consola.");
    }
}

function walkInSequence() {
    try {
        if(isShiftOver) { endShift(); return; }
        
        isTimerPaused = true; 
        
        let el = document.getElementById('emergency-light'); if(el) el.classList.remove('siren-active');
        cluesUsed = 0; canClick = false;
        
        ['btn-history', 'btn-exam'].forEach(id => {
            let b = document.getElementById(id);
            if(b) { b.disabled = false; b.style.opacity = "1"; b.style.pointerEvents = "auto"; }
        });
        
        let pInv = document.getElementById('panel-investigate'); if(pInv) pInv.style.opacity = "0.3";
        let pTri = document.getElementById('panel-triage'); if(pTri) pTri.style.opacity = "0.3";
        
        if (!availableCases || availableCases.length === 0) refillCaseBag();

        // Posibilidad de personaje especial (cada uno con su propia chance)
        let nextPatient;
        if (forcedNextPatient) {
            // Cheat "elige tus batallas": usar el paciente forzado
            nextPatient = forcedNextPatient;
            forcedNextPatient = null;
            refreshPickNextPanel();
        } else {
            const eligibleSpecials = baseCases.filter(function(c) { return c.special && previousCaseName !== c.name; });
            let chosenSpecial = null;
            for (let si = 0; si < eligibleSpecials.length; si++) {
                const sp = eligibleSpecials[si];
                if (Math.random() < (sp.specialChance !== undefined ? sp.specialChance : 0.01)) {
                    chosenSpecial = sp;
                    break;
                }
            }
            if (chosenSpecial) {
                nextPatient = localizeCase(JSON.parse(JSON.stringify(chosenSpecial)));
                nextPatient.assignedImg = chosenSpecial.fixedImg || 1;
                nextPatient.historyUsed = false; nextPatient.examUsed = false; nextPatient.assistantUsed = false;
            } else {
                nextPatient = availableCases.pop();
                if (!nextPatient) { refillCaseBag(); nextPatient = availableCases.pop(); }
            }
        }

        let nextSrc = `assets/personajes/${nextPatient.folder}/${nextPatient.assignedImg}.png`;
        if ((nextSrc === previousImgSrc || nextPatient.name === previousCaseName) && availableCases.length > 0) {
            let temp = nextPatient; 
            nextPatient = availableCases.pop(); 
            availableCases.push(temp); 
            nextSrc = `assets/personajes/${nextPatient.folder}/${nextPatient.assignedImg}.png`;
        }
        currentPatient = nextPatient; previousImgSrc = nextSrc; previousCaseName = nextPatient.name;
        
        updateUI();

        let pd = document.getElementById('p-demo'); if(pd) pd.innerHTML = "..."; 
        let pds = document.getElementById('p-desc'); if(pds) pds.innerHTML = "..."; 
        let pv = document.getElementById('p-vitals'); if(pv) pv.innerText = ""; 
        let pe = document.getElementById('p-extras'); if(pe) pe.innerHTML = ""; 
        
        const sprite = document.getElementById('patient-sprite'); 
        const inner = document.getElementById('sprite-inner'); 
        const img = document.getElementById('patient-img');
        
        if(img) { img.classList.remove('img-error'); img.src = nextSrc; }
        
        // TRUCO: forzar reset visual antes de animar para evitar traslape
        if(sprite) { 
            sprite.style.transition = 'none'; 
            sprite.classList.remove('pos-center', 'pos-right'); 
            sprite.classList.add('pos-left'); 
            void sprite.offsetWidth; // Fuerza al DOM a registrar el salto
            sprite.style.transition = ''; 
            sprite.className = (currentPatient.anim === 'sick' || currentPatient.anim === 'limp') ? 'pos-left move-slow' : 'pos-left move-normal'; 
        }
        
        if(inner) { inner.classList.remove('anim-stop', 'anim-normal', 'anim-sick', 'anim-limp'); void inner.offsetWidth; inner.classList.add('anim-' + currentPatient.anim); }
        
        gamePhase = 'walking_in'; 
        
        let cSpeed = cheatSpeed || 1;
        setTimeout(() => { 
            if(sprite) { sprite.classList.remove('pos-left'); sprite.classList.add('pos-center'); }
            walkTimer = setTimeout(showCaseData, ((currentPatient.anim === 'sick' || currentPatient.anim === 'limp') ? 2800 : 1000) / cSpeed); 
        }, 50 / cSpeed);
        
    } catch(err) {
        console.error("Error en walkInSequence:", err);
        alert("Error procesando paciente. Revisa la consola.");
    }
}

function showCaseData() {
    gamePhase = 'reading'; 
    let inner = document.getElementById('sprite-inner'); if(inner) inner.className = "anim-stop";
    let pd = document.getElementById('p-demo'); if(pd) pd.innerHTML = `<strong style="color:white;">${currentPatient.name}</strong><br><br>${currentPatient.demo}`;
    patientsSeenThisShift++;
    let ct = document.getElementById('count'); if(ct) ct.innerText = patientsSeenThisShift;
    try { playSFX('gibberish_' + currentPatient.voice); } catch(e) {}
    typeWriter(currentPatient.desc, 'p-desc', 30, () => {
        let pv = document.getElementById('p-vitals'); if(pv) pv.innerText = (currentLang === 'en' ? 'VITALS: ' : 'VITALES: ') + currentPatient.vitals;
        canClick = true; 
        isTimerPaused = false; 
        let pi = document.getElementById('panel-investigate'); if(pi) pi.style.opacity = "1"; 
        let pt = document.getElementById('panel-triage'); if(pt) pt.style.opacity = "1";
    }, true);
}

function spawnFloatText(text, originEl) {
    const rect = originEl.getBoundingClientRect();
    const scale = parseFloat(document.getElementById('game-container').style.transform.match(/scale\(([^)]+)\)/)?.[1] || 1);
    const el = document.createElement('span');
    el.className = 'float-cost';
    el.textContent = text;
    el.style.left = (rect.left + rect.width / 2) + 'px';
    el.style.top = (rect.top - 8) + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
}

function getExtra(type) {
    if (!canClick) return; 
    if (type === 'history') {
        if (currentPatient.historyUsed) return;
        currentPatient.historyUsed = true;
        let bh = document.getElementById('btn-history'); if(bh) { bh.disabled = true; bh.style.pointerEvents = "none"; }
    } else {
        if (currentPatient.examUsed) return;
        currentPatient.examUsed = true;
        let be = document.getElementById('btn-exam'); if(be) { be.disabled = true; be.style.pointerEvents = "none"; }
    }
    try { playSFX('click'); } catch(e) {}
    const originBtn = document.getElementById(type === 'history' ? 'btn-history' : 'btn-exam');
    if (originBtn) spawnFloatText('-$5', originBtn);
    let ext = document.getElementById('p-extras');
    if(ext) ext.innerHTML += `<span class="extra-text">> ${type==='history'?'Ant: '+currentPatient.history:'Ex: '+currentPatient.exam}</span>`;
    highlightTerms('p-extras');
    cluesUsed++; playerMoney -= 5; updateUI(); 
    let cd = document.getElementById('clinical-data'); if(cd) cd.scrollTop = cd.scrollHeight;
}

function diagnose(choice) {
    if (!canClick) return; 
    canClick = false; 
    gamePhase = 'reacting';
    isTimerPaused = true;
    lastChoice = choice; // NUEVO: guardar la elección para la dirección de salida
    
    let pi = document.getElementById('panel-investigate'); if(pi) pi.style.opacity = "0.3"; 
    let pt = document.getElementById('panel-triage'); if(pt) pt.style.opacity = "0.3";
    let cd = document.getElementById('clinical-data'); if(cd) cd.scrollTop = 0;

    let outcome = currentPatient.outcomes[choice];
    if (choice === 'C1') { let el = document.getElementById('emergency-light'); if(el) el.classList.add('siren-active'); try { playSFX('alarm'); } catch(e){} } else { try { playSFX('click'); } catch(e){} }
    
    let earned = 0; let fateText = outcome.fate; let wasCorrect = (choice === currentPatient.correct) || cheatGodMode;
    if(cheatGodMode && choice !== currentPatient.correct) { outcome = currentPatient.outcomes[currentPatient.correct]; fateText = outcome.fate + " [HIPÓCRATES]"; }

    if(wasCorrect) { earned = 100; } 
    else {
        if(playerLawyers > 0) { playerLawyers--; earned = 0; fateText += " (¡Sindicato frenó demanda!)"; }
        else { earned = -150; }
    }
    
    playerMoney += earned; updateUI();
    playerDecisions.push({ caseData: currentPatient, choiceMade: choice, outcomeText: fateText, correct: wasCorrect, profit: earned });

    // Personaje especial: si se categorizó bien, registrar descubrimiento y sonar
    if (currentPatient.special && wasCorrect) {
        const discovered = new Set(JSON.parse(localStorage.getItem('urgencias_chars') || '[]'));
        const isNew = !discovered.has(currentPatient.name);
        discovered.add(currentPatient.name);
        localStorage.setItem('urgencias_chars', JSON.stringify([...discovered]));
        if (isNew) {
            try { const np = document.getElementById('nuevapalabra-sfx'); if(np){ np.currentTime=0; np.play().catch(function(){}); } } catch(e) {}
        }
    }
    
    let cSpeed = cheatSpeed || 1;
    setTimeout(() => { try { playSFX('gibberish_' + currentPatient.voice); } catch(e){} }, 400 / cSpeed);
    
    typeWriter(`> ${outcome.reaction}`, 'p-desc', 25, () => {
        walkTimer = setTimeout(() => walkOutSequence(), 1500 / cSpeed); 
    });
}

function walkOutSequence() {
    gamePhase = 'walking_out_anim';
    let sprite = document.getElementById('patient-sprite');

    // NUEVO: Si fue ALTA → sale por la izquierda (donde entró); si fue C1/C2/C3 → sale por la derecha
    let exitClass = (lastChoice === 'ALTA') ? 'pos-left' : 'pos-right';
    let exitTime = (currentPatient && (currentPatient.anim === 'sick' || currentPatient.anim === 'limp')) ? 2800 : 1000;

    if (sprite) {
        sprite.style.transition = '';
        sprite.classList.remove('pos-center', 'pos-left', 'pos-right');
        // Elegir velocidad de transición según animación del paciente
        if (currentPatient && (currentPatient.anim === 'sick' || currentPatient.anim === 'limp')) {
            sprite.classList.remove('move-normal');
            sprite.classList.add('move-slow');
        } else {
            sprite.classList.remove('move-slow');
            sprite.classList.add('move-normal');
        }
        sprite.classList.add(exitClass);
    }
    
    if (availableCases.length > 0 && !isShiftOver) {
        let n = availableCases[availableCases.length-1];
        new Image().src = `assets/personajes/${n.folder}/${n.assignedImg}.png`;
    }

    let cSpeed = cheatSpeed || 1;
    walkTimer = setTimeout(() => {
        if (isShiftOver) {
            endShift();
        } else {
            // NUEVO: pequeño intervalo de 300ms antes de que entre el siguiente paciente
            setTimeout(walkInSequence, 300 / cSpeed);
        }
    }, (exitTime + 100) / cSpeed);
}

function handleScreenClick() {
    if(inTutorial) return;
    if(_borieExiting) return;
    if(storyGarradoIntro) { advanceGarradoTriage(); return; } 
    if(isTyping) skipTypewriter();
    else if(gamePhase === 'walking_in') { 
        clearTimeout(walkTimer); 
        let s = document.getElementById('patient-sprite'); 
        if(s) { s.style.transition = 'none'; s.classList.remove('pos-left', 'pos-right'); s.classList.add('pos-center'); void s.offsetWidth; s.style.transition = ''; } 
        showCaseData(); 
    } else if(gamePhase === 'walking_out_delay') { 
        clearTimeout(walkTimer);
        gamePhase = 'walking_out_anim';
        walkOutSequence(); 
    } else if(gamePhase === 'walking_out_anim') { 
        clearTimeout(walkTimer);
        gamePhase = 'idle';
        let s = document.getElementById('patient-sprite'); 
        if(s) { s.style.transition = 'none'; s.classList.remove('pos-center', 'pos-left'); s.classList.add('pos-right'); void s.offsetWidth; s.style.transition = ''; }
        if(isShiftOver) endShift(); else setTimeout(walkInSequence, 200); 
    }
}

function typeWriter(text, id, speed, cb, doHighlight) { clearInterval(typeInterval); isTyping = true; _typewriterPaused = false; _typewriterSpeed = speed; currentFullText = text; currentElementId = id; typeCompleteCallback = cb; currentHighlightAfterType = !!doHighlight; _typewriterI = 0; let el = document.getElementById(id); if(!el) return; el.innerHTML = ""; let cSpeed = cheatSpeed || 1; typeInterval = setInterval(() => { el.innerHTML += text.charAt(_typewriterI); _typewriterI++; if (_typewriterI >= text.length) { clearInterval(typeInterval); isTyping = false; if(doHighlight) highlightTerms(id); if(cb) cb(); } }, speed / cSpeed); }
function skipTypewriter() { if(isTyping) { clearInterval(typeInterval); let el = document.getElementById(currentElementId); if(el) el.innerHTML = currentFullText; if(currentHighlightAfterType) highlightTerms(currentElementId); isTyping = false; try{ playSFX('click'); } catch(e){} if(typeCompleteCallback) typeCompleteCallback(); } }

function endShift() {
    clearInterval(timerInterval); gamePhase = 'idle'; isTimerPaused = true;
    let el = document.getElementById('emergency-light'); if(el) el.classList.remove('siren-active');
    let gs = document.getElementById('game-screen'); if(gs) gs.classList.add('hidden');
    let ss = document.getElementById('summary-screen'); if(ss) ss.classList.remove('hidden');
    
    let bgm = document.getElementById('bg-music'); if(bgm) bgm.pause(); 
    let endM = document.getElementById('end-music');
    if(endM) { endM.currentTime = 0; if(endM.volume > 0 && !endM.muted) endM.play().catch(e=>{}); }
    
    let html = ""; let correctCount = 0;
    playerDecisions.forEach((d, i) => {
        if(d.correct) correctCount++;
        let cls = d.profit > 0 ? "report-good" : (d.profit < 0 ? "report-bad" : "report-neutral");
        const choiceLabel = { C1: t('btn_c1'), C2: t('btn_c2'), C3: t('btn_c3'), ALTA: t('btn_alta') };
        html += `<div class="report-item report-item-clickable" onclick="showCaseDetail(${i})"><strong style="color:white;">Px ${i+1} (${d.caseData.name}):</strong> [${choiceLabel[d.choiceMade] || d.choiceMade}] | Pts: $${d.profit}<br><span class="${cls}">${d.outcomeText}</span><span class="report-detail-hint">▶ ${currentLang === 'en' ? 'VIEW DETAIL' : 'VER DETALLE'}</span></div>`;
    });
    
    let total = playerDecisions.length; let percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    // Acumular para el promedio final del run (se usa en endRun/ranking), pero el % mostrado aquí es solo el del turno actual
    if (!storyMode) {
        arcadeAllDecisions = arcadeAllDecisions.concat(playerDecisions);
    }
    let feed = `<div style="text-align:center; background:#222; padding:15px; border:4px solid #444;">${t('balance')} <strong style="color:#0f0;" id="saldo-final-reporte">$${playerMoney}</strong><br>${t('performance')} <strong style="color:#ff0;">${percentage}%</strong><br><br>`;
    let isGameOver = (percentage < 60 || playerMoney < 0) && total > 0;

    // Aviso de cheats en el reporte
    const cheatsNotice = (!storyMode && cheatsUsedThisRun)
        ? `<div style="text-align:center; background:#1a0000; border:3px solid #ff4400; padding:8px; margin-bottom:8px; font-size:8px; color:#ff6633;">⚠ CHEATS ACTIVADOS — puntaje no cuenta para el ranking</div>`
        : '';

    if (percentage === 100 && !isGameOver) { feed += `<img id="tuto-photo" src="assets/personajes/tutor.png" style="width:120px; border:4px solid #555; border-radius:8px; margin: 10px auto; display:block; image-rendering:pixelated;" onerror="this.style.display='none'"><span style="color:#0f0;">${t('borie_100')}</span>`; } 
    else if (percentage >= 80 && !isGameOver) { feed += `<span style="color:#0f0;">${t('borie_80')}</span>`; } 
    else if (percentage >= 60 && !isGameOver) { feed += `<span style="color:#ffcc00;">${t('borie_70')}</span>`; } 
    else { feed += `<span style="color:#f00;">${t('borie_fail')}</span>`; isGameOver = true; }
    
    feed += `</div>`;
    
    let sc = document.getElementById('summary-content'); if(sc) sc.innerHTML = cheatsNotice + html + feed;
    let bns = document.getElementById('btn-next-shift'); if(bns) bns.style.display = isGameOver ? 'none' : 'inline-block';
    let bs = document.getElementById('btn-store'); if(bs) bs.style.display = isGameOver ? 'none' : 'inline-block';
    let ber = document.getElementById('btn-end-run'); if(ber) ber.innerText = isGameOver ? t('finish') : t('resign');
}

function showCaseDetail(idx) {
    try { playSFX('click'); } catch(e) {}
    const d = playerDecisions[idx];
    if (!d) return;
    const c = d.caseData;
    const lang = currentLang === 'en' ? 'en' : 'es';
    const choiceLabel = { C1: t('btn_c1'), C2: t('btn_c2'), C3: t('btn_c3'), ALTA: t('btn_alta') };
    const catRationale = {
        es: {
            C1: 'Riesgo de muerte inminente. Requiere intervención inmediata en el reanimador.',
            C2: 'Urgencia mayor sin riesgo de muerte inmediato. Necesita atención rápida en observación.',
            C3: 'Urgencia menor. Puede aguardar su turno sin riesgo de deterioro inmediato.',
            ALTA: 'No requiere atención en urgencias. Debe ser derivado a atención primaria o SAPU.'
        },
        en: {
            C1: 'Imminent risk of death. Requires immediate intervention in the resuscitation room.',
            C2: 'Major urgency without immediate risk of death. Needs prompt care in observation.',
            C3: 'Minor urgency. Can wait their turn without risk of rapid deterioration.',
            ALTA: 'Does not require emergency care. Should be referred to primary care.'
        }
    };
    const imgSrc = `assets/personajes/${c.folder}/${c.assignedImg}.png`;
    const correctOutcome = c.outcomes[c.correct];
    const wasCorrect = d.correct;
    const chosenLabel = choiceLabel[d.choiceMade] || d.choiceMade;
    const correctCatLabel = choiceLabel[c.correct] || c.correct;
    const statusColor = wasCorrect ? '#00ff00' : '#ff4444';
    const statusText = wasCorrect ? (lang === 'en' ? '✔ CORRECT' : '✔ CORRECTO') : (lang === 'en' ? '✖ INCORRECT' : '✖ INCORRECTO');
    document.getElementById('cd-title').innerText = c.name;
    document.getElementById('cd-body').innerHTML = `
        <div style="display:flex; gap:12px; align-items:flex-end; margin-bottom:12px;">
            <img src="${imgSrc}" style="width:80px; height:110px; object-fit:contain; object-position:bottom; border:2px solid #333; image-rendering:pixelated; flex-shrink:0; background:#111;" onerror="this.style.display='none'">
            <div style="flex:1; font-size:8px; color:#aaa; line-height:2;">
                <div style="color:#ccc;">${c.demo.replace(/<br>/g, ' | ')}</div>
                ${c.vitals ? `<div style="color:#00ffff; margin-top:2px;">${c.vitals}</div>` : ''}
                ${c.exam ? `<div style="color:#ffffaa; margin-top:4px;"><span style="color:#555; font-size:7px;">${lang === 'en' ? 'EXAM: ' : 'EXAMEN: '}</span>${c.exam}</div>` : ''}
            </div>
        </div>
        <div style="font-size:8px; line-height:2; border-top:1px dashed #333; padding-top:10px;">
            <div>${lang === 'en' ? 'Your choice' : 'Tu elección'}: <strong style="color:${statusColor};">${chosenLabel} — ${statusText}</strong></div>
            <div>${lang === 'en' ? 'Correct triage' : 'Triage correcto'}: <strong style="color:#ffeb3b;">${correctCatLabel}</strong></div>
            <div style="color:#aaa; margin-top:6px; padding:8px; background:#0a1a08; border-left:3px solid #00ff88; line-height:1.7;">${catRationale[lang][c.correct]}</div>
            <div style="color:#ccc; margin-top:8px; padding:8px; background:#111; border:1px dashed #333; line-height:1.7;">
                <span style="color:#555; font-size:7px; display:block; margin-bottom:3px;">${lang === 'en' ? 'IF HANDLED CORRECTLY:' : 'SI SE MANEJA CORRECTAMENTE:'}</span>
                ${correctOutcome.fate}
            </div>
            ${!wasCorrect ? `<div style="color:#ffaaaa; margin-top:6px; padding:8px; background:#100505; border:1px dashed #550000; line-height:1.7;">
                <span style="color:#555; font-size:7px; display:block; margin-bottom:3px;">${lang === 'en' ? 'WHAT HAPPENED:' : 'LO QUE OCURRIÓ:'}</span>
                ${d.outcomeText}
            </div>` : ''}
        </div>
    `;
    document.getElementById('case-detail-modal').classList.remove('hidden');
}

function closeCaseDetail() {
    try { playSFX('click'); } catch(e) {}
    document.getElementById('case-detail-modal').classList.add('hidden');
}

function quitMidShift() { 
    try { playSFX('click'); } catch(e){} 
    let pm = document.getElementById('pause-modal'); if(pm) pm.classList.add('hidden');
    resetAndGoToMenu(); 
}

function endRun() {
    try { playSFX('click'); } catch(e){}
    // Si se usaron cheats en modo arcade, no guardar puntaje
    if (!storyMode && cheatsUsedThisRun) {
        let ss = document.getElementById('summary-screen'); if(ss) ss.classList.add('hidden');
        justFinishedRun = true;
        openLeaderboard(-1);
        return;
    }
    let ss = document.getElementById('summary-screen'); if(ss) ss.classList.add('hidden');
    let sm = document.getElementById('signature-modal'); if(sm) sm.classList.remove('hidden');
    // Mostrar "VOLVER" solo si no es game over (el botón era "RENUNCIAR", no "FINALIZAR")
    let btnBack = document.getElementById('btn-cancel-endrun');
    let ber = document.getElementById('btn-end-run');
    if (btnBack) btnBack.style.display = (ber && ber.innerText === 'RENUNCIAR') ? 'block' : 'none';
    let correctCount = (!storyMode && arcadeAllDecisions.length > 0 ? arcadeAllDecisions : playerDecisions).filter(d => d.correct).length;
    let total = (!storyMode && arcadeAllDecisions.length > 0 ? arcadeAllDecisions : playerDecisions).length;
    let percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    sessionStorage.setItem('finalPct', percentage); sessionStorage.setItem('finalMoney', playerMoney);
}

function cancelEndRun() {
    try { playSFX('click'); } catch(e){}
    let sm = document.getElementById('signature-modal'); if(sm) sm.classList.add('hidden');
    let ss = document.getElementById('summary-screen'); if(ss) ss.classList.remove('hidden');
}

function resetAndGoToMenu() {
    sessionStorage.setItem('skipIntro', 'true'); 
    playerMoney = 0; playerLawyers = 0; playerAssistants = 0; availableCases = []; arcadeAllDecisions = []; justFinishedRun = false;
    setTimeout(() => location.reload(), 200); 
}
