// Variables globales de estado del juego (se cargan primero)

// WINDOW.ONERROR ACTIVO PARA CAZAR BUGS INVISIBLES
window.onerror = function(msg, url, line, col, error) {
    console.error("Error crítico: " + msg + " en línea " + line);
};

const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx;
let gamePhase = 'idle', walkTimer, isTyping = false, typeInterval, currentFullText = "", currentElementId = "", typeCompleteCallback = null;
let _typewriterI = 0, _typewriterSpeed = 30, _typewriterPaused = false;
let currentPatient, patientsSeenThisShift = 0, canClick = false, playerDecisions = [], arcadeAllDecisions = []; 
let lastChoice = null; // NUEVO: para saber hacia dónde sale el paciente
let inTutorial = false;
let _pendingMode = null; // para el modal de primera vez

let playerMoney = 0;
let playerLawyers = 0;
let playerAssistants = 0;
let timeLeft = 60;
let timerInterval;
let isShiftOver = false;
let isTimerPaused = true; 

let cheatSpeed = 1;
let cheatGodMode = false;
let cheatPickNext = false;
let cheatsUsedThisRun = false;
let forcedNextPatient = null;

let currentLang = localStorage.getItem('gameLanguage') || 'es';

let previousVolume = 0.6;
let previousBars = 3;
let previousImgSrc = "";
let previousCaseName = "";
let cluesUsed = 0;
let justFinishedRun = false; 
let currentHighlightAfterType = false;
let _eduWasTimerPaused = false;
let _eduRingWasPaused = true;
