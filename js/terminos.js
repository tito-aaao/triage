// Sistema educativo: términos médicos resaltados, modal y coleccionables

// ============================================================
//  SISTEMA EDUCATIVO — TÉRMINOS MÉDICOS
// ============================================================
const medTerms = [
    // --- CON IMAGEN ---
    { id: 'blumberg',        label: 'Signo de Blumberg',              label_en: 'Blumberg Sign',
      explanation: 'Se comprime lentamente la fosa ilíaca derecha y al soltar bruscamente el dolor aumenta ("dolor de rebote"). Positivo en apendicitis y otras causas de peritonitis.',
      explanation_en: 'The right iliac fossa is slowly compressed and quickly released — sudden pain on release ("rebound tenderness"). Positive in appendicitis and other causes of peritonitis.',
      image: 'assets/Otros/terminos/blumberg.png' },
    { id: 'murphy',          label: 'Signo de Murphy',                label_en: "Murphy's Sign",
      explanation: 'Se presiona bajo el reborde costal derecho mientras el paciente inspira. Si el dolor le corta la inspiración, sugiere inflamación de la vesícula biliar (colecistitis).',
      explanation_en: 'The examiner presses under the right costal margin while the patient inhales. If pain stops the inhalation, it suggests gallbladder inflammation (cholecystitis).',
      image: 'assets/Otros/terminos/murphy.png' },
    { id: 'homans',          label: 'Signo de Homans',                label_en: "Homans' Sign",          match_en: 'Homans',
      explanation: 'Se flexiona la rodilla del paciente y se dobla el pie hacia arriba. Dolor en la pantorrilla sugiere Trombosis Venosa Profunda (TVP): un coágulo en las venas profundas de la pierna.',
      explanation_en: "The patient's knee is flexed and the foot is bent upward. Calf pain suggests Deep Vein Thrombosis (DVT): a clot in the deep veins of the leg.",
      image: 'assets/Otros/terminos/homans.png' },
    { id: 'punhopercusion',  label: 'Puñopercusión lumbar',   match: 'Puñopercusión',    label_en: 'CVA Tenderness',      match_en: 'CVA tenderness',
      explanation: 'Se golpea suavemente la espalda baja a nivel del riñón con el puño cerrado. Si duele, indica inflamación renal (pielonefritis) o cólico nefrítico activo.',
      explanation_en: 'The examiner gently strikes the lower back at kidney level with a closed fist. Pain indicates kidney inflammation (pyelonephritis) or active renal colic.',
      image: 'assets/Otros/terminos/punhopercusion.png' },
    { id: 'ottawa',          label: 'Reglas de Ottawa',        match: 'Ottawa',           label_en: 'Ottawa Rules',        match_en: 'Ottawa',
      explanation: 'Criterios clínicos para decidir si un esguince de tobillo necesita radiografía. Se examinan zonas específicas de dolor óseo. Si son negativas, es improbable una fractura.',
      explanation_en: 'Clinical criteria to determine if an ankle sprain needs an X-ray. Specific areas of bony tenderness are examined. If negative, a fracture is unlikely.',
      image: 'assets/Otros/terminos/ottawa.png' },
    { id: 'tiraje',          label: 'Tiraje intercostal',              label_en: 'Intercostal Retractions', match_en: 'intercostal retractions',
      explanation: 'Hundimiento visible de los espacios entre costillas al respirar. Indica que el paciente usa músculos accesorios por dificultad respiratoria significativa.',
      explanation_en: 'Visible sinking of the spaces between ribs during breathing. Indicates the patient is using accessory muscles due to significant respiratory difficulty.',
      image: 'assets/Otros/terminos/tiraje.png' },
    { id: 'dorso_tenedor',   label: 'Deformidad en dorso de tenedor', match: 'dorso de tenedor', label_en: 'Dinner Fork Deformity', match_en: 'dinner fork deformity',
      explanation: 'Aspecto clásico de la fractura de Colles (muñeca): la mano queda desplazada hacia atrás respecto al antebrazo, como el perfil del mango de un tenedor visto de costado.',
      explanation_en: 'The classic appearance of a Colles fracture (wrist): the hand is displaced backward relative to the forearm, like the profile of a fork handle viewed from the side.',
      image: 'assets/Otros/terminos/dorso_tenedor.png' },
    { id: 'charretera',      label: 'Deformidad en charretera',        label_en: 'Shoulder Squaring',      match_en: 'shoulder squaring',
      explanation: 'Pérdida del relieve redondeado del hombro por luxación glenohumeral. El hombro queda cuadrado con un hueco bajo el acromion, como si faltara la charretera de un uniforme.',
      explanation_en: 'Loss of the normal rounded shoulder contour due to glenohumeral dislocation. The shoulder looks squared with a hollow beneath the acromion.',
      image: 'assets/Otros/terminos/charretera.png' },
    // --- SIN IMAGEN ---
    { id: 'diaforetico',     label: 'Diaforético/a',          match: 'Diaforético',       label_en: 'Diaphoretic',         match_en: 'diaphoretic',
      explanation: 'Persona que suda de manera fría y profusa. En urgencias es señal de alarma: puede indicar shock, infarto agudo al miocardio, hipoglicemia severa u otra emergencia.',
      explanation_en: 'A person sweating cold and profusely. In the emergency department it is an alarm sign: may indicate shock, acute myocardial infarction, severe hypoglycemia, or another emergency.' },
    { id: 'rigidez_nuca',    label: 'Rigidez de nuca',                 label_en: 'Nuchal Rigidity',        match_en: 'nuchal rigidity',
      explanation: 'Incapacidad o dolor intenso al doblar el cuello hacia adelante. Es un signo meníngeo que alerta sobre posible meningitis o hemorragia subaracnoidea.',
      explanation_en: 'Inability or intense pain when bending the neck forward. A meningeal sign that alerts to possible meningitis or subarachnoid hemorrhage.' },
    { id: 'fotofobia',       label: 'Fotofobia',                       label_en: 'Photophobia',            match_en: 'photophobia',
      explanation: 'Molestia o dolor intenso ante la exposición a la luz. Junto a cefalea intensa y rigidez de nuca, forma la tríada meníngea clásica. El paciente evita la luz o tapa la cara.',
      explanation_en: 'Discomfort or intense pain on exposure to light. Together with severe headache and nuchal rigidity, it forms the classic meningeal triad. The patient avoids light or covers their face.' },
    { id: 'midriasis',       label: 'Midriasis / Pupilas midriáticas', matchRegex: 'midriátic(?:as?)?|midriasis',
      label_en: 'Mydriasis / Dilated Pupils', matchRegex_en: 'mydriasis|dilated pupils?',
      explanation: 'Pupilas dilatadas más allá de lo normal. Puede indicar intoxicación por cocaína o anticolinérgicos, lesión neurológica grave o, en el peor caso, muerte encefálica.',
      explanation_en: 'Pupils dilated beyond normal. May indicate cocaine or anticholinergic toxicity, severe neurological injury, or in the worst case, brain death.' },
    { id: 'epoc',            label: 'EPOC',                            label_en: 'COPD',                  match_en: 'COPD',
      explanation: 'Enfermedad Pulmonar Obstructiva Crónica. Cubre la bronquitis crónica y el enfisema, causadas principalmente por el tabaquismo. Genera una dificultad respiratoria progresiva e irreversible.',
      explanation_en: 'Chronic Obstructive Pulmonary Disease. Encompasses chronic bronchitis and emphysema, mainly caused by smoking. It produces a progressive and irreversible difficulty breathing.' },
    { id: 'timpanismo',      label: 'Timpanismo',                      label_en: 'Tympany',               match_en: 'tympany',
      explanation: 'Sonido hueco como un tambor al percutir el tórax o abdomen. En el tórax indica aire donde no debe haber, como ocurre en un neumotórax (aire en la cavidad pleural).',
      explanation_en: 'A hollow, drum-like sound when percussing the chest or abdomen. In the chest it indicates air where there should be none, as in a pneumothorax (air in the pleural cavity).' },
    { id: 'hemiparesia',     label: 'Hemiparesia',                     label_en: 'Hemiparesis',           match_en: 'hemiparesis',
      explanation: 'Debilidad muscular que afecta la mitad del cuerpo: brazo y pierna del mismo lado. Es síntoma clásico de un ACV (accidente cerebrovascular o derrame cerebral).',
      explanation_en: 'Muscle weakness affecting one side of the body: arm and leg on the same side. A classic symptom of a stroke (cerebrovascular accident).' },
    { id: 'afasia',          label: 'Afasia de expresión',             label_en: 'Expressive Aphasia',   match_en: 'aphasia',
      explanation: 'El paciente entiende lo que se le dice pero no puede articular palabras correctamente, por daño en el área del lenguaje del cerebro. Es una señal clara de ACV.',
      explanation_en: "The patient understands what is said but cannot articulate words correctly, due to damage in the brain's language area. A clear sign of stroke." },
    { id: 'fib_auricular',   label: 'Fibrilación auricular',           label_en: 'Atrial Fibrillation',  match_en: 'atrial fibrillation',
      explanation: 'Arritmia cardíaca donde las aurículas laten de forma caótica e irregular. Eleva el riesgo de coágulos que pueden viajar al cerebro y provocar un ACV isquémico.',
      explanation_en: 'A cardiac arrhythmia in which the atria beat chaotically and irregularly. Increases the risk of clots that can travel to the brain and cause an ischemic stroke.' },
    { id: 'abdomen_tabla',   label: 'Abdomen en tabla',                label_en: 'Board-like Abdomen',   match_en: 'board-like abdomen',
      explanation: 'Abdomen completamente rígido y duro como madera por contracción muscular involuntaria. Es señal de peritonitis: inflamación/infección del peritoneo, la membrana que recubre las vísceras.',
      explanation_en: 'Completely rigid abdomen, hard as wood, due to involuntary muscle contraction. A sign of peritonitis: inflammation/infection of the peritoneum, the membrane lining the abdominal organs.' },
    { id: 'globo_vesical',   label: 'Globo vesical',                   label_en: 'Bladder Distension',   match_en: 'bladder distension',
      explanation: 'Vejiga urinaria muy distendida que el paciente no puede vaciar. Se palpa como un bulto doloroso en el bajo vientre. Requiere sondaje vesical urgente para evitar daño renal.',
      explanation_en: 'Greatly distended bladder that the patient cannot empty. It is felt as a painful lump in the lower abdomen. Requires urgent catheterization to prevent kidney damage.' },
    { id: 'sibilancias',     label: 'Sibilancias',                     label_en: 'Wheezing',             match_en: 'wheezing',
      explanation: 'Silbidos al respirar producidos por el estrechamiento de los bronquios. Son el sonido típico de una crisis asmática. Se escuchan principalmente al espirar (botar el aire).',
      explanation_en: 'Whistling sounds during breathing caused by narrowing of the bronchi. The typical sound of an asthma attack. Heard mainly during exhalation.' },
    { id: 'estridor',        label: 'Estridor',                        label_en: 'Stridor',              match_en: 'stridor',
      explanation: 'Ruido agudo y chirriante al inspirar, por obstrucción de la vía aérea alta (laringe o tráquea). A diferencia de las sibilancias, el estridor indica una emergencia respiratoria inminente.',
      explanation_en: 'A high-pitched, harsh sound on inhalation caused by obstruction of the upper airway (larynx or trachea). Unlike wheezing, stridor indicates an imminent respiratory emergency.' },
    { id: 'isocoricas',      label: 'Pupilas isocóricas',     match: 'isocóricas',         label_en: 'Isocoric Pupils',      match_en: 'isocoric',
      explanation: 'Ambas pupilas del mismo tamaño, lo que se considera normal. Confirma funcionamiento neurológico adecuado. La asimetría (anisocoria) alerta de posible lesión cerebral grave.',
      explanation_en: 'Both pupils the same size, which is considered normal. Confirms adequate neurological function. Asymmetry (anisocoria) alerts to possible serious brain injury.' },
    { id: 'retencion_urin',  label: 'Retención urinaria',              label_en: 'Urinary Retention',   match_en: 'urinary retention',
      explanation: 'Incapacidad de vaciar la vejiga a pesar de estar llena. Produce dolor hipogástrico intenso. Puede deberse a obstrucción prostática o a fármacos anticolinérgicos.',
      explanation_en: 'Inability to empty the bladder despite it being full. It causes intense hypogastric pain. May be due to prostatic obstruction or anticholinergic medications.' },
    { id: 'ictericia',       label: 'Ictericia',                       label_en: 'Jaundice',             match_en: 'jaundice',
      explanation: 'Coloración amarillenta de piel y ojos por acumulación de bilirrubina. Indica problema hepático o biliar. Asociada a dolor abdominal, sugiere obstrucción de la vía biliar.',
      explanation_en: 'Yellowish coloration of skin and eyes due to bilirubin buildup. Indicates a hepatic or biliary problem. Associated with abdominal pain, it suggests bile duct obstruction.' },
    { id: 'glasgow',         label: 'Glasgow',                         label_en: 'Glasgow Coma Scale',  match_en: 'Glasgow',
      explanation: 'Escala de Coma de Glasgow: evalúa nivel de conciencia. Máximo 15 (normal) y mínimo 3 (coma profundo). Evalúa apertura ocular, respuesta verbal y motora. Menos de 8 suele requerir intubación.',
      explanation_en: 'Glasgow Coma Scale: assesses level of consciousness. Maximum 15 (normal), minimum 3 (deep coma). Evaluates eye opening, verbal, and motor response. Below 8 usually requires intubation.' },
    { id: 'cremasterico',    label: 'Reflejo cremastérico',   match: 'cremastérico',        label_en: 'Cremasteric Reflex',   match_en: 'cremasteric reflex',
      explanation: 'Al estimular la cara interna del muslo, el testículo sube. Su ausencia unilateral indica posible torsión testicular: el testículo gira sobre su eje cortando el flujo sanguíneo. Emergencia quirúrgica.',
      explanation_en: 'Stroking the inner thigh causes the testicle to rise. Unilateral absence indicates possible testicular torsion: the testicle twists on its axis cutting blood flow. Surgical emergency.' },
    { id: 'supraesternal',   label: 'Retracción supraesternal', match: 'supraesternal',     label_en: 'Suprasternal Retraction', match_en: 'suprasternal',
      explanation: 'Hundimiento visible sobre el esternón al intentar inspirar. Indica obstrucción grave de la vía aérea superior o insuficiencia respiratoria severa con uso de toda la musculatura accesoria.',
      explanation_en: 'Visible sinking above the sternum when trying to inhale. Indicates severe upper airway obstruction or severe respiratory failure with use of all accessory musculature.' },
    { id: 'crepitaciones',   label: 'Crepitaciones',                   label_en: 'Crackles',             match_en: 'crackles',
      explanation: 'Sonidos crujientes o esponjosos al auscultar el pulmón. Indican que los alvéolos están llenos de líquido (pus, agua o sangre), como en la neumonía o la insuficiencia cardíaca.',
      explanation_en: 'Crackling or spongy sounds heard when listening to the lungs. Indicate the alveoli are filled with fluid (pus, water, or blood), as in pneumonia or heart failure.' },
    { id: 'hematuria',       label: 'Hematuria macroscópica',          label_en: 'Gross Hematuria',      match_en: 'hematuria',
      explanation: '"Macroscópica" = visible a simple vista: orina roja o marrón por presencia de sangre. Puede indicar infección urinaria, cálculos, tumor o traumatismo del sistema urinario.',
      explanation_en: '"Gross" = visible to the naked eye: red or brown urine due to blood. May indicate urinary tract infection, kidney stones, a tumor, or trauma to the urinary system.' },
    { id: 'estigmas_hepat',  label: 'Estigmas de daño hepático',       label_en: 'Stigmata of Liver Disease', match_en: 'stigmata of liver disease',
      explanation: 'Signos físicos visibles de enfermedad hepática crónica: arañas vasculares, eritema palmar (palmas rojas), ictericia, ascitis (abdomen lleno de líquido) y ginecomastia.',
      explanation_en: 'Visible physical signs of chronic liver disease: spider angiomas, palmar erythema (red palms), jaundice, ascites (fluid-filled abdomen), and gynecomastia.' },
    { id: 'diu',             label: 'DIU',                             label_en: 'IUD',                  match_en: 'IUD',
      explanation: 'Dispositivo Intrauterino: anticonceptivo colocado dentro del útero. El DIU de cobre recién insertado puede aumentar el riesgo de infección pélvica grave (Enfermedad Inflamatoria Pelviana).',
      explanation_en: 'Intrauterine Device: a contraceptive placed inside the uterus. A recently inserted copper IUD can increase the risk of serious pelvic infection (Pelvic Inflammatory Disease / PID).' },
    { id: 'dm1',             label: 'DM1',                             label_en: 'T1DM',                 match_en: 'T1DM',
      explanation: 'Diabetes Mellitus Tipo 1: el páncreas no puede producir insulina por un proceso autoinmune. Requiere insulina de por vida. La hipoglicemia severa es su complicación aguda más frecuente.',
      explanation_en: 'Type 1 Diabetes Mellitus: the pancreas cannot produce insulin due to an autoimmune process. Requires lifelong insulin. Severe hypoglycemia is its most frequent acute complication.' },
    { id: 'taquipneica',     label: 'Taquipneica',                     label_en: 'Tachypneic',           match_en: 'tachypneic',
      explanation: 'Persona con frecuencia respiratoria elevada (más de 20 resp/min en adultos). Es señal de alarma en sepsis, neumonía, embolia pulmonar e insuficiencia cardíaca.',
      explanation_en: 'A person with an elevated respiratory rate (more than 20 breaths/min in adults). An alarm sign in sepsis, pneumonia, pulmonary embolism, and heart failure.' },
    { id: 'pultaceo',        label: 'Exudado pultáceo',       match: 'pultáceo',           label_en: 'Tonsillar Exudate',    match_en: 'tonsillar exudate',
      explanation: 'Exudado blanquecino o amarillento de aspecto purulento en las amígdalas. Indica faringoamigdalitis bacteriana (típicamente estreptocócica), a diferencia de la forma viral más limpia.',
      explanation_en: 'Whitish or yellowish, purulent-appearing exudate on the tonsils. Indicates bacterial tonsillopharyngitis (typically streptococcal), unlike the cleaner viral form.' },
    { id: 'supradesnivel',   label: 'Supradesnivel ST',        match: 'supradesnivel',      label_en: 'ST Elevation',        match_en: 'ST elevation',
      explanation: 'Elevación del segmento ST en el electrocardiograma por encima de la línea de base. Es el marcador clásico del infarto agudo al miocardio (IAM). Requiere tratamiento urgente.',
      explanation_en: 'Elevation of the ST segment on the electrocardiogram above baseline. The classic marker of acute myocardial infarction (AMI). Requires urgent treatment.' },
    { id: 'hiperplasia',     label: 'Hiperplasia prostática',           label_en: 'Prostatic Hyperplasia', match_en: 'prostatic hyperplasia',
      explanation: 'Crecimiento benigno de la próstata, muy frecuente en hombres mayores. Al agrandarse comprime la uretra y dificulta la salida de orina, pudiendo causar retención urinaria aguda.',
      explanation_en: 'Benign growth of the prostate, very common in older men. As it enlarges it compresses the urethra and impairs urine outflow, potentially causing acute urinary retention.' },
    { id: 'letargico',       label: 'Letárgico/a',             match: 'Letárgico',          label_en: 'Lethargic',           match_en: 'lethargic',
      explanation: 'Somnolencia profunda y respuesta muy disminuida a estímulos externos. En un niño es señal de alarma que puede indicar deshidratación severa, sepsis o lesión neurológica.',
      explanation_en: 'Deep drowsiness and very reduced response to external stimuli. In a child it is an alarm sign that may indicate severe dehydration, sepsis, or neurological injury.' },
    { id: 'asimetria_pulsos', label: 'Asimetría de pulsos',             label_en: 'Pulse Asymmetry',     match_en: 'pulse asymmetry',
      explanation: 'Diferencia marcada en la intensidad del pulso entre ambos brazos. Signo clásico de disección aórtica: el desgarro de la aorta redirige el flujo sanguíneo de forma asimétrica.',
      explanation_en: 'Marked difference in pulse intensity between both arms. Classic sign of aortic dissection: tearing of the aorta redirects blood flow asymmetrically.' },
];

// --- helpers de persistencia ---
function getDiscoveredTerms() {
    try { return new Set(JSON.parse(localStorage.getItem('urgencias_terms')) || []); }
    catch(e) { return new Set(); }
}
function saveDiscoveredTerms(set) {
    localStorage.setItem('urgencias_terms', JSON.stringify([...set]));
}

// --- Aplicar resaltado de términos al texto clínico ---
function highlightTerms(elementId) {
    if (elementId !== 'p-desc' && elementId !== 'p-extras') return;
    const el = document.getElementById(elementId);
    if (!el || !el.textContent.trim()) return;

    // Quitar resaltados previos (idempotente)
    el.querySelectorAll('.term-hl').forEach(function(span) {
        span.replaceWith(document.createTextNode(span.textContent));
    });
    el.normalize();

    let html = el.innerHTML;
    if (!html.trim()) return;

    // Ordenar: términos más largos primero para evitar coincidencias parciales
    const isEN = currentLang === 'en';
    const sorted = medTerms.slice().sort(function(a, b) {
        const aKey = isEN ? (a.match_en || a.label_en || a.match || a.label) : (a.match || a.label);
        const bKey = isEN ? (b.match_en || b.label_en || b.match || b.label) : (b.match || b.label);
        return bKey.length - aKey.length;
    });

    sorted.forEach(function(term) {
        const tId = term.id;
        let pattern;
        if (isEN) {
            if (term.matchRegex_en) {
                pattern = new RegExp('(' + term.matchRegex_en + ')', 'gi');
            } else if (term.match_en) {
                const esc = term.match_en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                pattern = new RegExp('(' + esc + ')', 'gi');
            } else if (term.label_en) {
                const esc = term.label_en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                pattern = new RegExp('(' + esc + ')', 'gi');
            } else return; // no EN match defined
        } else {
            if (term.matchRegex) {
                pattern = new RegExp('(' + term.matchRegex + ')', 'gi');
            } else {
                const esc = (term.match || term.label).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                pattern = new RegExp('(' + esc + ')', 'gi');
            }
        }
        // Solo reemplazar en nodos de texto, nunca dentro de atributos HTML
        const parts = html.split(/(<[^>]*>)/g);
        for (let i = 0; i < parts.length; i++) {
            if (i % 2 === 0) { // parte de texto (no etiqueta)
                parts[i] = parts[i].replace(pattern, function(m) {
                    return '<span class="term-hl" data-term="' + tId + '" onclick="if(event&&event.stopPropagation)event.stopPropagation();openTermModal(\'' + tId + '\')">' + m + '</span>';
                });
            }
        }
        html = parts.join('');
    });

    el.innerHTML = html;
}

// --- Abrir modal educativo ---
function openTermModal(termId) {
    const term = medTerms.find(function(t) { return t.id === termId; });
    if (!term) return;
    try { playSFX('click'); } catch(e) {}

    // Pausar el juego si está activo
    _eduWasTimerPaused = isTimerPaused;
    if (gamePhase !== 'idle') isTimerPaused = true;

    // Pausar timbre telefónico si suena
    const ring = document.getElementById('phone-ring-sfx');
    if (ring && !ring.paused) { ring.pause(); _eduRingWasPaused = false; }
    else { _eduRingWasPaused = true; }

    // Registrar descubrimiento
    const found = getDiscoveredTerms();
    const isNew = !found.has(termId);
    if (isNew) { found.add(termId); saveDiscoveredTerms(found); }

    // Rellenar modal
    const isEN = currentLang === 'en';
    document.getElementById('edu-title').textContent = (isEN && term.label_en) ? term.label_en : term.label;
    document.getElementById('edu-text').textContent = (isEN && term.explanation_en) ? term.explanation_en : term.explanation;
    const imgWrap = document.getElementById('edu-img-wrap');
    const imgEl   = document.getElementById('edu-img');
    if (term.image) {
        imgEl.src = term.image;
        imgWrap.classList.remove('hidden');
    } else {
        imgWrap.classList.add('hidden');
        imgEl.src = '';
    }
    const badge = document.getElementById('edu-new-badge');
    if (isNew) { badge.classList.remove('hidden'); try { let np = document.getElementById('nuevapalabra-sfx'); if(np){ np.currentTime=0; np.play().catch(function(e){}); } } catch(e) {} }
    else         badge.classList.add('hidden');

    document.getElementById('edu-modal').classList.remove('hidden');
}

// --- Cerrar modal educativo ---
function closeTermModal() {
    document.getElementById('edu-modal').classList.add('hidden');
    // Reanudar timer solo si el juego estaba corriendo y no estaba pausado antes
    if (gamePhase === 'reading' && canClick && !_eduWasTimerPaused) {
        isTimerPaused = false;
    }
    // Reanudar timbre si estaba sonando
    if (!_eduRingWasPaused) {
        const ring = document.getElementById('phone-ring-sfx');
        if (ring) ring.play().catch(function(e) {});
    }
    // Si la pantalla de coleccionables está visible, actualizar contador
    const cs = document.getElementById('collectibles-screen');
    if (cs && !cs.classList.contains('hidden')) renderCollectiblesTerms();
}

// --- Pantalla de Coleccionables ---
function openCollectibles() {
    try { playSFX('click'); } catch(e) {}
    document.getElementById('main-menu').classList.add('hidden');
    renderCollectiblesTerms();
    renderCollectiblesChars();
    document.getElementById('collectibles-screen').classList.remove('hidden');
}
function closeCollectibles() {
    try { playSFX('click'); } catch(e) {}
    document.getElementById('collectibles-screen').classList.add('hidden');
    document.getElementById('main-menu').classList.remove('hidden');
}
function switchCollectTab(tab) {
    ['terminos', 'personajes'].forEach(function(t) {
        document.getElementById('tab-' + t).classList.toggle('active', t === tab);
        document.getElementById('collect-panel-' + t).classList.toggle('hidden', t !== tab);
    });
    if (tab === 'personajes') renderCollectiblesChars();
}
function renderCollectiblesChars() {
    const specialChars = baseCases.filter(function(c) { return c.special; });
    const discovered = new Set(JSON.parse(localStorage.getItem('urgencias_chars') || '[]'));
    const total = specialChars.length;
    const count = specialChars.filter(function(c) { return discovered.has(c.name); }).length;
    const isEN = currentLang === 'en';
    const counter = document.getElementById('collect-counter-chars');
    if (counter) counter.textContent = count + ' / ' + total + ' ' + t('discovered');
    const list = document.getElementById('collect-list-chars');
    if (!list) return;
    list.innerHTML = '';
    specialChars.forEach(function(c, i) {
        const isFound = discovered.has(c.name);
        const div = document.createElement('div');
        div.className = 'collect-item ' + (isFound ? 'found' : 'locked');
        const numSpan = '<span class="ci-num">' + String(i + 1).padStart(2, '0') + '</span>';
        if (isFound) {
            div.innerHTML = numSpan + '<img src="assets/personajes/' + c.folder + '/' + (c.fixedImg||1) + '.png" style="width:28px;height:28px;vertical-align:middle;image-rendering:pixelated;margin-right:6px;" onerror="this.style.display=\'none\'">' + c.name;
        } else {
            div.innerHTML = numSpan + (isEN ? '???' : '???');
        }
        list.appendChild(div);
    });
}

function renderCollectiblesTerms() {
    const found = getDiscoveredTerms();
    const total = medTerms.length;
    const count = medTerms.filter(function(t) { return found.has(t.id); }).length;
    document.getElementById('collect-counter-terminos').textContent = count + ' / ' + total + ' ' + t('discovered');
    const list = document.getElementById('collect-list-terminos');
    if (!list) return;
    list.innerHTML = '';
    medTerms.forEach(function(term, i) {
        const isFound = found.has(term.id);
        const div = document.createElement('div');
        div.className = 'collect-item ' + (isFound ? 'found' : 'locked');
        const numSpan = '<span class="ci-num">' + String(i + 1).padStart(2, '0') + '</span>';
        const isEN = currentLang === 'en';
        const displayLabel = (isEN && term.label_en) ? term.label_en : term.label;
        div.innerHTML = numSpan + (isFound ? displayLabel : '???');
        if (isFound) div.onclick = function() { openTermModal(term.id); };
        list.appendChild(div);
    });
}
