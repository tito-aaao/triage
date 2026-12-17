// Ranking online (Firebase Realtime Database) y tabla de ranking

// ============================================================
//  FIREBASE — Ranking Online
//  Pega aquí la URL de tu Realtime Database (sin barra al final)
//  Ejemplo: 'https://mi-proyecto-default-rtdb.firebaseio.com'
// ============================================================
const FIREBASE_DB_URL = 'https://triage-eb2d5-default-rtdb.firebaseio.com';

async function loadRankingOnline() {
    if (!FIREBASE_DB_URL) return null;
    try {
        const res = await fetch(FIREBASE_DB_URL + '/ranking.json');
        if (!res.ok) return null;
        const data = await res.json();
        if (!data) return [];
        return Array.isArray(data) ? data : Object.values(data);
    } catch(e) { return null; }
}

async function saveRankingOnline(ranking) {
    if (!FIREBASE_DB_URL) return false;
    try {
        const res = await fetch(FIREBASE_DB_URL + '/ranking.json', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(ranking)
        });
        return res.ok;
    } catch(e) { return false; }
}

function renderRankingTable(ranking, highlightIdx) {
    if (ranking.length === 0) {
        return `<p style='text-align:center; color:#aaa; margin-top:20px;'>${t('rank_no_records')}</p>`;
    }
    let html = `<table class='rank-table'><tr><th>${t('rank_pos')}</th><th>${t('rank_doctor')}</th><th>${t('rank_funds')}</th><th>${t('rank_success')}</th></tr>`;
    ranking.forEach((r, i) => {
        let color = i === 0 ? '#0f0' : '#fff';
        let bg = '';
        if (i === highlightIdx) { color = '#ffeb3b'; bg = 'background: rgba(255,255,0,0.2);'; }
        html += `<tr style='color:${color}; ${bg}'><td>#${i+1}</td><td>${r.name}</td><td>$${r.money}</td><td>${r.pct}%</td></tr>`;
    });
    html += '</table>';
    return html;
}
