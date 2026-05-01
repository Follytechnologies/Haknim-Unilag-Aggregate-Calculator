// =============================================
// POPULATE DROPDOWN (grouped by faculty)
// =============================================
(function() {
  const select = document.getElementById('inp-dept');
  const groups = {};
  Object.entries(CUTOFFS).forEach(([name, data]) => {
    const fac = data.faculty || 'Other';
    if (!groups[fac]) groups[fac] = [];
    groups[fac].push(name);
  });
  Object.keys(groups).sort().forEach(faculty => {
    const og = document.createElement('optgroup');
    og.label = '— ' + faculty + ' —';
    groups[faculty].sort().forEach(dept => {
      const opt = document.createElement('option');
      opt.value = dept;
      opt.textContent = dept;
      og.appendChild(opt);
    });
    select.appendChild(og);
  });
})();

// =============================================
// LOAD O'LEVEL SUBJECTS
// =============================================
function loadOLevel() {
  const dept = document.getElementById('inp-dept').value;
  const container = document.getElementById('olevel-container');
  if (!dept) {
    container.innerHTML = '<div class="olevel-placeholder"><span>📚</span><p>Select a department above to load required O\'Level subjects.</p></div>';
    return;
  }
  const subjects = CUTOFFS[dept].subjects;
  const grades = ['A1','B2','B3','C4','C5','C6','D7','E8','F9'];
  let html = '<div class="olevel-grid">';
  subjects.forEach((subj, i) => {
    html += `<div class="olevel-subject"><label>${subj}</label><select id="olevel-${i}"><option value="">Grade</option>${grades.map(g=>`<option value="${g}">${g}</option>`).join('')}</select></div>`;
  });
  html += '</div>';
  container.innerHTML = html;
}

// =============================================
// O'LEVEL POINTS
// =============================================
function getOLevelPoints() {
  let total = 0;
  for (let i = 0; i < 5; i++) {
    const sel = document.getElementById('olevel-' + i);
    if (sel && sel.value) total += GRADE_POINTS[sel.value] || 0;
  }
  return total;
}

// =============================================
// VALIDATE
// =============================================
function validate() {
  let valid = true;
  ['err-name','err-utme','err-utme-low','err-dept'].forEach(id => {
    document.getElementById(id).classList.remove('show');
  });
  const name = document.getElementById('inp-name').value.trim();
  const utmeVal = document.getElementById('inp-utme').value;
  const utme = parseFloat(utmeVal);
  const dept = document.getElementById('inp-dept').value;

  if (!name) { document.getElementById('err-name').classList.add('show'); valid = false; }
  if (utmeVal === '' || isNaN(utme) || utme < 0 || utme > 400) {
    document.getElementById('err-utme').classList.add('show'); valid = false;
  } else if (utme < 200) {
    document.getElementById('err-utme-low').classList.add('show'); valid = false;
  }
  if (!dept) { document.getElementById('err-dept').classList.add('show'); valid = false; }
  return valid;
}

// =============================================
// DIFFICULTY BADGE
// =============================================
function getDifficulty(cutoff) {
  if (cutoff >= 80) return { label: 'Extreme', color: '#7f1d1d', bg: '#fee2e2' };
  if (cutoff >= 72) return { label: 'Very Hard', color: '#9a3412', bg: '#ffedd5' };
  if (cutoff >= 65) return { label: 'Competitive', color: '#78350f', bg: '#fef3c7' };
  if (cutoff >= 55) return { label: 'Moderate', color: '#166534', bg: '#dcfce7' };
  return { label: 'Accessible', color: '#1e40af', bg: '#dbeafe' };
}

// =============================================
// ENCOURAGEMENT & PLAN ADVICE
// =============================================
function getEncouragement(name, requiredPUTME, impossible, alreadyMet, cutoff) {
  const firstName = name.split(' ')[0];
  const diff = getDifficulty(cutoff);

  if (impossible) {
    return {
      message: `${firstName}, your current UTME and O'Level scores put this course out of reach — even a perfect Post-UTME (30/30) won't close the gap.`,
      plan: 'plan-rethink',
      planTitle: '🔄 Consider a Plan B',
      planText: `This is not the end of the road — it's a redirect. Look at the similar courses below with lower cut-offs, or consider retaking JAMB next session with a stronger target score. HAK-NIM can guide you through your options.`
    };
  }
  if (alreadyMet) {
    return {
      message: `${firstName}, incredible news — your UTME and O'Level scores already meet the cut-off! Just score at least 12/30 in Post-UTME and you're in.`,
      plan: 'plan-go',
      planTitle: '✅ Full Speed Ahead',
      planText: `You're in a strong position. Don't get complacent — score well above 12 in Post-UTME to secure your spot comfortably. Focus on practice questions and you'll be fine.`
    };
  }
  if (requiredPUTME < 15) {
    return {
      message: `${firstName}, you're very close! A little effort in Post-UTME is all you need. You've got this.`,
      plan: 'plan-go',
      planTitle: '✅ Stay the Course',
      planText: `Your scores are strong. Keep preparing, don't skip past questions, and you should comfortably meet the cut-off. You're already most of the way there.`
    };
  }
  if (requiredPUTME <= 22) {
    return {
      message: `Lock in, ${firstName}. You need ${requiredPUTME.toFixed(3)}/30 in Post-UTME. That's a solid target — serious work, not casual prep.`,
      plan: 'plan-go',
      planTitle: '📚 Prep Hard — You Can Do This',
      planText: `This is achievable. Dedicate time to past Post-UTME questions, understand the format, and go in confident. Anything below 12 is automatic disqualification regardless of JAMB — so aim high.`
    };
  }
  if (requiredPUTME <= 26) {
    return {
      message: `${firstName}, you need ${requiredPUTME.toFixed(3)}/30. That's the top end — serious work, not casual prep. Anything below 12 is automatic disqualification regardless of how well you scored in JAMB.`,
      plan: 'plan-caution',
      planTitle: '⚡ High Target — Prepare Intensely',
      planText: `This is possible but demanding. Consider also identifying a backup course or department with a slightly lower cut-off — just in case. Don't leave your future to one plan alone.`
    };
  }
  // requiredPUTME > 26 and ≤ 30
  return {
    message: `${firstName}, you need ${requiredPUTME.toFixed(3)}/30 — a near-perfect Post-UTME score. This is a very high bar.`,
    plan: 'plan-rethink',
    planTitle: '⚠️ Have a Strong Plan B',
    planText: `While it's not impossible to score this high in Post-UTME, the realistic odds are slim. We strongly advise identifying alternative courses with a lower cut-off now, so you have a safety net. HAK-NIM can help you explore your options.`
  };
}

// =============================================
// MAIN CALCULATE
// =============================================
function calculate() {
  if (!validate()) return;

  const name    = document.getElementById('inp-name').value.trim();
  const utme    = parseFloat(document.getElementById('inp-utme').value);
  const dept    = document.getElementById('inp-dept').value;
  const data    = CUTOFFS[dept];

  const utmePts    = utme / 8;
  const oLevelPts  = getOLevelPoints();
  const currentAgg = utmePts + oLevelPts;
  const cutoff     = data.merit; // always merit for everyone

  const requiredPUTME      = cutoff - currentAgg;
  const impossible         = requiredPUTME > 30;
  const alreadyMet         = requiredPUTME <= 0;
  const projectedAggregate = impossible ? null : currentAgg + Math.min(Math.max(requiredPUTME, 0), 30);

  const diff = getDifficulty(cutoff);
  const enc  = getEncouragement(name, requiredPUTME, impossible, alreadyMet, cutoff);
  const initials = name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();

  const putmeDisplay = impossible ? '> 30 (not achievable)' : alreadyMet ? '0 — already met ✓' : requiredPUTME.toFixed(3) + ' / 30';
  const aggDisplay   = impossible ? '—' : projectedAggregate.toFixed(3) + ' / 100';

  const alts = Object.entries(CUTOFFS)
    .filter(([n]) => n !== dept)
    .map(([n, d]) => [n, d.merit])
    .filter(([,c]) => c >= cutoff - 10 && c <= cutoff + 10)
    .sort((a,b) => a[1] - b[1])
    .slice(0, 5);

  let html = `
    <div class="result-header">
      <div class="result-avatar">${initials}</div>
      <div>
        <div class="result-name">${name}</div>
        <div class="result-dept">${dept} &nbsp;·&nbsp; ${data.faculty}</div>
      </div>
      <div style="margin-left:auto;text-align:right">
        <span style="display:inline-block;background:${diff.bg};color:${diff.color};font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px;letter-spacing:0.05em;text-transform:uppercase">${diff.label}</span>
      </div>
    </div>

    <div class="heads-up">
      <strong>Heads up</strong> — ${diff.label === 'Extreme' || diff.label === 'Very Hard' ? `This is one of the hardest courses to get into at UNILAG.` : diff.label === 'Competitive' ? `This is a competitive course at UNILAG.` : `This course has a moderate cut-off at UNILAG.`}
      Last year's cut-off was <strong>${cutoff}/100</strong>.
    </div>

    <div class="stat-grid">
      <div class="stat-box">
        <div class="stat-val">${utmePts.toFixed(2)}</div>
        <div class="stat-lbl">UTME pts (÷8)</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${oLevelPts.toFixed(2)}</div>
        <div class="stat-lbl">O'Level pts</div>
      </div>
      <div class="stat-box highlight">
        <div class="stat-val">${currentAgg.toFixed(2)}</div>
        <div class="stat-lbl">Your agg. (so far)</div>
      </div>
      <div class="stat-box orange-box">
        <div class="stat-val">${cutoff.toFixed(3)}</div>
        <div class="stat-lbl">Merit Cut-off</div>
      </div>
    </div>

    <div class="breakdown">
      <div class="breakdown-row"><span class="k">UTME (${utme} ÷ 8)</span><span class="v">${utmePts.toFixed(3)}</span></div>
      <div class="breakdown-row"><span class="k">O'Level Points</span><span class="v">${oLevelPts.toFixed(2)} / 20</span></div>
      <div class="breakdown-row"><span class="k">Current Aggregate (before Post-UTME)</span><span class="v">${currentAgg.toFixed(3)}</span></div>
      <div class="breakdown-row"><span class="k">Post-UTME Score Needed</span><span class="v">${putmeDisplay}</span></div>
      <div class="breakdown-row total-row"><span class="k">Projected Final Aggregate</span><span class="v">${aggDisplay}</span></div>
    </div>`;

  // Target box (only when achievable and not already met)
  if (!impossible && !alreadyMet) {
    html += `
    <div class="target-box">
      <div class="target-label">Admission Estimate</div>
      <div style="font-size:13px;color:rgba(255,255,255,0.7);margin-bottom:8px">${enc.message}</div>
      <div class="target-label" style="margin-top:10px">Target · Post-UTME Needed</div>
      <div class="target-score">${requiredPUTME.toFixed(3)}<span style="font-size:18px;color:rgba(255,255,255,0.5)">/ 30</span></div>
      <div class="target-warn">⚠ Scoring below 12/30 is automatic disqualification regardless of JAMB score</div>
    </div>`;
  } else if (alreadyMet) {
    html += `
    <div class="target-box">
      <div class="target-label">Admission Estimate</div>
      <div style="font-size:13px;color:rgba(255,255,255,0.8);margin-bottom:8px">${enc.message}</div>
      <div class="target-warn">⚠ Still score at least 12/30 in Post-UTME to avoid auto-disqualification</div>
    </div>`;
  }

  // Verdict
  if (impossible) {
    html += `<div class="verdict bad">❌ <strong>Not achievable.</strong> Even a perfect 30/30 in Post-UTME won't close this gap. Your current scores are below the threshold for this course.</div>`;
  } else if (alreadyMet) {
    html += `<div class="verdict good">🎉 <strong>Already met the cut-off!</strong> You only need to clear the 12/30 Post-UTME minimum. You're in an excellent position.</div>`;
  } else if (requiredPUTME < 15) {
    html += `<div class="verdict good">✅ <strong>Very achievable.</strong> You need just ${requiredPUTME.toFixed(1)}/30 — a low bar. Keep preparing and you're on track.</div>`;
  } else if (requiredPUTME <= 22) {
    html += `<div class="verdict warn">⚡ <strong>Achievable with solid prep.</strong> You need ${requiredPUTME.toFixed(1)}/30. Consistent practice will get you there.</div>`;
  } else {
    html += `<div class="verdict bad">🔥 <strong>Challenging.</strong> You need ${requiredPUTME.toFixed(1)}/30 — a very high Post-UTME score. Intensive preparation is essential.</div>`;
  }

  // Plan advice box
  html += `
    <div class="plan-box ${enc.plan}">
      <div class="plan-title">${enc.planTitle}</div>
      <div>${enc.planText}</div>
    </div>`;

  html += `<div class="min-reminder">⚠️ <strong>Remember:</strong> Scoring below <strong>12/30</strong> in Post-UTME leads to <strong>automatic disqualification</strong>, regardless of your aggregate score.</div>`;

  // Alts
  if (alts.length > 0) {
    html += `<div class="alts-title">Similar Courses (nearby cut-off)</div>`;
    alts.forEach(([n, c]) => {
      html += `<div class="alt-item"><span class="alt-name">${n}</span><span class="alt-cut">Cut-off: ${c.toFixed(3)}</span></div>`;
    });
  }

  // Action buttons
  html += `
    <div class="action-row">
      <button class="btn-download" onclick="downloadResult()">📥 Download Result (JPEG)</button>
      <button class="btn-reset" onclick="resetResult()">↩ Check Another</button>
    </div>`;

  // Store result data for download
  window._lastResult = { name, dept, faculty: data.faculty, utme, utmePts, oLevelPts, currentAgg, cutoff, requiredPUTME, aggDisplay, putmeDisplay, impossible, alreadyMet, diff, enc, projectedAggregate };

  document.getElementById('result-empty').style.display = 'none';
  const out = document.getElementById('result-output');
  out.style.display = 'block';
  out.innerHTML = html;

  if (window.innerWidth <= 720) {
    document.getElementById('result-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// =============================================
// DOWNLOAD AS JPEG
// =============================================
function downloadResult() {
  const r = window._lastResult;
  if (!r) return;

  // Build a clean card for screenshot
  const card = document.createElement('div');
  card.style.cssText = 'position:fixed;left:-9999px;top:0;width:760px;background:#fff;padding:40px;font-family:DM Sans,sans-serif;border-radius:0';
  card.innerHTML = `
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px;padding-bottom:20px;border-bottom:2px solid #F47C20">
      <div style="background:#1B2057;width:56px;height:56px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:serif;color:#fff;font-size:22px;flex-shrink:0">
        ${r.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}
      </div>
      <div style="flex:1">
        <div style="font-weight:700;font-size:18px;color:#111">${r.name}</div>
        <div style="font-size:12px;color:#6b7280">${r.dept} · ${r.faculty}</div>
      </div>
      <div style="text-align:right">
        <div style="background:#F47C20;color:#fff;font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px;letter-spacing:0.05em;text-transform:uppercase">${r.diff.label}</div>
        <div style="font-size:10px;color:#9ca3af;margin-top:4px">UNILAG 2025/2026</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:10px;margin-bottom:20px">
      ${[
        {val: r.utmePts.toFixed(2), lbl: 'UTME pts (÷8)'},
        {val: r.oLevelPts.toFixed(2), lbl: "O'Level pts"},
        {val: r.currentAgg.toFixed(2), lbl: 'Current Agg.', hl: '#e8eaf6', c:'#1B2057'},
        {val: r.cutoff.toFixed(3), lbl: 'Merit Cut-off', hl: '#FEF0E4', c:'#c9640f'}
      ].map(s=>`<div style="background:${s.hl||'#f3f4f6'};border-radius:8px;padding:12px;text-align:center">
        <div style="font-family:serif;font-size:24px;color:${s.c||'#1B2057'};line-height:1">${s.val}</div>
        <div style="font-size:9px;color:#6b7280;text-transform:uppercase;letter-spacing:0.04em;margin-top:4px">${s.lbl}</div>
      </div>`).join('')}
    </div>

    <div style="background:#1B2057;border-radius:12px;padding:20px;text-align:center;margin-bottom:20px">
      <div style="font-size:10px;color:rgba(255,255,255,0.5);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px">Admission Estimate · Post-UTME Needed</div>
      <div style="font-family:serif;font-size:52px;color:#F47C20;line-height:1">${r.impossible ? '—' : r.alreadyMet ? '✓' : r.requiredPUTME.toFixed(3)}<span style="font-size:22px;color:rgba(255,255,255,0.4)"> / 30</span></div>
      <div style="font-size:12px;color:rgba(255,255,255,0.6);margin-top:8px">${r.enc.message}</div>
      <div style="font-size:11px;color:#fbbf24;margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.1)">⚠ Scoring below 12/30 is automatic disqualification</div>
    </div>

    <div style="background:#f3f4f6;border-radius:10px;overflow:hidden;margin-bottom:20px">
      ${[
        ['UTME Score', r.utme + ' ÷ 8 = ' + r.utmePts.toFixed(3)],
        ["O'Level Points", r.oLevelPts.toFixed(2) + ' / 20'],
        ['Current Aggregate', r.currentAgg.toFixed(3)],
        ['Projected Final Aggregate', r.aggDisplay],
      ].map(([k,v],i,a)=>`<div style="display:flex;justify-content:space-between;padding:10px 14px;font-size:12px;${i<a.length-1?'border-bottom:1px solid #e5e7eb':'background:#1B2057'}">
        <span style="color:${i===a.length-1?'rgba(255,255,255,0.7)':'#6b7280'}">${k}</span>
        <span style="font-weight:600;color:${i===a.length-1?'#fff':'#111'};${i===a.length-1?'font-family:serif;font-size:16px':''}">${v}</span>
      </div>`).join('')}
    </div>

    <div style="background:${r.enc.plan==='plan-go'?'#f0fdf4':r.enc.plan==='plan-caution'?'#fffbeb':'#fef2f2'};border-radius:10px;padding:14px;margin-bottom:20px;font-size:12px;color:#374151;line-height:1.6">
      <strong>${r.enc.planTitle}</strong><br>${r.enc.planText}
    </div>

    <div style="display:flex;align-items:center;justify-content:space-between;padding-top:16px;border-top:1px solid #e5e7eb">
      <div>
        <div style="font-family:serif;font-size:16px;color:#F47C20">HAK-NIM Educational Consult</div>
        <div style="font-size:10px;color:#9ca3af">chat.whatsapp.com/CKGqJibcwHWINu5lNy5Cfk</div>
      </div>
      <div style="text-align:right;font-size:10px;color:#9ca3af">
        Generated ${new Date().toLocaleDateString('en-NG', {day:'numeric',month:'long',year:'numeric'})}<br>
        UNILAG Admission Checker 2025/2026
      </div>
    </div>`;

  document.body.appendChild(card);

  html2canvas(card, { scale: 2, useCORS: true, backgroundColor: '#ffffff' }).then(canvas => {
    const link = document.createElement('a');
    link.download = `HAKNIM_${r.name.replace(/\s+/g,'_')}_UNILAG_Result.jpg`;
    link.href = canvas.toDataURL('image/jpeg', 0.95);
    link.click();
    document.body.removeChild(card);
  });
}

// =============================================
// RESET
// =============================================
function resetResult() {
  document.getElementById('result-output').style.display = 'none';
  document.getElementById('result-empty').style.display = 'block';
  document.getElementById('inp-dept').value = '';
  loadOLevel();
  if (window.innerWidth <= 720) {
    document.getElementById('form-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
