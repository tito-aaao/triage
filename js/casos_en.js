// Traducciones al inglés de los casos clínicos (por nombre del paciente)

// ============================================================
//  TRADUCCIONES INGLÉS — CASOS
// ============================================================
const caseTextsEN = {
    "Héctor Soto": {
        desc: '"Doctor, please help me! There\'s a terrible weight in the pit of my stomach going up to my jaw."',
        history: "Smokes 2 packs/day. Diabetic.",
        exam: "Diaphoretic, pale. Muffled heart sounds.",
        outcomes: {
            C1: { reaction: '"Thank you... thank you so much..."', fate: "Héctor (AMI) was resuscitated in time and survived without complications." },
            C2: { reaction: '"Alright, I hope they call me soon…"', fate: "Héctor had an MI in Observation. Survived with severe heart failure." },
            C3: { reaction: '"But doctor, I feel like I\'m dying…"', fate: "Héctor had cardiac arrest in the waiting area. You face a negligence inquiry." },
            ALTA: { reaction: '"Doctor, I can barely breathe! I\'ll die if you send me home!"', fate: "Héctor died in the taxi. The hospital is facing a lawsuit." }
        }
    },
    "Camila Vergara": {
        desc: '"I feel like my head is about to explode… I was lifting weights and got this thunderclap headache."',
        history: "No previous medical history.",
        exam: "Mild neck stiffness. Photophobia evident.",
        outcomes: {
            C1: { reaction: '"Thank you doctor… please hurry…"', fate: "Camila (SAH) unnecessarily occupied a resuscitation bay. Chief reprimand." },
            C2: { reaction: '"Please hurry, I can\'t take it…"', fate: "Camila was referred to neurosurgery quickly. Successful aneurysm clipping." },
            C3: { reaction: '"I\'ll wait seated…"', fate: "Camila had a seizure in the waiting room. Now in ICU with neurological damage." },
            ALTA: { reaction: '"This is not just a headache! My head is exploding, do something!"', fate: "Camila died in her bed from massive hemorrhage." }
        }
    },
    "Tomás Reyes": {
        desc: 'Mother: "Doctor, the boy has been burning with fever for two hours, but now he\'s playing just fine."',
        history: "Sibling with respiratory illness.",
        exam: "Congested pharynx. Clear lungs.",
        outcomes: {
            C1: { reaction: 'Mother: "Oh how frightening! Let\'s go fast…"', fate: "You admitted Tomás to resuscitation for a simple fever. You caused a panic." },
            C2: { reaction: 'Mother: "I understand, we\'ll go to the examination bed…"', fate: "Tomás used a rapid-care bay for something trivial." },
            C3: { reaction: 'Mother: "We\'ll wait our turn calmly."', fate: "Tomás was evaluated in a basic bay and left happy. Excellent management." },
            ALTA: { reaction: 'Mother: "He\'s still burning with fever… I\'m very worried taking him home."', fate: "Tomás came back having a febrile seizure. Inquiry for mismanagement." }
        }
    },
    "Bastián Tapia": {
        desc: '"Where am I?... Someone gave me something at a party… my mouth is dry and my vision is blurry…"',
        history: "Lost his phone at a party.",
        exam: "Dilated pupils. Urinary retention.",
        outcomes: {
            C1: { reaction: '"Zzz… I see elephants…"', fate: "You sent Bastián to resuscitation C1. You wasted resources." },
            C2: { reaction: '"Zzz… tha…nks…"', fate: "Bastián was stabilized in Observation. Woke up safely." },
            C3: { reaction: '"I\'ll go sit over there…"', fate: "Bastián choked on his own vomit in the waiting room." },
            ALTA: { reaction: '"I can barely see the door… okay…"', fate: "Bastián was hit by a car walking out disoriented from the hospital." }
        }
    },
    "Sofía Araneda": {
        desc: '"I twisted my ankle playing soccer just now. It hurts a lot, but I was able to walk out."',
        history: "Forced inversion.",
        exam: "Swelling of lateral malleolus. Ottawa rules negative.",
        outcomes: {
            C1: { reaction: '"Resuscitation? What an overreaction…"', fate: "You sent a mild sprain to resuscitation. You\'re the laughingstock of the shift." },
            C2: { reaction: '"Oh, thanks doc…"', fate: "A patient having a heart attack had to wait because Sofía occupied the bed." },
            C3: { reaction: '"Alright, I\'ll wait my turn…"', fate: "Sofía left indignant after 6 hours and posted a scathing TikTok about the hospital." },
            ALTA: { reaction: '"Perfect doc, I\'ll go to walk-in care. Thanks!"', fate: "Sofía recovered with rest. You freed up flow in the ER perfectly." }
        }
    },
    "Jorge Ruiz": {
        desc: '"I\'m short of breath and my ribs hurt after falling backwards off a ladder."',
        history: "COPD as underlying condition.",
        exam: "Absent breath sounds left side. Tympanism.",
        outcomes: {
            C1: { reaction: '"Air… I need air…"', fate: "Precise diagnosis. Tension pneumothorax drained in the resuscitation room." },
            C2: { reaction: '"It hurts… to breathe…"', fate: "Almost had a respiratory arrest on the observation bed." },
            C3: { reaction: '"I can\'t… go on…"', fate: "Died from severe hypoxia waiting for an X-ray." },
            ALTA: { reaction: '"I can\'t breathe at all! You\'re trying to kill me!"', fate: "Immediate death at the hospital exit door." }
        }
    },
    "Elena Paz": {
        desc: '"I can\'t move my right arm well… and my tongue feels heavy, I\'ve been struggling to speak for an hour."',
        history: "Decompensated hypertension.",
        exam: "Frank right hemiparesis. Facial asymmetry.",
        outcomes: {
            C1: { reaction: '"Tha… nks…"', fate: "You activated the Stroke Code. Ischemic stroke thrombolized in time; no deficits." },
            C2: { reaction: '"Under… stood…"', fate: "The therapeutic window passed by leaving her in Observation. Severe motor sequelae." },
            C3: { reaction: '"I\'ll… wait…"', fate: "She progressed to an irreversible extensive stroke in the waiting room." },
            ALTA: { reaction: '"You\'re sending me home? I can\'t move half my body!"', fate: "She suffered brain death at home hours later." }
        }
    },
    "Lucas Mora": {
        desc: '"Help! I cut my finger chopping onions. There\'s so much blood, I\'m going to faint!"',
        history: "Healthy patient, anxious.",
        exam: "Superficial 2cm cut on index finger. Mild venous bleeding.",
        outcomes: {
            C1: { reaction: '"Thank goodness! Fix me up!"', fate: "You sent an onion-cutting cut to resuscitation. The chief wants to fire you." },
            C2: { reaction: '"Okay, let\'s go to the examination bed."', fate: "A simple wound occupied a medium-severity bay. Slow throughput." },
            C3: { reaction: '"I\'ll wait my turn, doctor."', fate: "Excellent. Simple suture in the basic bay. Patient left grateful." },
            ALTA: { reaction: '"Aren\'t you going to stitch it? It\'s still bleeding a lot…"', fate: "The wound became severely infected from lack of cleaning and suture." }
        }
    },
    "Marta Solis": {
        desc: '"I have unbearable stomach pain. It started around my belly button in the morning and now it\'s moved to the right."',
        history: "Nothing relevant.",
        exam: "Rigid abdomen. Blumberg\'s sign positive in the right iliac fossa.",
        outcomes: {
            C1: { reaction: '"Oh how frightening! Let\'s go…"', fate: "Excessive urgency. There was no immediate risk of death to warrant C1." },
            C2: { reaction: '"It hurts so much, thank you doc…"', fate: "Classic acute appendicitis. Evaluated by surgeon and operated on in time." },
            C3: { reaction: '"I\'ll wait sitting down, but it hurts…"', fate: "The appendix perforated causing peritonitis due to the delay." },
            ALTA: { reaction: '"I\'m doubled over in pain! Sending me away is negligent!"', fate: "She progressed to sepsis of abdominal origin. The family filed a lawsuit." }
        }
    },
    "Raúl Soto": {
        desc: '"Doctor, I haven\'t been able to urinate all day and there\'s a lump below my belly that hurts terribly."',
        history: "Benign prostatic hyperplasia.",
        exam: "Palpable and very painful bladder globe at the infraumbilical level.",
        outcomes: {
            C1: { reaction: '"Thank you for the urgency…"', fate: "You sent a urinary retention to resuscitation. Grotesque waste of resources." },
            C2: { reaction: '"Please help me…"', fate: "Perfect management. Successful urinary catheterization with immediate pain relief." },
            C3: { reaction: '"I\'m in too much pain to wait…"', fate: "Prolonged delay created high risk of acute post-renal kidney failure." },
            ALTA: { reaction: '"I haven\'t urinated in 24 hours! I feel like I\'m going to burst!"', fate: "Sent home with severe obstructive uropathy. Returned in worse condition." }
        }
    },
    "Diego Vera": {
        desc: 'Mother: "He\'s had a cough for a couple days, but now he\'s breathing very fast and his chest is wheezing badly."',
        history: "Bronchial asthma.",
        exam: "Intercostal retractions. Wheezing audible from a distance.",
        outcomes: {
            C1: { reaction: 'Mother: "He\'s suffocating! Let\'s run!"', fate: "You overreacted. He wasn\'t in respiratory arrest to require C1." },
            C2: { reaction: 'Mother: "Let\'s go to the bed, son."', fate: "Impeccable management. Nebulized with corticosteroids, crisis resolved in time." },
            C3: { reaction: 'Mother: "But he\'s struggling to breathe…"', fate: "The asthma attack worsened in the waiting room. He ended up intubated." },
            ALTA: { reaction: 'Mother: "My child is choking! You\'re insane!"', fate: "He came back in the middle of the night with cyanosis and severe risk." }
        }
    },
    "Ana Silva": {
        desc: '"Doctor, it burns terribly when I urinate, I go to the bathroom constantly and can never finish."',
        history: "Urinary tract infection 1 year ago.",
        exam: "Negative flank tenderness. Soft abdomen.",
        outcomes: {
            C1: { reaction: '"Am I that bad off?"', fate: "You sent a simple cystitis to resuscitation. The team laughs at you." },
            C2: { reaction: '"I\'ll go to the bay then…"', fate: "You used a medium-severity bay unnecessarily. Slowed throughput." },
            C3: { reaction: '"I hope they prescribe me something soon."', fate: "Correct care. Lower UTI resolved with oral antibiotics." },
            ALTA: { reaction: '"It burns when I urinate quite a lot… I\'ll drink lots of water…"', fate: "Without treatment, the cystitis spread to her kidneys causing pyelonephritis." }
        }
    },
    "Luis Pino": {
        desc: '"Doc… tor… I started… talking weird about… an… hour ago… I can\'t… get the words out…"',
        history: "Atrial fibrillation without treatment.",
        exam: "Expressive aphasia. Mild left facial weakness.",
        outcomes: {
            C1: { reaction: '"Tha… nks…"', fate: "Stroke Code activated. Ischemic stroke thrombolized in the resuscitation room." },
            C2: { reaction: '"O… kay…"', fate: "The golden time window passed waiting for a CT scan. Brain damage." },
            C3: { reaction: '"Mmm…"', fate: "Patient completely lost speech and mobility in the waiting room." },
            ALTA: { reaction: '"Ho… me… mmm… no…!"', fate: "Died overnight from massive cerebral infarction. Lawsuit imminent." }
        }
    },
    "Pedro Jara": {
        desc: '"I\'m dying! It\'s this pain in my lower back that goes around to the front — I can\'t keep still."',
        history: "Prior kidney stones.",
        exam: "Very positive flank tenderness on the left. Patient very restless.",
        outcomes: {
            C1: { reaction: '"Quick relief, please!"', fate: "Renal colic in C1. Despite the pain, there\'s no immediate risk of death." },
            C2: { reaction: '"Give me something IV…"', fate: "Ideal management. Renal colic treated with potent IV analgesia." },
            C3: { reaction: '"I can\'t wait any longer!"', fate: "The patient\'s screams of pain frightened everyone in the waiting room." },
            ALTA: { reaction: '"I can\'t walk from the pain! I\'ll report this hospital!"', fate: "Patient returned hours later crying from pain. Malpractice." }
        }
    },
    "Mia Rojas": {
        desc: 'Father: "Doctor, we were at the park and she scraped her whole knee. She cried just a little."',
        history: "Vaccinations up to date.",
        exam: "Superficial clean abrasion 3x3 cm. No active bleeding.",
        outcomes: {
            C1: { reaction: 'Father: "The doctor has lost his mind!"', fate: "You admitted a scraped knee to resuscitation. The chief sent you home to study." },
            C2: { reaction: 'Father: "Let\'s go to the bed, honey."', fate: "You wasted resources and nursing time on a trivial wound." },
            C3: { reaction: 'Father: "We\'ll wait sitting quietly."', fate: "Excessive wait time for something resolved elsewhere. The mother filed a complaint." },
            ALTA: { reaction: 'Father: "Perfect, we\'ll go to walk-in care to have it cleaned."', fate: "Impeccable triage. Correct referral to primary care for simple wound care." }
        }
    },
    "Rosa Ríos": {
        desc: '"I feel like I\'m suffocating, I can\'t get any air in and my hands and mouth are tingling. Help!"',
        history: "Anxiety disorder.",
        exam: "Hyperventilating. Clear lungs. SpO2 100% in room air.",
        outcomes: {
            C1: { reaction: '"I\'m having a heart attack!"', fate: "You fueled the panic. You sent an anxiety attack to resuscitation." },
            C2: { reaction: '"I\'ll try to calm down in the bed…"', fate: "Overdiagnosis. You occupied a bay needed for patients with organic pathology." },
            C3: { reaction: '"I\'ll try to breathe more slowly…"', fate: "Correct. Anxiety attack managed with containment in a basic bay." },
            ALTA: { reaction: '"But I feel like I\'m dying! You don\'t know anything…"', fate: "She left frightened and came back that night with the same anxiety attack." }
        }
    },
    "Carmen Luz": {
        desc: '"I fell in the bathroom just now, it hurts terribly in my left hip and I can\'t get up."',
        history: "Osteoporosis. Hypertension.",
        exam: "Shortening and external rotation of the left lower extremity.",
        outcomes: {
            C1: { reaction: '"God, how frightening…"', fate: "Though serious, resuscitation isn\'t needed unless she\'s hemodynamically unstable." },
            C2: { reaction: '"Thank you for helping me quickly, dear…"', fate: "Suspected hip fracture. Immobilized with analgesia and X-ray ordered." },
            C3: { reaction: '"It hurts too much to sit here…"', fate: "You left her suffering for hours in a chair with a fractured hip." },
            ALTA: { reaction: '"Home? I can\'t even put weight on my foot, this is inhumane!"', fate: "The family caused a huge scene and the hospital made the news." }
        }
    },
    "Hugo Toro": {
        desc: '"I burned the tip of my finger on my girlfriend\'s hair iron. It stings a little."',
        history: "None.",
        exam: "Erythema under 1% of body surface on right index finger. No blisters.",
        outcomes: {
            C1: { reaction: '"Does the burn look that bad?"', fate: "You sent a 1cm burn to resuscitation. Your medical team lost respect for you." },
            C2: { reaction: '"Let\'s go to the bay, thank you."', fate: "You delayed care for a serious patient by treating a minor burn." },
            C3: { reaction: '"I\'ve been waiting 5 hours for a finger!"', fate: "He left indignant to put his finger under cold running water at home." },
            ALTA: { reaction: '"You\'re right, I\'ll put cream on it at home."', fate: "Precise triage. You recommended moisturizing cream and freed up the ER." }
        }
    },
    "Ema Díaz": {
        desc: 'Mother: "She ate a peanut and started breaking out in hives, now her whole face is swelling and she\'s breathing badly!"',
        history: "Known peanut allergy.",
        exam: "Severe facial edema, laryngeal stridor, generalized urticaria.",
        outcomes: {
            C1: { reaction: 'Mother: "Do something, please!"', fate: "Vital diagnosis. Severe anaphylaxis treated with IM Epinephrine in resuscitation. She survived." },
            C2: { reaction: 'Mother: "Hurry, she can\'t breathe…"', fate: "Patient went into respiratory arrest from airway closure in the corridor." },
            C3: { reaction: 'Mother: "Don\'t let her wait!"', fate: "The girl died asphyxiated in the waiting room in front of her mother. Total tragedy." },
            ALTA: { reaction: 'Mother: "My daughter is choking! I\'ll call the police!"', fate: "Patient died two blocks from the hospital from anaphylactic shock." }
        }
    },
    "Juan Cruz": {
        desc: '"My right calf started hurting two days ago, now it\'s red, swollen and warm."',
        history: "Prostate cancer in treatment.",
        exam: "Asymmetric edema in right lower extremity. Positive Homans\' sign.",
        outcomes: {
            C1: { reaction: '"To resuscitation for my leg?"', fate: "Overtriage for a hemodynamically stable patient at that time." },
            C2: { reaction: '"Let\'s go to the bay, thank you doctor…"', fate: "Correct. High suspicion of DVT. Evaluation and Doppler ultrasound ready." },
            C3: { reaction: '"I\'ll stay seated here…"', fate: "The clot dislodged causing a fatal Pulmonary Embolism (PE) during the wait." },
            ALTA: { reaction: '"I have a purple leg… well, I\'ll rest…"', fate: "He left with an active DVT and suffered sudden massive death the next day." }
        }
    },
    "Julio Matus": {
        desc: '"I have this very intense pain wrapping around my abdomen like a belt, and I vomited everything I ate today."',
        history: "Problematic alcohol use.",
        exam: "Distended abdomen, intense pain on palpation in the epigastrium.",
        outcomes: {
            C1: { reaction: '"Ow! Moving fast hurts…"', fate: "C1 unnecessary. It was Acute Pancreatitis; needs stabilization but not resuscitation." },
            C2: { reaction: '"Give me painkillers, please…"', fate: "Perfect. Acute Pancreatitis management started in bay with fluids and analgesia." },
            C3: { reaction: '"I can\'t sit here…"', fate: "The Pancreatitis was complicated by renal failure from dehydration in the waiting room." },
            ALTA: { reaction: '"I\'m dying of pain and vomiting! This is negligence!"', fate: "Sepsis from pancreatic necrosis at home. Million-dollar lawsuit." }
        }
    },
    "Inés Vega": {
        desc: '"I feel very tired, shivering and have a cough with phlegm for three days. Today I got a little disoriented."',
        history: "None.",
        exam: "Crackles at the right lung base. GCS 14.",
        outcomes: {
            C1: { reaction: '"Where are they taking me?"', fate: "Although serious, resuscitation isn\'t needed immediately if the airway is open." },
            C2: { reaction: '"Oh thank you, they\'ll give me oxygen…"', fate: "Pneumonia in an elderly patient. Excellent decision for early antibiotics and O2." },
            C3: { reaction: '"I\'m cold out here…"', fate: "Patient progressed to septic shock while waiting her turn." },
            ALTA: { reaction: '"I\'m very cold… I\'ll go cover myself…"', fate: "Death at home from respiratory sepsis." }
        }
    },
    "Mateo Rivas": {
        desc: 'Mother: "They got hit in the nose playing soccer. He bled a little but it\'s stopped now."',
        history: "Healthy.",
        exam: "No obvious nasal deformity. Zero active bleeding.",
        outcomes: {
            C1: { reaction: 'Mother: "What is wrong with you, doctor?!"', fate: "You referred a stopped nosebleed to resuscitation. The ER team mocks you." },
            C2: { reaction: 'Mother: "Let\'s go to the examination bed."', fate: "Improper bay use. The boy spent 2 hours on his phone in the examination bed." },
            C3: { reaction: 'Mother: "We\'ll wait sitting down."', fate: "Excessive wait time for a resolved issue. The mother filed a complaint." },
            ALTA: { reaction: 'Mother: "Perfect, we\'ll put ice on it at home."', fate: "Excellent. Quick referral and parent education. Throughput freed." }
        }
    },
    "Pilar Osses": {
        desc: '"I have really sudden and sharp pain in my lower abdomen, and I\'ve had some light bleeding."',
        history: "Six weeks\' menstrual delay.",
        exam: "Pale mucous membranes, abdomen very tender in left iliac fossa.",
        outcomes: {
            C1: { reaction: '"I feel dizzy…"', fate: "Ruptured ectopic pregnancy. Saved by direct transfer to OR from resuscitation." },
            C2: { reaction: '"Doctor, I\'m going to faint…"', fate: "Critical delay. Patient went into severe hypovolemic shock in the bay." },
            C3: { reaction: '"I\'m in too much pain to wait…"', fate: "She died from internal bleeding in the waiting room." },
            ALTA: { reaction: '"I\'m bleeding heavily and I\'m fainting! Don\'t send me away!"', fate: "Medical tragedy. Fatal massive hemorrhage at home." }
        }
    },
    "Carlos Tapia": {
        desc: '"I\'m feeling this terrible stabbing pain in my back, like being torn apart from the inside."',
        history: "Poorly controlled hypertension.",
        exam: "Asymmetric pulses in upper extremities. Diastolic murmur.",
        outcomes: {
            C1: { reaction: '"Please hurry!"', fate: "Aortic Dissection. Rapid diagnosis and transfer to cardiac surgery. Well done." },
            C2: { reaction: '"It still hurts so much…"', fate: "Patient destabilized rapidly in the basic bay and died before the CT scan." },
            C3: { reaction: '"I can\'t sit here…"', fate: "He died suddenly in the waiting room." },
            ALTA: { reaction: '"I feel like I\'m tearing apart inside… You\'re killing me!"', fate: "Sudden death upon leaving the ER. Imminent inquiry." }
        }
    },
    "Luisa Pinto": {
        desc: '"Doctor, I came to get my blood pressure checked. I took it at the pharmacy and it was high. Nothing hurts."',
        history: "Irregular hypertension.",
        exam: "Completely normal physical exam. Asymptomatic patient.",
        outcomes: {
            C1: { reaction: '"Am I going to die?!"', fate: "You caused unnecessary panic for an asymptomatic hypertensive episode." },
            C2: { reaction: '"Let\'s go to the bay…"', fate: "Unnecessary use of a monitoring bed." },
            C3: { reaction: '"I\'ll sit and wait."', fate: "Correct. Referred to basic bay for outpatient treatment adjustment." },
            ALTA: { reaction: '"Oh, nothing to worry about then. Thanks."', fate: "She left without a dose adjustment and returned a week later with a real hypertensive emergency." }
        }
    },
    "Andrés Caro": {
        desc: '"I hit my head playing rugby. I blacked out for a few seconds, now it hurts and I\'m nauseous."',
        history: "Athlete.",
        exam: "GCS 15, isocoric pupils. Mild frontal hematoma.",
        outcomes: {
            C1: { reaction: '"Was the hit that bad?"', fate: "Mild closed head injury. The resuscitation room wasn\'t necessary." },
            C2: { reaction: '"Okay, I\'ll go to the bed…"', fate: "Excellent. Monitoring in bay and CT scan ordered due to amnesia." },
            C3: { reaction: '"I\'ll wait here, even though I\'m dizzy…"', fate: "He had an epidural hematoma that grew as he waited. He had a seizure." },
            ALTA: { reaction: '"I\'m still dizzy and nauseous… I\'ll go sleep…"', fate: "Left with an epidural hematoma. Fell into a coma at home." }
        }
    },
    "Valeria Moya": {
        desc: 'Father: "She has a cough that sounds like a dog or seal, and when she inhales there\'s a very loud noise."',
        history: "Cold 2 days ago.",
        exam: "Inspiratory stridor at rest. Suprasternal retraction.",
        outcomes: {
            C1: { reaction: 'Father: "She\'s dying!"', fate: "Croup. It was serious, but C1 was a clinical overreaction." },
            C2: { reaction: 'Father: "Please help her."', fate: "Excellent management. Nebulization with epinephrine and corticosteroids in bay. Improvement." },
            C3: { reaction: 'Father: "But she\'s struggling to breathe…"', fate: "Her airway closed in the waiting room. She ended up intubated." },
            ALTA: { reaction: 'Father: "Her lips are a little purple doctor… I trust you…"', fate: "Child was admitted in the middle of the night in respiratory arrest." }
        }
    },
    "René Valdés": {
        desc: '"A red spot appeared on my leg a few days ago. Now it\'s very warm and it hurts when I touch it."',
        history: "Type 2 diabetes.",
        exam: "Well-defined erythema on lower extremity, increased local temperature.",
        outcomes: {
            C1: { reaction: '"Are they going to cut my leg off?"', fate: "Simple cellulitis sent to resuscitation. Serious triage error." },
            C2: { reaction: '"I\'ll go to the bay…"', fate: "Occupied an observation bed that a cardiac patient needed." },
            C3: { reaction: '"I\'ll wait my turn quietly."', fate: "Correct. Basic bay, evaluation of cellulitis and antibiotic started." },
            ALTA: { reaction: '"I\'ll just put some cream on it."', fate: "The cellulitis progressed to necrotizing fasciitis due to discharge without antibiotics." }
        }
    },
    "Paula León": {
        desc: '"I took two full strips of paracetamol because I was sad… I regret it so much."',
        history: "Self-harm attempt.",
        exam: "Conscious, tearful. Normal physical exam.",
        outcomes: {
            C1: { reaction: '"All these machines scare me…"', fate: "Paracetamol overdose is serious, but C1 wasn\'t needed at that instant." },
            C2: { reaction: '"Thank you for not judging me…"', fate: "Perfect. Rapid admission to bay, activated charcoal and N-acetylcysteine." },
            C3: { reaction: '"I\'ll go sit over there…"', fate: "The paracetamol was fully absorbed. Fulminant hepatic failure." },
            ALTA: { reaction: '"I\'d better go sleep… I feel strange…"', fate: "Patient discharged with lethal liver damage underway. Immediately fired." }
        }
    },
    "Samuel Gil": {
        desc: '"Doctor, I cut my hand badly with an angle grinder. I tried to stop it with a cloth but the blood keeps coming through."',
        history: "Carpenter.",
        exam: "Deep wound on right forearm, abundant pulsatile bleeding.",
        outcomes: {
            C1: { reaction: '"Stitch me up quick!"', fate: "Though bleeding heavily, he wasn\'t in imminent hemorrhagic shock for C1." },
            C2: { reaction: '"I\'m getting dizzy, thank you…"', fate: "Compression, temporary tourniquet, and layered suture in surgical bay. Correct." },
            C3: { reaction: '"Blood is getting on the chair…"', fate: "He fainted in the waiting room from continuous blood loss." },
            ALTA: { reaction: '"Blood is still gushing out… Are you blind?!"', fate: "Patient lost hand mobility due to unaddressed tendon laceration." }
        }
    },
    "Isabel Cruz": {
        desc: '"I have this really strange suffocating feeling, like I can\'t get any air in… and my neck hurts."',
        history: "Diabetic and hypertensive.",
        exam: "Pale, sweaty. ECG with ST elevation in inferior leads.",
        outcomes: {
            C1: { reaction: '"Help me, please…"', fate: "You identified an atypical MI in a woman. Thrombolized in time in resuscitation." },
            C2: { reaction: '"My neck is still hurting…"', fate: "She went into ventricular arrhythmia in the basic bay." },
            C3: { reaction: '"I feel like I\'m fading away…"', fate: "Died from a heart attack waiting, thinking it was just difficulty breathing." },
            ALTA: { reaction: '"My neck feels tight… but if you say so…"', fate: "Massive heart attack in the hospital parking lot." }
        }
    },
    "Felipe Vera": {
        desc: '"It hurts too much… down there. It came on suddenly two hours ago and the pain doubles me over."',
        history: "No prior trauma.",
        exam: "Elevated right testicle, very tender, absent cremasteric reflex.",
        outcomes: {
            C1: { reaction: 'Mother: "To resuscitation, son!"', fate: "Overtriage. It\'s a surgical emergency, but not a vital resuscitation." },
            C2: { reaction: 'Mother: "Let\'s go quickly to the bay…"', fate: "Testicular torsion. Rapid referral to urology; the testicle was saved." },
            C3: { reaction: 'Mother: "We\'ll wait seated, hold on son."', fate: "Testicular necrosis from delay in the waiting room. Patient lost the testicle." },
            ALTA: { reaction: 'Mother: "The boy is screaming in pain! We\'re not moving!"', fate: "Testicle loss at home. Extremely high medical lawsuit." }
        }
    },
    "Julia Soto": {
        desc: '"I ate some fries and got this pain in the pit of my stomach that goes around to my right side and back."',
        history: "Gallstones.",
        exam: "Positive Murphy\'s sign. Mild jaundice.",
        outcomes: {
            C1: { reaction: '"Straight to the operating room?"', fate: "Acute cholecystitis admitted to C1. You blocked a critical hospital space." },
            C2: { reaction: '"Put me on an IV, please…"', fate: "Correct management. Acute cholecystitis evaluated by surgeon in a medium-severity bay." },
            C3: { reaction: '"It hurts too much to sit in this chair…"', fate: "The gallbladder perforated from the long wait, causing biliary peritonitis." },
            ALTA: { reaction: '"I hurt so much, I can\'t leave like this…"', fate: "Biliary sepsis at home." }
        }
    },
    "Tomás Alva": {
        desc: '"I\'m a type 1 diabetic and I took my insulin but didn\'t get to eat. I\'m sweating cold and my vision is blurry."',
        history: "Type 1 DM in treatment.",
        exam: "Drowsy, pale, diaphoretic, fine tremor.",
        outcomes: {
            C1: { reaction: '"Mmm… sugar…"', fate: "Severe hypoglycemia. Glucose IV in resuscitation; he woke up perfectly." },
            C2: { reaction: '"Doc… tor…"', fate: "He had a seizure in the bed from prolonged hypoglycemia." },
            C3: { reaction: '"ZZZzzz…"', fate: "Irreversible neurological damage waiting in the chair." },
            ALTA: { reaction: '"I feel terrible… (faints)…"', fate: "Fatal hypoglycemic coma on the way home." }
        }
    },
    "Teresa Lira": {
        desc: '"Something got in my eye yesterday and it really bothers me when I blink. It\'s red."',
        history: "Wears glasses.",
        exam: "Conjunctival hyperemia, possible tiny corneal foreign body.",
        outcomes: {
            C1: { reaction: '"Is my little eye that bad off?"', fate: "Joke of the day in the ER: you coded a speck of dust as a resuscitation emergency." },
            C2: { reaction: '"Alright, I\'ll go to the bay…"', fate: "You used a full bay just to do an eye wash." },
            C3: { reaction: '"I\'ll wait my turn quietly."', fate: "Excellent. Eye wash with saline in basic bay and referral to ophthalmologist." },
            ALTA: { reaction: '"I just go like this?"', fate: "Patient developed a severe corneal ulcer from not receiving an eye wash." }
        }
    },
    "Roberto Cid": {
        desc: '"It hurts a lot to swallow my saliva, I have a fever and I looked at my throat and there are nasty white spots."',
        history: "Smoker.",
        exam: "Erythematous tonsils with bilateral purulent exudate.",
        outcomes: {
            C1: { reaction: '"C1? I\'m not choking…"', fate: "You sent tonsillitis to resuscitation. The chief looked at you with deep disappointment." },
            C2: { reaction: '"I\'ll go to the bay…"', fate: "An observation bed lost for a sore throat." },
            C3: { reaction: '"I just want the prescription."', fate: "Correct. Penicillin prescribed in a quick bay and sent home happy." },
            ALTA: { reaction: '"I can\'t even swallow my saliva… well…"', fate: "He developed a peritonsillar abscess from lack of antibiotics." }
        }
    },
    "Macarena Rey": {
        desc: '"I was vomiting last night about three times. Now I feel a bit weak but I\'ve been keeping water down."',
        history: "Ate questionable sushi.",
        exam: "Soft abdomen, no signs of peritoneal irritation.",
        outcomes: {
            C1: { reaction: '"Oh, it\'s that bad?!"', fate: "Completely wrong triage. You used vital resources for a stomach ache." },
            C2: { reaction: '"I\'ll go to the bay to lie down…"', fate: "Exaggerated. Occupied a bay with IV fluids when she was tolerating oral intake." },
            C3: { reaction: '"I\'ll wait seated for quite a while…"', fate: "You made her wait 6 hours to tell her to take oral rehydration salts." },
            ALTA: { reaction: '"Great, I\'ll go rest at home."', fate: "Correct. Oral hydration instructions and immediate discharge. Throughput freed." }
        }
    },
    "Ignacio Paz": {
        desc: '"I was playing padel, fell with my arm outstretched and my shoulder popped out of place. It hurts horribly."',
        history: "Prior dislocation.",
        exam: "'Shoulder pad' deformity of right shoulder, complete functional impairment.",
        outcomes: {
            C1: { reaction: '"Please, just push it back in!"', fate: "Not an immediate life risk. Using resuscitation was a throughput error." },
            C2: { reaction: '"Oh, thank you for the bed…"', fate: "Excellent. Rapid bay admission for analgesia and orthopedic reduction." },
            C3: { reaction: '"I\'m in too much pain to sit!"', fate: "Patient screamed in pain in the waiting room for hours. Very poor quality of care." },
            ALTA: { reaction: '"What?! My bone is out! Terrible service!"', fate: "Widely mocked. Patient went to another clinic with a severe dislocation." }
        }
    },
    "Clara Vega": {
        desc: '"My daughter brought me because I\'ve been urinating blood since this morning and there\'s a little pain down low."',
        history: "On anticoagulants.",
        exam: "Frank macroscopic hematuria, clots visible in the recently placed Foley catheter.",
        outcomes: {
            C1: { reaction: '"Am I going to bleed out?"', fate: "Overtriage; patient was hemodynamically stable." },
            C2: { reaction: '"Help me with this, please…"', fate: "Correct. Admission for continuous bladder irrigation in an observation bay." },
            C3: { reaction: '"I\'ll wait my turn then…"', fate: "Acute urinary retention from clots in the waiting room. Unbearable pain." },
            ALTA: { reaction: '"Home with bleeding like this? That\'s crazy!"', fate: "Patient developed severe anemia at home. The family sued you." }
        }
    },
    "Javiera Salas": {
        desc: '"I\'ve had a throbbing headache for three days. Light and noise bother me and I\'m nauseous. Paracetamol isn\'t working anymore."',
        history: "Known migraineur.",
        exam: "Photophobia evident, no meningeal signs. Normal neurological exam.",
        outcomes: {
            C1: { reaction: '"To resuscitation? I have a migraine, not a stroke!"', fate: "You wasted the resuscitation bay for a migraine. The neurologist pities you." },
            C2: { reaction: '"Alright, I\'ll lie down in the bed…"', fate: "You used a monitoring bed unnecessarily for a known migraine." },
            C3: { reaction: '"Thanks… I just need someone to turn off the lights…"', fate: "IV analgesia in basic bay. Javiera slept quietly and left relieved." },
            ALTA: { reaction: '"But it\'s been three days of pain! I can\'t go on like this!"', fate: "She came back crying from pain. The shift supervisor files a formal complaint." }
        }
    },
    "Martín Robles": {
        desc: '"I was sitting and out of nowhere I got this horrible stabbing pain in the right side of my chest. Taking a deep breath hurts."',
        history: "Healthy. Tall and thin. Occasional smoker.",
        exam: "Decreased breath sounds in right hemithorax. Tympanism on percussion.",
        outcomes: {
            C1: { reaction: '"To resuscitation? Am I that bad?"', fate: "Exaggerated. He was hemodynamically stable. You blocked resources unnecessarily." },
            C2: { reaction: '"Okay, I\'ll go to the bed. Deep breaths hurt…"', fate: "Spontaneous pneumothorax confirmed on X-ray. Drainage and observation. Excellent management." },
            C3: { reaction: '"I\'ll go sit over there and wait…"', fate: "He progressed to tension pneumothorax in the waiting room. Almost died." },
            ALTA: { reaction: '"Home? I can\'t even breathe!"', fate: "Died from respiratory arrest at home. Gross negligence inquiry." }
        }
    },
    "Alicia Montes": {
        desc: '"I tripped on a loose tile and fell on my hand. My wrist looks crooked and it hurts terribly."',
        history: "Osteoporosis.",
        exam: "'Dinner fork' deformity of left wrist. Conserved distal capillary refill.",
        outcomes: {
            C1: { reaction: '"Resuscitation for a wrist?"', fate: "A Colles\' fracture in the resuscitation room. Your team can\'t believe it." },
            C2: { reaction: '"I\'ll go to the bed, thank you…"', fate: "Excessive resources for an isolated stable trauma. A heart attack patient waited for your bed." },
            C3: { reaction: '"I\'ll wait my turn. Though it hurts a lot…"', fate: "Colles\' fracture immobilized in general bay, X-ray and orthopedic consult. Perfect." },
            ALTA: { reaction: '"Home with my wrist looking like that?"', fate: "Days later, skin necrosis over the fracture. Avoidable complication." }
        }
    },
    "Felipe Godoy": {
        desc: '"My chest is squeezing hard, like an elephant is sitting on me. I\'m short of breath and sweating ice-cold."',
        history: "Cocaine use 2 hours ago.",
        exam: "Anxious, diaphoretic, bilateral mydriasis. Tachycardic rhythmic heart sounds.",
        outcomes: {
            C1: { reaction: '"Help me, please…"', fate: "MI from cocaine-induced vasospasm. Managed in resuscitation in time. Saved." },
            C2: { reaction: '"My chest is still squeezing…"', fate: "He went into Ventricular Fibrillation in the simple bed. Barely reversed." },
            C3: { reaction: '"I don\'t feel well enough to wait here…"', fate: "Sudden death from fatal arrhythmia in the waiting room." },
            ALTA: { reaction: '"I\'m dying! Don\'t send me away like this!"', fate: "You sent him home for \'anxiety\'. He died of a heart attack at the bus stop." }
        }
    },
    "Lucas Aranda": {
        desc: 'Father: "He\'s had watery diarrhea 10 times today and vomits even water. He\'s very lethargic and hasn\'t urinated since morning."',
        history: "Attends daycare.",
        exam: "Lethargic. Very dry mucous membranes, no tears. Skin turgor greater than 3 seconds.",
        outcomes: {
            C1: { reaction: 'Father: "To resuscitation! Let\'s go!"', fate: "IV access goes in C2. Excessive resources for a clear C2 situation." },
            C2: { reaction: 'Father: "Please hurry…"', fate: "IV fluids immediately. Severe dehydration reversed in time." },
            C3: { reaction: 'Father: "He\'s very still… I hope it\'s quick…"', fate: "The boy went into hypovolemic shock waiting for his turn. Pediatric ICU." },
            ALTA: { reaction: 'Father: "Oral rehydration? But he\'s vomiting everything!"', fate: "Severe shock at home. Child readmitted in cardiac arrest. Catastrophic." }
        }
    },
    "Marcela Díaz": {
        desc: '"I can\'t bear the pain in my lower back that goes to my groin. I feel like vomiting from the pain, I can\'t find a comfortable position."',
        history: "Recurrent kidney stones.",
        exam: "Patient restless, pacing back and forth. Positive right flank tenderness.",
        outcomes: {
            C1: { reaction: '"To resuscitation! I\'m dying of pain!"', fate: "You blocked resuscitation for a renal colic. No immediate risk of death." },
            C2: { reaction: '"Yes, to the bed, give me something IV…"', fate: "Monitoring bed for a stable colic. Unnecessary." },
            C3: { reaction: '"Quick, please! Ketorolac, something!"', fate: "IV access and ketorolac in general bay. Relief in minutes. Excellent triage." },
            ALTA: { reaction: '"Oral meds? With this I can\'t even stand up!"', fate: "She blasted you on social media. Her pain video got 40,000 views." }
        }
    },
    "Norma Bustos": {
        desc: 'Daughter: "Since yesterday my mother is talking incoherently and doesn\'t recognize me. Today she woke up shivering and her urine smells terrible."',
        history: "Recurrent UTIs. Hypertension.",
        exam: "Drowsy, disoriented. Tachypneic, warm skin.",
        outcomes: {
            C1: { reaction: 'Daughter: "To resuscitation, please!"', fate: "She still had enough pressure to be managed in C2. You used resuscitation resources." },
            C2: { reaction: 'Daughter: "Thank you, doctor. I was very worried."', fate: "Urinary sepsis detected. Cultures, fluids and empirical antibiotics in time. She survived." },
            C3: { reaction: 'Daughter: "She seems worse than before…"', fate: "She progressed to septic shock in the waiting room. ICU with poor prognosis." },
            ALTA: { reaction: 'Daughter: "She\'s in another world! This is negligence!"', fate: "Death at home from sepsis. Million-dollar family lawsuit." }
        }
    },
    "Roberto Farías": {
        desc: '"I was fixing an outlet barefoot and got a strong electric shock. My finger turned black and my arm is trembling."',
        history: "Healthy.",
        exam: "1st and 2nd degree burn on right thumb. No evident exit point. Regular pulse.",
        outcomes: {
            C1: { reaction: '"To resuscitation? Is it really that serious?"', fate: "He wasn\'t in cardiac arrest. Unnecessary use of resuscitation for a stable electrical burn." },
            C2: { reaction: '"Okay, I\'ll stay in observation…"', fate: "ECG without arrhythmia, burn treated. Correct monitoring for risk of late arrhythmia." },
            C3: { reaction: '"I feel fine, I\'ll wait seated."', fate: "He had a serious ventricular arrhythmia in the waiting chair. By the skin of his teeth." },
            ALTA: { reaction: '"If I feel fine I\'ll just go…"', fate: "Sudden death at home from late post-electrical burn arrhythmia." }
        }
    },
    "Sofía Castro": {
        desc: 'Mother: "We were eating lentils and she put one up her nose. She\'s laughing, but I\'m very worried."',
        history: "Healthy.",
        exam: "Foreign body (legume) in left nasal fossa, no airway obstruction.",
        outcomes: {
            C1: { reaction: 'Mother: "To resuscitation for a lentil?"', fate: "Resuscitation bay occupied by a nasal lentil. Chief sends you to review basic triage." },
            C2: { reaction: 'Mother: "Let\'s go to the examination bed then…"', fate: "Observation bed for a nose with a lentil. Waste of resources." },
            C3: { reaction: 'Mother: "We\'ll wait seated then."', fate: "You made them wait 4 hours for something walk-in care handles. The mother went to find the director." },
            ALTA: { reaction: 'Mother: "Oh, to walk-in care, perfect. Thanks!"', fate: "Correct referral. The lentil was removed without incident in primary care." }
        }
    },
    "Gabriel Pino": {
        desc: '"I woke up with red eyes, they\'re watering a lot and itching. I feel like there\'s sand in them."',
        history: "Allergic rhinitis.",
        exam: "Bilateral conjunctival hyperemia, watery discharge. Visual acuity conserved.",
        outcomes: {
            C1: { reaction: '"To resuscitation for red eyes?"', fate: "Resuscitation blocked by conjunctivitis. The duty team stares at you in silence." },
            C2: { reaction: '"I\'ll go to the bay to have my eyes looked at…"', fate: "Emergency bay for red eyes with perfect vision. Inadmissible." },
            C3: { reaction: '"I\'ll sit in the waiting area then…"', fate: "You made him wait 5 hours to say what any walk-in nurse would in 10 minutes." },
            ALTA: { reaction: '"You\'re right, I\'ll go to the clinic."', fate: "Allergic conjunctivitis managed in primary care. Emergency cleared." }
        }
    },
    "Daniela Fuentes": {
        desc: '"I… can\'t… breathe…" (speaks in single words, very distressed, using accessory muscles).',
        history: "Severe asthma. Ran out of salbutamol.",
        exam: "Mild perioral cyanosis. Wheezing audible from a distance. Silent chest at bases.",
        outcomes: {
            C1: { reaction: '"Tha… nks…"', fate: "Asthma crisis with imminent respiratory failure. Epinephrine and O2 in resuscitation. Saved." },
            C2: { reaction: '"I\'m… choking…"', fate: "She had a respiratory arrest in the bed waiting for the respiratory therapist." },
            C3: { reaction: '"I can\'t… wait…"', fate: "Died from hypoxia in the waiting chair. Gravest possible inquiry." },
            ALTA: { reaction: '"I\'m… dying… here…"', fate: "She collapsed at the door. Criminal charges for the attending physician." }
        }
    },
    "Luis Orellana": {
        desc: '"I\'ve been bleeding from my nose for two hours, I swallow the blood and it makes me sick. The cotton ball isn\'t working."',
        history: "On Aspirin and Acenocoumarol. Hypertensive.",
        exam: "Profuse bilateral nasal bleeding. Fresh blood running down the posterior pharyngeal wall.",
        outcomes: {
            C1: { reaction: '"To resuscitation for a nosebleed?"', fate: "Still hemodynamically stable. Unnecessary to use resuscitation." },
            C2: { reaction: '"Please, someone pack this nose…"', fate: "Successful posterior nasal packing and ENT consultation. Excellent decision." },
            C3: { reaction: '"I\'m still swallowing blood in the chair…"', fate: "He filled the waiting room with blood and fainted. A scene of horror for everyone." },
            ALTA: { reaction: '"Home like this? Impossible!"', fate: "Came back by ambulance, pale, with hemoglobin in the basement." }
        }
    },
    "Matías Cruz": {
        desc: 'Family member: "He stopped taking his pills a week ago. He says the government is following him and he\'s been breaking things."',
        history: "Paranoid schizophrenia.",
        exam: "Agitated, distrustful, verbose. No obvious physical injuries.",
        outcomes: {
            C1: { reaction: 'Family member: "To resuscitation, he\'s really bad!"', fate: "No acute medical risk. You blocked resuscitation unnecessarily." },
            C2: { reaction: 'Family member: "Please take care of him, he\'s not a bad person…"', fate: "Chemical and physical restraint in a secure bay. Team and patient protected." },
            C3: { reaction: 'Family member: "Yes, we\'ll wait here…"', fate: "He assaulted another patient in the waiting room. Total chaos in the ER." },
            ALTA: { reaction: 'Family member: "Home like this?! He breaks everything!"', fate: "He attacked his family upon arrival. Police report and hospital lawsuit." }
        }
    },
    "Rosa Peña": {
        desc: '"My right leg turned white, cold as ice and it hurts a lot. This has been going on for a few hours."',
        history: "Atrial Fibrillation.",
        exam: "Right lower extremity pale and cold. No pedal pulses.",
        outcomes: {
            C1: { reaction: '"To resuscitation? Is it that serious?"', fate: "Needed vascular urgency, but not immediate resuscitation. Disrupts throughput." },
            C2: { reaction: '"Thank you, I can feel the leg is very cold…"', fate: "Urgent Doppler and transfer to vascular surgery. The leg was saved in time." },
            C3: { reaction: '"I\'ll wait… I don\'t want to be a bother…"', fate: "Lost the revascularization window. Above-knee amputation necessary." },
            ALTA: { reaction: '"Warm socks? I\'ve had no sensation in my leg for hours!"', fate: "You told her to put on socks. Inevitable amputation and legal action." }
        }
    },
    "Simón Vega": {
        desc: '"I took a medication for my back and I broke out in red hives on my arms and chest. They itch, but I can breathe fine."',
        history: "No previous history.",
        exam: "Maculopapular urticaria on trunk and extremities. Patent airway, no facial edema.",
        outcomes: {
            C1: { reaction: '"Resuscitation for a little hives?"', fate: "Resuscitation for mild urticaria without airway compromise. They laugh at you in the ER." },
            C2: { reaction: '"I\'ll go to the bay then…"', fate: "Monitoring bed for a mild skin reaction. Unjustified waste." },
            C3: { reaction: '"Thanks, I\'ll take whatever they prescribe."', fate: "Antihistamine and corticosteroid in general bay. Hives cleared in an hour." },
            ALTA: { reaction: '"Home with nothing? They itch a lot…"', fate: "The urticaria spread to the face with mild uvular edema. Avoidable with an antihistamine." }
        }
    },
    "Valentina Ríos": {
        desc: '"I got rear-ended in my car 2 hours ago. My neck hurts a little when I move it, but I walked away just fine."',
        history: "Healthy.",
        exam: "Muscular cervical tenderness on palpation. No neurological deficit. Slightly decreased range of motion.",
        outcomes: {
            C1: { reaction: '"To resuscitation? Was the crash that bad?"', fate: "You sent a mild cervical sprain to resuscitation. The team can\'t believe it." },
            C2: { reaction: '"I\'ll go to the examination bed…"', fate: "Exaggeration of resources for a low-energy mechanism without neurological deficit." },
            C3: { reaction: '"I\'ll wait my turn, we need to rule out a fracture."', fate: "Cervical X-ray normal. Mild sprain. Collar and NSAIDs. Excellent management." },
            ALTA: { reaction: '"If you say it\'s nothing…"', fate: "Undiagnosed occult C6 fracture. Months later, permanent neurological deficit." }
        }
    },
    "Emilio Torres": {
        desc: 'Mother: "They bumped heads at recess. He has a small cut on his eyebrow. He cried for a little while."',
        history: "Vaccinations up to date.",
        exam: "Clean 1.5cm wound on right eyebrow. GCS 15. Normal neurological exam.",
        outcomes: {
            C1: { reaction: 'Mother: "Resuscitation for a little cut?"', fate: "Resuscitation for a 1.5cm eyebrow cut. Your chief calls you in first thing tomorrow." },
            C2: { reaction: 'Mother: "Let\'s go to the examination bed…"', fate: "Emergency bay for something walk-in care handles with Steri-Strips." },
            C3: { reaction: 'Mother: "We\'ll wait then…"', fate: "3 hours waiting to be told the same thing any primary care nurse would say." },
            ALTA: { reaction: 'Mother: "Walk-in care, perfect. Thanks, doctor."', fate: "Correct referral. Wound closed without stitches in primary care. Throughput freed." }
        }
    },
    "Ricardo Silva": {
        desc: '"I woke up dizzy, vomited something black like coffee grounds. And I\'ve been passing very dark stools, like tar."',
        history: "Alcohol-related cirrhosis.",
        exam: "Pale, tachycardic. Stigmata of chronic liver disease.",
        outcomes: {
            C1: { reaction: '"To resuscitation? I feel terrible…"', fate: "Still managing in a C2 bed. Unnecessary blockage of resuscitation." },
            C2: { reaction: '"Thank you… I feel very weak…"', fate: "Wide-bore IV, terlipressin and urgent endoscopy. Varices managed in time." },
            C3: { reaction: '"I\'ll wait… though I\'m very dizzy…"', fate: "He collapsed in the waiting room and vomited fresh blood in front of everyone. Panic." },
            ALTA: { reaction: '"I\'ll go… though I feel terrible…"', fate: "Died from massive hemorrhage at home. Lawsuit for denial of care." }
        }
    },
    "Constanza Mora": {
        desc: '"I have this very strong pain in my lower abdomen with fever and chills since yesterday. I also have unusual discharge."',
        history: "Copper IUD inserted 1 month ago.",
        exam: "Intense pain on lower abdominal palpation. Equivocal Blumberg sign.",
        outcomes: {
            C1: { reaction: '"To resuscitation? Is it that serious?"', fate: "Overtriage. It was a developing pelvic sepsis, not an established shock." },
            C2: { reaction: '"Thank you, it hurts so much down there…"', fate: "Gynecologist alerted, IV antibiotics started. Pelvic abscess avoided. Excellent management." },
            C3: { reaction: '"I\'ll wait even though I feel terrible…"', fate: "The pelvic abscess complicated waiting. Established sepsis in the chair." },
            ALTA: { reaction: '"Home with this fever?"', fate: "Gynecological septic shock at home. ICU with guarded prognosis." }
        }
    },
    "Agustina Reyes": {
        desc: 'Father: "She\'s been crying all night pulling at her left ear. She\'s had a runny nose all week."',
        history: "Prior viral respiratory illness.",
        exam: "Bulging red left eardrum. No retroauricular signs.",
        outcomes: {
            C1: { reaction: 'Father: "To resuscitation for an ear?"', fate: "Resuscitation for acute otitis media. Your shift supervisor was speechless." },
            C2: { reaction: 'Father: "Examination bed for an ear…"', fate: "Emergency bed for a 100% outpatient condition." },
            C3: { reaction: 'Father: "We\'ll wait here then."', fate: "You made them wait hours in a high-complexity hospital for a walk-in care condition. Formal complaint." },
            ALTA: { reaction: 'Father: "Walk-in care, perfect. Thank you, doctor!"', fate: "Otitis media referred to primary care. Oral amoxicillin and done. Throughput respected." }
        }
    },
    "Ignacia Araya": {
        desc: '"My head is killing me. I came yesterday and left, but I got worse: I\'m vomiting and I can\'t stand light or noise."',
        history: "Second visit in less than 24 hours. Softer stools in recent days.",
        exam: "Mild neck stiffness. No focal neurological deficit.",
        outcomes: {
            C1: { reaction: '"Hey big guy, help…!"', fate: "Overtriage. Hemodynamically stable. The resuscitation room wasn\'t justified." },
            C2: { reaction: '"Doctor, be honest… will I be able to keep playing football after this?"', fate: "Urgent lumbar puncture. Bacterial meningitis confirmed. Antibiotics started in time. Discharged without sequelae." },
            C3: { reaction: '"Well… if I have to wait, can I invite Conico?"', fate: "She deteriorated in the waiting room. Bacterial meningitis diagnosed late. Severe neurological sequelae." },
            ALTA: { reaction: '"Byeeeeeeeeeeeeeeeeeeeee"', fate: "Admitted in a coma 8 hours later. Fulminant bacterial meningitis. Million-dollar lawsuit." }
        }
    },
    "Charles Quack": {
        desc: '"*Quack*... doctor, I\'ve had the worst gutache of my life for two days. Not sure if it\'s the corn kernels\' fault or what... quack. And my urine is very dark, like prune juice."',
        history: "Three similar episodes in the past year, all with negative workup. Takes herbal extract for 'feather vitality'. Plum-colored urine since yesterday. Mild confusion during previous episodes.",
        exam: "Abdomen very painful on diffuse palpation, no peritoneal signs or muscular guarding. Distal weakness in wings. Agitated.",
        outcomes: {
            C1: { reaction: '"Quack! To the resus room already? What a relief, doc... quaack."', fate: "Hemodynamically stable. Excessive triage. Head nurse reprimands you for occupying the resuscitation bay with porphyria." },
            C2: { reaction: '"Por... porphy... inter... what? Quack. Well, I trust you, doc... quaaack."', fate: "Confirmed Acute Intermittent Porphyria. IV glucose and hemin initiated. Discharged without sequelae. Charles promised to drop the feather-vitality herbs." },
            C3: { reaction: '"*Quaaack*... fine, I\'ll wait in the chair... *falls to the floor*"', fate: "Charles had a seizure in the waiting room. AIP diagnosed late. Neurological sequelae. He swore to send you to the bottom of a pond." },
            ALTA: { reaction: '"QUACK QUACK QUACK! Don\'t send me home, I\'m dying! QUAAACK!"', fate: "Charles collapsed in the parking lot. Pharmacological coma secondary to severe AIP. Lawsuit filed by the Working Ducks\' Union." }
        }
    }
};
