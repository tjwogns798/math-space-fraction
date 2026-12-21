// ===== 문제 창 (게임이 멈춘 동안 표시) =====
const Quiz = (() => {
  const $ = sel => document.querySelector(sel);
  let p = null, sel = null, done = null, input = '', widget = null, ins = ['', ''], fi = 0;

  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function show(problem, reason, onDone) {
    p = problem; done = onDone; input = ''; ins = Array(p.type === 'frac' ? p.answer.length : 2).fill(''); fi = 0;
    sel = p.type === 'mc' && p.multi ? new Set() : null;
    widget = null;
    const box = $('#quiz-card');
    box.innerHTML = '';
    box.classList.toggle('draw-card', p.type === 'draw');
    box.append(el('div', 'quiz-tag', (reason === 'gift' ? '❓ 미스터리 캡슐 문제!' : '📡 우주 통신 문제!') + (p.tag ? ' · 📚 ' + p.tag : '')));
    box.append(el('div', 'quiz-text', p.text + (p.multi ? ' <span class="multi">(정답 여러 개)</span>' : '')));
    const main = el('div', 'quiz-main' + (p.figure && p.type !== 'mc' && p.type !== 'tap' ? ' side' : ''));
    if (p.figure) main.append(el('div', 'quiz-fig', p.figure));
    box.append(main);

    const area = el('div', 'quiz-area');
    if (p.type === 'mc') {
      const grid = el('div', 'opts' + (p.options.some(o => o.svg) ? ' fig-opts' : ''));
      p.options.forEach((o, i) => {
        const b = el('button', 'opt', `<span class="opt-no">${'①②③④⑤'[i]}</span>` + (o.svg ? `<span class="opt-svg">${o.svg}</span>` : `<span>${o.label}</span>`));
        b.onclick = () => {
          Sound.click();
          if (p.multi) { sel.has(i) ? sel.delete(i) : sel.add(i); }
          else sel = i;
          grid.querySelectorAll('.opt').forEach((x, j) => x.classList.toggle('picked', p.multi ? sel.has(j) : sel === j));
          updateCheck();
        };
        grid.append(b);
      });
      area.append(grid);
    } else if (p.type === 'ox') {
      const grid = el('div', 'opts ox');
      [['O', true], ['X', false]].forEach(([t, v]) => {
        const b = el('button', 'opt ox-btn ' + (v ? 'o' : 'x'), t);
        b.onclick = () => { Sound.click(); sel = v; grid.querySelectorAll('.opt').forEach(x => x.classList.toggle('picked', x === b)); updateCheck(); };
        grid.append(b);
      });
      area.append(grid);
    } else if (p.type === 'tap') {
      area.append(el('div', 'tap-hint', '👆 그림에서 면을 눌러 골라요'));
      main.querySelectorAll('.face-hit').forEach(poly => {
        poly.addEventListener('click', () => {
          if ($('#quiz-check').dataset.locked) return;
          Sound.click(); sel = poly.dataset.face;
          main.querySelectorAll('.face-hit').forEach(x => x.classList.toggle('picked', x === poly));
          updateCheck();
        });
      });
    } else if (p.type === 'draw') {
      widget = Sketch.mount(area, p.puzzle, () => updateCheck());
    } else if (p.type === 'num') {
      const disp = el('div', 'num-disp', `<span id="num-val"></span><span class="unit">${p.unit || ''}</span>`);
      const pad = el('div', 'keypad');
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', 'C'].forEach(k => {
        const b = el('button', 'key' + (k === '⌫' || k === 'C' ? ' fn' : ''), k);
        b.onclick = () => press(k);
        pad.append(b);
      });
      area.append(disp, pad);
    } else if (p.type === 'frac') {
      // 분수 답: [분자, 분모] 또는 대분수 [자연수, 분자, 분모]
      const disp = el('div', 'frac-row');
      const cell = (i, name) => {
        const d = el('div', 'num-disp n2 fc', '<span class="n2v"></span>');
        d.setAttribute('aria-label', name);
        d.onclick = () => { if ($('#quiz-check').dataset.locked) return; Sound.click(); fi = i; renderNum(); };
        return d;
      };
      const k = p.answer.length === 3 ? 1 : 0;
      if (k) disp.append(cell(0, '자연수'));
      const col = el('div', 'frac-col');
      col.append(cell(k, '분자'), el('div', 'frac-line'), cell(k + 1, '분모'));
      disp.append(col);
      const pad = el('div', 'keypad');
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '다음 칸'].forEach(key => {
        const b = el('button', 'key' + (key === '⌫' || key === '다음 칸' ? ' fn' : ''), key === '다음 칸' ? '다음' : key);
        b.onclick = () => press(key);
        pad.append(b);
      });
      const wrap = el('div', 'frac-input');
      wrap.append(disp, pad);
      area.append(el('div', 'tap-hint', '칸을 눌러 고르고, 숫자를 눌러요'), wrap);
    } else if (p.type === 'num2') {
      // 몇 L 몇 mL 처럼 칸이 두 개인 답
      const disp = el('div', 'num2-row');
      p.units.forEach((u, i) => {
        const d = el('div', 'num-disp n2' + (i === 0 ? ' focus' : ''), `<span class="n2v"></span><span class="unit">${u}</span>`);
        d.onclick = () => { if ($('#quiz-check').dataset.locked) return; Sound.click(); fi = i; renderNum(); };
        disp.append(d);
      });
      const pad = el('div', 'keypad');
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '다음 칸'].forEach(k => {
        const b = el('button', 'key' + (k === '⌫' || k === '다음 칸' ? ' fn' : ''), k);
        b.onclick = () => press(k);
        pad.append(b);
      });
      area.append(disp, el('div', 'tap-hint', '칸을 눌러 고르고, 숫자를 눌러요'), pad);
    }
    main.append(area);

    const fb = el('div', 'quiz-feedback'); fb.id = 'quiz-fb';
    box.append(fb);
    const btn = el('button', 'big-btn check-btn', '정답 확인 ✔'); btn.id = 'quiz-check'; btn.disabled = true;
    btn.onclick = check;
    box.append(btn);

    $('#quiz').classList.remove('hidden');
    renderNum();
  }

  function press(k) {
    if (!p || !['num', 'num2', 'frac'].includes(p.type) || $('#quiz-check').dataset.locked) return;
    Sound.click();
    if (p.type !== 'num') {
      let v = ins[fi];
      if (k === '다음 칸') { fi = (fi + 1) % ins.length; renderNum(); return; }
      if (k === '⌫') v = v.slice(0, -1);
      else if (k === 'C') v = '';
      else if (v.length < 4) v = (v === '0' ? '' : v) + k;
      ins[fi] = v; renderNum(); updateCheck(); return;
    }
    if (k === '⌫') input = input.slice(0, -1);
    else if (k === 'C') input = '';
    else if (input.length < 4) input = (input === '0' ? '' : input) + k;
    renderNum(); updateCheck();
  }
  function renderNum() {
    const v = document.getElementById('num-val'); if (v) v.textContent = input || ' ';
    document.querySelectorAll('#quiz-card .num-disp.n2').forEach((d, i) => { d.querySelector('.n2v').textContent = ins[i] || ' '; d.classList.toggle('focus', i === fi && !d.classList.contains('right') && !d.classList.contains('wrong')); });
  }

  // 키보드로도 입력 가능
  addEventListener('keydown', e => {
    if (!p || $('#quiz').classList.contains('hidden')) return;
    if (['num', 'num2', 'frac'].includes(p.type)) {
      if (/^[0-9]$/.test(e.key)) press(e.key);
      if (e.key === 'Backspace') press('⌫');
      if (p.type !== 'num' && (e.key === 'Tab' || e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ')) { e.preventDefault(); press('다음 칸'); }
    }
    if (e.key === 'Enter') { const b = $('#quiz-check'); if (b && !b.disabled) b.click(); }
  });

  function hasAnswer() {
    if (p.type === 'num') return input.length > 0;
    if (p.type === 'num2' || p.type === 'frac') return ins.every(v => v.length > 0);
    if (p.type === 'draw') return widget && widget.hasAnswer();
    if (p.type === 'tap') return !!sel;
    if (p.multi) return sel.size > 0;
    return sel !== null && sel !== undefined;
  }
  function updateCheck() { const b = $('#quiz-check'); if (b && !b.dataset.locked) b.disabled = !hasAnswer(); }

  function answerText() {
    if (p.type === 'num') return p.answer + ' ' + (p.unit || '');
    if (p.type === 'frac') return p.answer.length === 3 ? Fr.m(...p.answer) : Fr.f(...p.answer);
    if (p.type === 'num2') return `${p.answer[0]} ${p.units[0]} ${p.answer[1]} ${p.units[1]}`;
    if (p.type === 'draw') return '그림의 초록색 선을 확인해요';
    if (p.type === 'tap') return '그림에 초록색으로 표시한 면';
    if (p.type === 'ox') return p.answer ? 'O' : 'X';
    const idx = p.multi ? p.answer : [p.answer];
    return idx.map(i => '①②③④⑤'[i] + (p.options[i].label ? ' ' + p.options[i].label : '')).join(', ');
  }

  function check() {
    const btn = $('#quiz-check');
    // 크기는 같지만 묻는 모양이 아닌 분수(예: 2/4 대신 1/2)는 틀렸다고 하지 않고 다시 쓰게 한다
    if (p.type === 'frac') {
      const val = a => { const [w, n, d] = a.length === 3 ? a : [0, ...a]; return [w * d + n, d]; };
      const mine = ins.map(Number), [n1, d1] = val(mine), [n2, d2] = val(p.answer);
      if (d1 > 0 && n1 * d2 === n2 * d1 && !p.answer.every((v, i) => mine[i] === v)) {
        const hint = $('#quiz-fb');
        hint.className = 'quiz-feedback hint';
        hint.innerHTML = d1 !== d2 ? `크기가 같은 분수예요! 분모가 <b>${d2}</b>인 분수로 다시 써 보세요.` : '크기는 같아요! 분수 부분이 <b>진분수</b>가 되도록 다시 써 보세요.';
        return;
      }
    }
    btn.dataset.locked = '1';
    let ok;
    if (p.type === 'draw') ok = widget.check();
    else if (p.type === 'tap') {
      ok = p.answer.includes(sel);
      document.querySelectorAll('#quiz-card .face-hit').forEach(x => {
        x.classList.add('locked');
        if (p.answer.includes(x.dataset.face) && (ok ? x.dataset.face === sel : true)) x.classList.add('right');
        else if (x.dataset.face === sel) x.classList.add('wrong');
      });
    }
    else if (p.type === 'num') ok = Number(input) === p.answer;
    else if (p.type === 'frac') ok = p.answer.every((v, i) => Number(ins[i]) === v);
    else if (p.type === 'num2') ok = Number(ins[0]) === p.answer[0] && Number(ins[1]) === p.answer[1];
    else if (p.type === 'ox') ok = sel === p.answer;
    else if (p.multi) ok = sel.size === p.answer.length && p.answer.every(i => sel.has(i));
    else ok = sel === p.answer;

    // 보기에 정답/오답 표시
    document.querySelectorAll('#quiz-card .opt').forEach((b, i) => {
      b.disabled = true;
      let isAns;
      if (p.type === 'ox') isAns = (i === 0) === p.answer;
      else isAns = p.multi ? p.answer.includes(i) : p.answer === i;
      if (isAns) b.classList.add('right');
      else if (b.classList.contains('picked')) b.classList.add('wrong');
    });
    document.querySelectorAll('#quiz-card .key').forEach(b => b.disabled = true);
    document.querySelectorAll('#quiz-card .num-disp').forEach(d => { d.classList.remove('focus'); d.classList.add(ok ? 'right' : 'wrong'); });

    const fb = $('#quiz-fb');
    if (ok) {
      Sound.correct();
      fb.className = 'quiz-feedback good';
      fb.innerHTML = `<b>정답이에요! 🎉</b><div class="explain">${p.explain || ''}</div>`;
      btn.textContent = '보상 고르기 🎁';
    } else {
      Sound.wrong();
      fb.className = 'quiz-feedback bad';
      const head = p.type === 'draw' ? '아쉬워요! 빨간 선은 잘못 그린 선, 초록 선은 그려야 했던 선이에요.' : `아쉬워요! 정답은 ${answerText()}`;
      fb.innerHTML = `<b>${head}</b><div class="explain">${p.explain || ''}</div>`;
      btn.textContent = '계속하기 ▶';
    }
    btn.disabled = false;
    btn.onclick = () => { delete btn.dataset.locked; finish(ok); };
  }

  function finish(ok) {
    const cb = done; p = null;
    if (!ok) { $('#quiz').classList.add('hidden'); cb(false, null); return; }
    showRewards(Game.rewardChoices(), key => { $('#quiz').classList.add('hidden'); cb(true, key); });
  }

  function showRewards(list, onPick) {
    const box = $('#quiz-card');
    box.innerHTML = '';
    box.append(el('div', 'quiz-tag', '🎁 보상을 하나 고르세요'));
    const grid = el('div', 'rewards');
    list.forEach(r => {
      const b = el('button', 'reward', `<div class="r-icon">${r.icon}</div><div class="r-name">${r.name}</div><div class="r-desc">${r.desc}</div>`);
      b.onclick = () => { Sound.click(); onPick(r.key); };
      grid.append(b);
    });
    box.append(grid);
  }

  return { show };
})();
