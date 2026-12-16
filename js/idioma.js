// Textos de la interfaz en español/inglés y funciones de localización

// ============================================================
//  LOCALIZACIÓN
// ============================================================
const STRINGS = {
    es: {
        start_shift:'INICIAR TURNO', rankings:'RANKING', collectibles:'COLECCIONABLES', settings:'AJUSTES',
        back_menu:'VOLVER AL MENÚ', game_mode:'MODOS DE JUEGO', new_story:'NUEVA HISTORIA',
        new_story_sub:'Narrativa, guardado, personaje', load_story:'CARGAR HISTORIA',
        load_story_sub:'Continuar partida guardada', arcade_sub:'Turnos ilimitados, ranking global',
        tutorial_sub:'Aprende el sistema de triage', back:'VOLVER', music_volume:'VOLUMEN MÚSICA',
        language_btn:'🌐 IDIOMA: ESPAÑOL', paused:'PAUSA', resume:'REANUDAR', quit_menu:'SALIR AL MENÚ',
        time:'TIEMPO:', clinical_sheet:'FICHA CLÍNICA:', actions:'ACCIONES', categorization:'CATEGORIZACIÓN',
        btn_history:'ANTECEDENTES', btn_exam:'EXAMEN FÍSICO', btn_assistant:'ASISTENTE',
        btn_c1:'REANIMACIÓN', btn_c2:'OBSERVACIÓN', btn_c3:'PUEDE ESPERAR', btn_alta:'ALTA',
        report_title:'REPORTE DE TURNO', next_shift:'SIGUIENTE TURNO', store:'TIENDA',
        resign:'RENUNCIAR', finish:'FINALIZAR', balance:'SALDO ACTUAL:', performance:'RENDIMIENTO:',
        borie_100:'"Estoy orgulloso de ti."', borie_80:'"Sobresaliente. Nos vemos mañana."',
        borie_70:'"Suficiente."', borie_fail:'"La verdadera urgencia eres tú... ESTÁS DESPEDIDO."',
        terms_tab:'TÉRMINOS MED.', chars_tab:'PERSONAJES',
        patients:'PACIENTES:', hall_of_fame:'SALÓN DE LA FAMA',
        end_of_shift:'FIN DE GUARDIA', sign_book:'Tu servicio ha terminado.<br>Firma el libro para el registro histórico.',
        save_exit:'GUARDAR Y SALIR', skip:'OMITIR',
        shift_warning:'Cambio de turno.<br>Cierre el caso.',
        rank_no_records:'Aún no hay registros en este hospital.',
        rank_pos:'POS', rank_doctor:'DOCTOR', rank_funds:'FONDOS', rank_success:'ÉXITO',
        collectibles_title:'COLECCIONABLES', discovered:'DESCUBIERTOS',
        chars_coming:'Desbloquea personajes<br>completando casos únicos.<br><br>[PRÓXIMAMENTE]',
        admin_mode:'MODO ADMIN', speed_cheat_off:'Velocidad x2: OFF', speed_cheat_on:'Velocidad x2: ON',
        god_cheat_off:'Hipócrates: OFF', god_cheat_on:'Hipócrates: ON',
        new_shift_config:'NUEVO TURNO — CONFIGURACIÓN',
        your_title:'TU TÍTULO', your_name:'TU NOMBRE',
        partner_name:'NOMBRE DE TU PAREJA', partner_pronoun:'PRONOMBRE DE TU PAREJA',
        begin:'COMENZAR',
        prologue_hint:'▶ clic / espacio para continuar',
        mannequin:'Soy un maniquí de pruebas, doc. Practique conmigo.',
        store_title:'SINDICATO Y ASOCIADOS',
        item_lawyer_name:'Abogado del Diablo', item_lawyer_desc:'1 Uso. Bloquea<br>la multa de<br>una demanda.', item_lawyer_cost:'COSTO: $100',
        item_assistant_name:'Criptoasistente', item_assistant_desc:'1 Uso. Te dice<br>dinero y % de éxito<br>actual del turno.', item_assistant_cost:'COSTO: $25',
        buy:'COMPRAR', back_report:'VOLVER AL REPORTE',
        pick_battles_off:'Elige tus Batallas: OFF', pick_battles_on:'Elige tus Batallas: ON',
        pick_next_title:'&#x2605; SIGUIENTE PACIENTE',
        pick_shift_over:'Turno terminando — no disponible.',
        pick_selected:'&#x2713; Seleccionado',
        firsttime_title:'¡EY, ESPERA!',
        firsttime_body:'Es la primera vez que entras al juego.<br>¿No preferirías echarle<br>un ojo al tutorial primero?',
        firsttime_yes:'SÍ, IR AL TUTORIAL',
        firsttime_no:'NO, CONTINUAR',
        load_game:'CARGAR PARTIDA', save_game:'GUARDAR PARTIDA', cancel:'CANCELAR',
        save_before_exit_title:'¿GUARDAR ANTES DE SALIR?',
        save_before_exit_body:'Tienes progreso sin guardar.<br>¿Deseas guardar antes de salir?',
        save_and_exit:'GUARDAR Y SALIR', exit_no_save:'SALIR SIN GUARDAR', exit_btn:'SALIR',
        slot:'RANURA', slot_empty:'[Vacío]', slot_day:'Día', saved_ok:'Guardado en Ranura',
        bedroom_day:'DÍA', bedroom_fail_title:'GUARDIA FALLIDA',
        bedroom_fail_body:'Resultados insuficientes.\nEl hospital prescinde de tus servicios, {name}.',
        bedroom_ok_title:'FIN DE TURNO',
        bedroom_ok_body:'Llegaste a casa después del turno.\nDescansa, {name}.',
        phone_calling:'te está llamando...', phone_answer:'Contestar', phone_ignore:'Ignorar',
        phone_convo_hello:'"¡Hola! ¿Cómo te fue? ¿Nos vemos esta noche?"',
        phone_choice_yes:'Sí, claro', phone_choice_no:'No puedo',
        phone_why:'¿Por qué no puedes?',
        phone_choice_work:'Quedaré trabajando', phone_choice_want:'No quiero',
        phone_convo_yes_resp:'"¡Qué bueno! Cuenta conmigo. ¡Ánimo con lo que queda del turno!"',
        phone_convo_no_work:'"Ah... está bien. ¡Ánimo! Nos vemos otro día entonces."',
        phone_convo_no_want:'"...Oh. Bueno, oye. Cuídate."',
    },
    en: {
        start_shift:'START SHIFT', rankings:'RANKINGS', collectibles:'COLLECTIBLES', settings:'SETTINGS',
        back_menu:'BACK TO MENU', game_mode:'GAME MODE', new_story:'NEW STORY',
        new_story_sub:'Narrative, saves, character', load_story:'LOAD STORY',
        load_story_sub:'Continue a saved game', arcade_sub:'Unlimited shifts, global rankings',
        tutorial_sub:'Learn the triage system', back:'BACK', music_volume:'MUSIC VOLUME',
        language_btn:'🌐 LANGUAGE: ENGLISH', paused:'PAUSED', resume:'RESUME', quit_menu:'BACK TO MENU',
        time:'TIME:', clinical_sheet:'CLINICAL RECORD:', actions:'ACTIONS', categorization:'CATEGORIZE',
        btn_history:'HISTORY', btn_exam:'PHYSICAL EXAM', btn_assistant:'ASSISTANT',
        btn_c1:'RESUSCITATION', btn_c2:'OBSERVATION', btn_c3:'CAN WAIT', btn_alta:'DISCHARGE',
        report_title:'SHIFT REPORT', next_shift:'NEXT SHIFT', store:'SHOP',
        resign:'RESIGN', finish:'FINISH', balance:'CURRENT BALANCE:', performance:'PERFORMANCE:',
        borie_100:'"I am proud of you."', borie_80:'"Outstanding. See you tomorrow."',
        borie_70:'"Good enough."', borie_fail:'"The real emergency is you… YOU\'RE FIRED."',
        terms_tab:'MED. TERMS', chars_tab:'CHARACTERS',
        patients:'PATIENTS:', hall_of_fame:'HALL OF FAME',
        end_of_shift:'END OF SHIFT', sign_book:'Your service is over.<br>Sign the book for the historical record.',
        save_exit:'SAVE & EXIT', skip:'SKIP',
        shift_warning:'Shift change.<br>Close the case.',
        rank_no_records:'No records in this hospital yet.',
        rank_pos:'POS', rank_doctor:'DOCTOR', rank_funds:'FUNDS', rank_success:'SUCCESS',
        collectibles_title:'COLLECTIBLES', discovered:'DISCOVERED',
        chars_coming:'Unlock characters<br>by completing unique cases.<br><br>[COMING SOON]',
        admin_mode:'ADMIN MODE', speed_cheat_off:'Speed x2: OFF', speed_cheat_on:'Speed x2: ON',
        god_cheat_off:'Hippocrates: OFF', god_cheat_on:'Hippocrates: ON',
        new_shift_config:'NEW SHIFT — SETUP',
        your_title:'YOUR TITLE', your_name:'YOUR NAME',
        partner_name:'PARTNER\'S NAME', partner_pronoun:'PARTNER\'S PRONOUN',
        begin:'BEGIN',
        prologue_hint:'▶ click / space to continue',
        mannequin:'I am a practice dummy, doc. Train with me.',
        store_title:'UNION & ASSOCIATES',
        item_lawyer_name:'Devil\'s Advocate', item_lawyer_desc:'1 Use. Blocks<br>the fine from<br>a lawsuit.', item_lawyer_cost:'COST: $100',
        item_assistant_name:'Cryptoassistant', item_assistant_desc:'1 Use. Tells you<br>your current money &<br>success rate.', item_assistant_cost:'COST: $25',
        buy:'BUY', back_report:'BACK TO REPORT',
        pick_battles_off:'Pick Your Battles: OFF', pick_battles_on:'Pick Your Battles: ON',
        pick_next_title:'&#x2605; NEXT PATIENT',
        pick_shift_over:'Shift ending — unavailable.',
        pick_selected:'&#x2713; Selected',
        firsttime_title:'HEY, WAIT!',
        firsttime_body:"It's your first time here.<br>Wouldn't you like to check<br>the tutorial first?",
        firsttime_yes:'YES, GO TO TUTORIAL',
        firsttime_no:'NO, CONTINUE',
        load_game:'LOAD GAME', save_game:'SAVE GAME', cancel:'CANCEL',
        save_before_exit_title:'SAVE BEFORE LEAVING?',
        save_before_exit_body:'You have unsaved progress.<br>Do you want to save before leaving?',
        save_and_exit:'SAVE AND EXIT', exit_no_save:'EXIT WITHOUT SAVING', exit_btn:'EXIT',
        slot:'SLOT', slot_empty:'[Empty]', slot_day:'Day', saved_ok:'Saved in Slot',
        bedroom_day:'DAY', bedroom_fail_title:'FAILED SHIFT',
        bedroom_fail_body:"Insufficient results.\nThe hospital is letting you go, {name}.",
        bedroom_ok_title:'END OF SHIFT',
        bedroom_ok_body:"You made it home after your shift.\nRest up, {name}.",
        phone_calling:'is calling...', phone_answer:'Answer', phone_ignore:'Ignore',
        phone_convo_hello:'"Hey! How did it go? Are we still on for tonight?"',
        phone_choice_yes:'Yes, of course', phone_choice_no:"Can't make it",
        phone_why:"Why not?",
        phone_choice_work:'Staying at work', phone_choice_want:"Don't want to",
        phone_convo_yes_resp:'"Great! I\'ll be there. Hang in there for the rest of your shift!"',
        phone_convo_no_work:'"Oh... alright. Hang in there! We\'ll catch up another day."',
        phone_convo_no_want:'"...Oh. Okay then. Take care."',
    }
};
function t(key) { return (STRINGS[currentLang] || STRINGS.es)[key] || STRINGS.es[key] || key; }
function toggleLanguage() {
    try { playSFX('click'); } catch(e) {}
    currentLang = currentLang === 'es' ? 'en' : 'es';
    localStorage.setItem('gameLanguage', currentLang);
    applyLang();
    // Re-localizar la bolsa de casos pendientes sin perder el estado de juego
    if (availableCases && availableCases.length > 0) {
        availableCases = availableCases.map(c => {
            const orig = baseCases.find(bc => bc.name === c.name);
            if (!orig) return c;
            const fresh = JSON.parse(JSON.stringify(orig));
            fresh.assignedImg = c.assignedImg;
            fresh.historyUsed = c.historyUsed;
            fresh.examUsed = c.examUsed;
            fresh.assistantUsed = c.assistantUsed;
            return localizeCase(fresh);
        });
    }
}
function applyLang() {
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    const setById = (id, key) => { let el = document.getElementById(id); if (el) el.innerText = t(key); };
    setById('btn-history', 'btn_history');
    setById('btn-exam', 'btn_exam');
    setById('btn-c1', 'btn_c1');
    setById('btn-c2', 'btn_c2');
    setById('btn-c3', 'btn_c3');
    setById('btn-alta', 'btn_alta');
    setById('tab-terminos', 'terms_tab');
    setById('tab-personajes', 'chars_tab');
    setById('btn-lang', 'language_btn');
    setById('btn-bedroom-next', 'next_shift');
    setById('btn-bedroom-store', 'store');
    // shift-warning text (actualizar si está visible)
    const sw = document.getElementById('shift-warning');
    if (sw) sw.innerHTML = t('shift_warning');
    // re-render chars panel if visible
    const charPanel = document.getElementById('collect-panel-personajes');
    if (charPanel && !charPanel.classList.contains('hidden')) renderCollectiblesChars();
    // placeholders de inputs
    const pni = document.getElementById('player-name-input');
    if (pni) pni.placeholder = t('your_name');
    const ipn = document.getElementById('input-player-name');
    if (ipn) ipn.placeholder = t('your_name');
    // version label
    const vl = document.getElementById('version-label');
    if (vl) vl.textContent = (currentLang === 'en' ? 'Version' : 'Versión') + ' 8.2.2';
    // cheat buttons con estado actual
    const btnSpeed = document.getElementById('btn-cheat-speed');
    if (btnSpeed) { const on = cheatSpeed === 2; btnSpeed.innerText = on ? t('speed_cheat_on') : t('speed_cheat_off'); }
    const btnGod = document.getElementById('btn-cheat-god');
    if (btnGod) { btnGod.innerText = cheatGodMode ? t('god_cheat_on') : t('god_cheat_off'); }
    const btnPick = document.getElementById('btn-cheat-pick');
    if (btnPick) { btnPick.innerText = cheatPickNext ? t('pick_battles_on') : t('pick_battles_off'); }
    if (cheatPickNext) refreshPickNextPanel();
}
function localizeDemo(str) {
    if (currentLang === 'es') return str;
    return str.replace('Edad:','Age:').replace('Sexo: M','Sex: M').replace('Sexo: F','Sex: F')
        .replace('Género: Masc','Gender: Male').replace('Género: Fem','Gender: Female')
        .replace('Género: Niño','Gender: Male').replace('Género: Niña','Gender: Female')
        .replace('(Madre)','(Mother)').replace('(Padre)','(Father)').replace('(Hija)','(Daughter)');
}
function localizeVitals(str) {
    if (currentLang === 'es') return str;
    return str.replace('PA:','BP:').replace('FC:','HR:').replace('FR:','RR:').replace('Sat:','SpO2:')
        .replace('Estables','Stable').replace('Normales','Normal');
}
function localizeCase(c) {
    if (currentLang === 'es') return c;
    const tx = caseTextsEN[c.name];
    if (!tx) return c;
    const lc = Object.assign({}, c);
    lc.demo = localizeDemo(c.demo);
    lc.vitals = localizeVitals(c.vitals);
    if (tx.desc) lc.desc = tx.desc;
    if (tx.history) lc.history = tx.history;
    if (tx.exam) lc.exam = tx.exam;
    if (tx.outcomes) {
        lc.outcomes = {};
        for (const k in c.outcomes) {
            lc.outcomes[k] = Object.assign({}, c.outcomes[k]);
            if (tx.outcomes[k]) {
                if (tx.outcomes[k].reaction) lc.outcomes[k].reaction = tx.outcomes[k].reaction;
                if (tx.outcomes[k].fate) lc.outcomes[k].fate = tx.outcomes[k].fate;
            }
        }
    }
    return lc;
}
