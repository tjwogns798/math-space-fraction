// ===== 문제 생성기 (3학년 · 분수) =====
// 문제는 미리 저장해 두지 않고 매번 무작위로 만들어 냅니다.
// 문제 형식:
//   { kind: 통계용 유형 이름, key: 중복 방지용, type: 'mc'|'num'|'frac'|'ox',
//     text, figure(SVG/HTML 문자열), options:[{label}], answer, multi, unit, explain }
//   'frac' 의 answer: [분자, 분모] 또는 대분수 [자연수, 분자, 분모]
const Problems = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const f = Fr.f, m = Fr.m;
  // 숫자 뒤의 조사. 분수는 '4분의 3'처럼 읽으므로 분자를 넣는다.
  const J = (n, withB, noB) => ([2, 4, 5, 9].includes(n % 10) ? noB : withB);
  const eun = n => J(n, '은', '는'), iga = n => J(n, '이', '가'), eul = n => J(n, '을', '를'), wa = n => J(n, '과', '와'), ye = n => J(n, '이에요', '예요');
  const sign = (a, b) => (a > b ? '&gt;' : a < b ? '&lt;' : '=');

  function mc(p, opts, fixed) {
    const sh = fixed ? opts : shuffle(opts);
    p.type = 'mc';
    p.options = sh.map(o => ({ label: o.label }));
    const idx = sh.map((o, i) => (o.ok ? i : -1)).filter(i => i >= 0);
    p.answer = p.multi ? idx : idx[0];
    return p;
  }
  const ox = (prefix, bank) => () => { const [t, a, e] = pick(bank); return { kind: 'O/X 개념 확인', key: prefix + t, type: 'ox', text: t, answer: a, explain: e }; };
  const ITEMS = [['사탕', '🍬'], ['딸기', '🍓'], ['쿠키', '🍪'], ['귤', '🍊'], ['별 붙임딱지', '⭐'], ['달걀', '🥚']];

  // ================= 1차시: 분수로 나타내기 =================
  const L1 = [
    { min: 0, w: 2,
      make() {
        const s = R(2, 5), k = R(2, 6), it = pick(ITEMS), N = s * k;
        return { kind: '묶음의 수', key: `g${s}x${k}`, type: 'num', unit: '묶음', answer: k,
          text: `${it[0]} <b>${N}개</b>를 <b>${s}개씩</b> 묶으면 몇 묶음이 되나요?`, figure: Fr.groups(1, N, 0, it[1]),
          explain: `${N} ÷ ${s} = ${k}이므로 ${k}묶음이에요.` };
      } },
    { min: 0, w: 4,
      make() {
        const s = R(2, 4), k = R(3, 6), on = R(1, k - 1), it = pick(ITEMS), N = s * k;
        return { kind: '색칠한 묶음을 분수로', key: `c${s}x${k}-${on}`, type: 'frac', answer: [on, k],
          text: `${it[0]} ${N}개를 ${s}개씩 묶었어요. 색칠한 <b>묶음</b>은 전체 묶음의 몇 분의 몇인가요?`, figure: Fr.groups(k, s, on, it[1]),
          explain: `전체 ${k}묶음 중의 ${on}묶음이므로 ${f(on, k)}${ye(on)}.` };
      } },
    { min: 0, w: 2,
      make() {
        const k = R(3, 9), on = R(1, k - 1);
        const wrong = [[k, on], [on, k + 1], [k - on, k], [on, k - on], [on + 1, k + 2]]
          .filter(([a, b], i, arr) => a * k !== on * b && arr.findIndex(x => x[0] === a && x[1] === b) === i).slice(0, 3);
        return mc({ kind: '부분과 전체', key: `p${k}-${on}`, text: `전체를 똑같이 <b>${k}묶음</b>으로 나눈 것 중의 <b>${on}묶음</b>을 분수로 나타내면?`,
          explain: `전체 묶음 수 ${k}${eun(k)} 분모, 부분 묶음 수 ${on}${eun(on)} 분자예요. → ${f(on, k)}` },
          [{ label: f(on, k), ok: true }, ...wrong.map(x => ({ label: f(...x) }))]);
      } },
    { min: 1, w: 4,
      make() {
        const s = R(2, 6), k = R(3, 8), on = R(1, k - 1), N = s * k, v = s * on;
        return { kind: '묶어서 분수로', key: `t${s}x${k}-${on}`, type: 'frac', answer: [on, k],
          text: `<b>${N}</b>${eul(N)} <b>${s}씩</b> 묶으면 <b>${v}</b>${eun(v)} ${N}의 몇 분의 몇인가요?`,
          explain: `${N}${eul(N)} ${s}씩 묶으면 ${k}묶음, ${v}${eun(v)} ${on}묶음이므로 ${f(on, k)}${ye(on)}.` };
      } },
    { min: 2, w: 3,
      make() {
        const s = R(2, 5), k = R(4, 8), eat = R(1, k - 1), it = pick(ITEMS), N = s * k;
        return { kind: '분수 문장제', key: `w${s}x${k}-${eat}`, type: 'frac', answer: [k - eat, k],
          text: `${it[0]} <b>${N}개</b>를 한 봉지에 <b>${s}개씩</b> 담았어요. 그중 <b>${eat}봉지</b>를 친구에게 주었어요. <b>남은 봉지</b>는 전체 봉지의 몇 분의 몇인가요?`,
          explain: `${N} ÷ ${s} = ${k}(봉지) 중 ${eat}봉지를 주었으니 ${k - eat}봉지가 남았어요. → ${f(k - eat, k)}` };
      } },
    { min: 0, w: 2, make: ox('ox1', [
      [`전체를 똑같이 4묶음으로 나눈 것 중의 1묶음은 전체의 ${f(1, 4)}이에요.`, true, '전체 묶음 수가 분모, 부분 묶음 수가 분자예요.'],
      [`전체를 똑같이 5묶음으로 나눈 것 중의 3묶음은 전체의 ${f(5, 3)}예요.`, false, `전체 5묶음 중의 3묶음은 ${f(3, 5)}이에요.`],
      ['분수에서 가로선 아래쪽에 있는 수를 분모라고 해요.', true, '아래쪽은 분모, 위쪽은 분자예요.'],
      ['전체를 똑같이 나눈 묶음의 수는 분자에 써요.', false, '전체 묶음 수는 분모에 써요.'],
      [`10을 2씩 묶으면 2는 10의 ${f(1, 5)}이에요.`, true, `5묶음 중의 1묶음이므로 ${f(1, 5)}이에요.`],
      [`12를 3씩 묶으면 6은 12의 ${f(3, 4)}이에요.`, false, `12를 3씩 묶으면 4묶음이고 6은 2묶음이므로 ${f(2, 4)}예요.`],
    ]) },
  ];

  // ================= 2차시: 전체의 분수만큼 (1) 개수 =================
  const L2 = [
    { min: 0, w: 3,
      make() {
        const d = R(2, 6), s = R(2, 4), it = pick(ITEMS), N = d * s;
        return { kind: '전체의 몇 분의 1', key: `u${N}-${d}`, type: 'num', unit: '개', answer: s,
          text: `${it[0]} ${N}개의 <b>${f(1, d)}</b>은 몇 개인가요?`, figure: Fr.groups(d, s, 1, it[1]),
          explain: `${N}개를 똑같이 ${d}묶음으로 나눈 것 중의 1묶음이므로 ${s}개예요.` };
      } },
    { min: 0, w: 3,
      make(level) {
        const d = R(3, 6), n = R(2, d - 1), s = R(2, 4), it = pick(ITEMS), N = d * s;
        return { kind: '전체의 몇 분의 몇', key: `v${N}-${n}/${d}`, type: 'num', unit: '개', answer: n * s,
          text: `${it[0]} ${N}개의 <b>${f(n, d)}</b>${eun(n)} 몇 개인가요?`, figure: Fr.groups(d, s, level ? 0 : n, it[1]),
          explain: `${N}개의 ${f(1, d)}은 ${s}개예요. ${f(n, d)}${eun(n)} ${f(1, d)}이 ${n}개이므로 ${s} × ${n} = ${s * n}(개)예요.` };
      } },
    { min: 1, w: 3,
      make() {
        const d = R(3, 9), n = R(2, d - 1), s = R(2, 6), N = d * s;
        return { kind: '전체의 몇 분의 몇', key: `x${N}-${n}/${d}`, type: 'num', answer: n * s,
          text: `<b>${N}</b>의 ${f(1, d)}은 <b>${s}</b>${ye(s)}. 그러면 ${N}의 <b>${f(n, d)}</b>${eun(n)} 얼마인가요?`,
          explain: `${f(n, d)}${eun(n)} ${f(1, d)}이 ${n}개예요. ${s} × ${n} = ${s * n}` };
      } },
    { min: 1, w: 3,
      make() {
        const d = R(3, 8), n = R(2, d - 1), s = R(2, 6), N = d * s;
        const [text, unit] = pick([
          [`색종이가 <b>${N}장</b> 있어요. 그중의 <b>${f(n, d)}</b>${eul(n)} 사용했어요. 사용한 색종이는 몇 장인가요?`, '장'],
          [`연필 <b>${N}자루</b> 중의 <b>${f(n, d)}</b>${eul(n)} 깎았어요. 깎은 연필은 몇 자루인가요?`, '자루'],
          [`구슬 <b>${N}개</b> 중의 <b>${f(n, d)}</b>${iga(n)} 파란색이에요. 파란색 구슬은 몇 개인가요?`, '개'],
        ]);
        return { kind: '분수만큼 문장제', key: `w${N}-${n}/${d}`, type: 'num', unit, answer: n * s, text,
          explain: `${N} ÷ ${d} = ${s}, ${s} × ${n} = ${s * n}(${unit})` };
      } },
    { min: 2, w: 3,
      make() {
        const d = R(3, 8), n = R(1, d - 1), s = R(2, 6), N = d * s, it = pick(ITEMS);
        return { kind: '분수만큼 문장제', key: `r${N}-${n}/${d}`, type: 'num', unit: '개', answer: N - n * s,
          text: `${it[0]} <b>${N}개</b> 중의 <b>${f(n, d)}</b>${eul(n)} 동생에게 주었어요. <b>남은</b> 것은 몇 개인가요?`,
          explain: `${N}개의 ${f(n, d)}${eun(n)} ${n * s}개예요. ${N} − ${n * s} = ${N - n * s}(개)가 남아요.` };
      } },
    { min: 2, w: 2,
      make() {
        const d = R(2, 8), s = R(2, 7);
        return { kind: '전체의 수 구하기', key: `a${d}-${s}`, type: 'num', answer: d * s,
          text: `어떤 수의 <b>${f(1, d)}</b>은 <b>${s}</b>${ye(s)}. 어떤 수는 얼마인가요?`,
          explain: `똑같이 ${d}묶음으로 나눈 것 중 1묶음이 ${s}이므로 전체는 ${s} × ${d} = ${s * d}${ye(s * d)}.` };
      } },
    { min: 0, w: 2, make: ox('ox2', [
      [`8의 ${f(1, 2)}은 4예요.`, true, '8을 똑같이 2묶음으로 나누면 한 묶음은 4예요.'],
      [`15의 ${f(1, 3)}은 3이에요.`, false, '15를 똑같이 3묶음으로 나누면 한 묶음은 5예요.'],
      [`12의 ${f(2, 3)}는 8이에요.`, true, `12의 ${f(1, 3)}은 4, ${f(2, 3)}는 4 × 2 = 8이에요.`],
      [`20의 ${f(3, 4)}은 5예요.`, false, `20의 ${f(1, 4)}이 5이므로 ${f(3, 4)}은 15예요.`],
      [`10의 ${f(1, 5)}은 10을 똑같이 5묶음으로 나눈 것 중의 1묶음이에요.`, true, '분모만큼 똑같이 나누고, 분자만큼 세요.'],
      [`6의 ${f(1, 2)}과 6의 ${f(1, 3)}은 같아요.`, false, `6의 ${f(1, 2)}은 3, 6의 ${f(1, 3)}은 2예요.`],
    ]) },
  ];

  // ================= 3차시: 전체의 분수만큼 (2) 길이와 시간 =================
  function rib(minD) { let d, s; do { d = R(minD, 6); s = R(2, 5); } while (d * s > 20); return { d, s, N: d * s }; }
  const L3 = [
    { min: 0, w: 3,
      make() {
        const { d, s, N } = rib(2);
        return { kind: '길이의 몇 분의 1', key: `u${N}-${d}`, type: 'num', unit: 'cm', answer: s,
          text: `종이띠 ${N}&nbsp;cm의 <b>${f(1, d)}</b>은 몇 cm인가요?`, figure: Fr.ribbon(N, d, 1),
          explain: `${N}&nbsp;cm를 똑같이 ${d}부분으로 나눈 것 중의 1부분이므로 ${s}&nbsp;cm예요.` };
      } },
    { min: 0, w: 3,
      make(level) {
        const { d, s, N } = rib(3), n = R(2, d - 1);
        return { kind: '길이의 몇 분의 몇', key: `v${N}-${n}/${d}`, type: 'num', unit: 'cm', answer: n * s,
          text: `종이띠 ${N}&nbsp;cm의 <b>${f(n, d)}</b>${eun(n)} 몇 cm인가요?`, figure: Fr.ribbon(N, d, level ? 0 : n),
          explain: `${N}&nbsp;cm의 ${f(1, d)}은 ${s}&nbsp;cm, ${f(n, d)}${eun(n)} ${s} × ${n} = ${s * n}(cm)예요.` };
      } },
    { min: 1, w: 3,
      make(level) {
        const d = pick(level > 1 ? [3, 4, 5, 6, 10, 12] : [2, 3, 4, 6]), n = level > 1 ? R(2, d - 1) : 1, s = 60 / d;
        return { kind: '시간의 분수만큼', key: `h${n}/${d}`, type: 'num', unit: '분', answer: n * s,
          text: `1시간은 60분이에요. <b>1시간의 ${f(n, d)}</b>${eun(n)} 몇 분인가요?`,
          explain: `60분을 똑같이 ${d}부분으로 나누면 한 부분은 ${s}분이에요.` + (n > 1 ? ` ${s} × ${n} = ${s * n}(분)` : '') };
      } },
    { min: 1, w: 2,
      make() {
        const { d, s, N } = rib(3), n = R(1, d - 1);
        return { kind: '길이를 분수로', key: `b${N}-${n}/${d}`, type: 'frac', answer: [n, d],
          text: `${N}&nbsp;cm인 종이띠를 <b>${s}&nbsp;cm씩</b> 나누었어요. 색칠한 부분은 전체의 몇 분의 몇인가요?`, figure: Fr.ribbon(N, d, n),
          explain: `전체 ${d}부분 중의 ${n}부분이므로 ${f(n, d)}${ye(n)}.` };
      } },
    { min: 1, w: 2,
      make() {
        const d = R(3, 8), n = R(2, d - 1), s = R(2, 9), N = d * s;
        return { kind: '길이 문장제', key: `w${N}-${n}/${d}`, type: 'num', unit: 'm', answer: n * s,
          text: `털실 <b>${N}&nbsp;m</b>의 <b>${f(n, d)}</b>${eul(n)} 써서 목도리를 떴어요. 사용한 털실은 몇 m인가요?`,
          explain: `${N}&nbsp;m의 ${f(1, d)}은 ${s}&nbsp;m, ${s} × ${n} = ${s * n}(m)` };
      } },
    { min: 2, w: 3,
      make() {
        const d = R(3, 8), n = R(1, d - 1), s = R(2, 9), N = d * s;
        return { kind: '길이 문장제', key: `r${N}-${n}/${d}`, type: 'num', unit: 'cm', answer: N - n * s,
          text: `길이가 <b>${N}&nbsp;cm</b>인 리본의 <b>${f(n, d)}</b>${eul(n)} 잘라 선물을 포장했어요. <b>남은</b> 리본은 몇 cm인가요?`,
          explain: `사용한 리본은 ${n * s}&nbsp;cm예요. ${N} − ${n * s} = ${N - n * s}(cm)` };
      } },
    { min: 0, w: 2, make: ox('ox3', [
      [`10&nbsp;cm의 ${f(1, 2)}은 5&nbsp;cm예요.`, true, '10&nbsp;cm를 똑같이 2부분으로 나누면 한 부분은 5&nbsp;cm예요.'],
      [`12&nbsp;cm의 ${f(1, 4)}은 4&nbsp;cm예요.`, false, '12&nbsp;cm를 똑같이 4부분으로 나누면 한 부분은 3&nbsp;cm예요.'],
      [`9&nbsp;cm의 ${f(2, 3)}는 6&nbsp;cm예요.`, true, `${f(1, 3)}이 3&nbsp;cm이므로 ${f(2, 3)}는 6&nbsp;cm예요.`],
      [`1시간의 ${f(1, 2)}은 30분이에요.`, true, '60분을 똑같이 2부분으로 나누면 30분이에요.'],
      [`1시간의 ${f(1, 4)}은 40분이에요.`, false, '60분을 똑같이 4부분으로 나누면 15분이에요.'],
      [`같은 종이띠의 ${f(1, 3)}은 ${f(1, 2)}보다 길어요.`, false, '더 많은 부분으로 나눌수록 한 부분은 짧아져요.'],
    ]) },
  ];

  // ================= 4차시: 진분수와 가분수 =================
  const proper = () => { const d = R(3, 9); return [R(1, d - 1), d]; };
  const improper = () => { const d = R(2, 8); let n; do n = R(d + 1, d * 3 - 1); while (n % d === 0); return [n, d]; };
  // 서로 다른 분수 여러 개
  function many(k, gen) { const out = [], seen = new Set(); while (out.length < k) { const x = gen(), s = x.join('/'); if (!seen.has(s)) { seen.add(s); out.push(x); } } return out; }
  const L4 = [
    { min: 0, w: 3,
      make() {
        const wantP = Math.random() < 0.5, name = wantP ? '진분수' : '가분수';
        const good = (wantP ? proper : improper)(), bad = many(3, wantP ? improper : proper);
        return mc({ kind: '진분수·가분수 찾기', key: name + good.join('/'), text: `<b>${name}</b>를 찾아 고르세요.`,
          explain: '분자가 분모보다 작으면 진분수, 분자가 분모와 같거나 분모보다 크면 가분수예요.' },
          [{ label: f(...good), ok: true }, ...bad.map(x => ({ label: f(...x) }))]);
      } },
    { min: 0, w: 3,
      make() {
        const d = R(2, 6), n = R(2, d * 2 + 1);
        return { kind: '단위분수의 개수', key: `b${n}/${d}`, type: 'frac', answer: [n, d],
          text: `막대 1개를 똑같이 ${d}칸으로 나누었어요. 색칠한 부분은 ${f(1, d)}이 <b>${n}개</b>예요. 분수로 나타내면?`, figure: Fr.bars(n, d),
          explain: `${f(1, d)}이 ${n}개이면 ${f(n, d)}${ye(n)}.` };
      } },
    { min: 0, w: 2,
      make() {
        const t = pick(['진분수', '가분수', '자연수']);
        const x = t === '진분수' ? proper() : t === '가분수' ? improper() : [R(1, 9)];
        const v = x.length === 2 ? f(...x) : String(x[0]);
        return mc({ kind: '분수의 종류', key: 'k' + v, text: `<b>${v}</b>${eun(x[0])} 무엇인가요?`,
          explain: '분자가 분모보다 작으면 진분수, 분자가 분모와 같거나 크면 가분수, 1, 2, 3과 같은 수는 자연수예요.' },
          ['진분수', '가분수', '자연수'].map(l => ({ label: l, ok: l === t })), true);
      } },
    { min: 1, w: 3,
      make() {
        const w = R(1, 5), d = R(2, 9);
        return { kind: '자연수를 분수로', key: `n${w}-${d}`, type: 'num', answer: w * d,
          text: `자연수 <b>${w}</b>${eul(w)} 분모가 ${d}인 분수로 나타내려고 해요. □에 알맞은 수는?<br><b>${w} = ${f('□', d)}</b>`,
          explain: `1 = ${f(d, d)}이므로 ${w} = ${f(w * d, d)}${ye(w * d)}.` };
      } },
    { min: 1, w: 2,
      make() {
        const d = R(2, 6); let n; do n = R(1, d * 2 - 1); while (n === d);
        return { kind: '수직선에서 분수 찾기', key: `l${n}/${d}`, type: 'frac', answer: [n, d],
          text: `0과 1 사이를 똑같이 <b>${d}칸</b>으로 나눈 수직선이에요. <b>㉠</b>을 <b>분모가 ${d}인</b> 분수로 나타내세요.`, figure: Fr.line(n, d, 2),
          explain: `작은 눈금 한 칸은 ${f(1, d)}이고, ㉠은 0에서 ${n}칸 간 곳이므로 ${f(n, d)}${ye(n)}.` };
      } },
    { min: 1, w: 2,
      make() {
        const wantP = Math.random() < 0.5, name = wantP ? '진분수' : '가분수', k = R(2, 3);
        const a = many(k, wantP ? proper : improper), b = many(4 - k, wantP ? improper : proper);
        return mc({ kind: '진분수·가분수 찾기', key: 'm' + name + a.join('/'), multi: true, text: `<b>${name}</b>를 모두 고르세요.`,
          explain: '분자가 분모보다 작으면 진분수, 분자가 분모와 같거나 분모보다 크면 가분수예요.' },
          [...a.map(x => ({ label: f(...x), ok: true })), ...b.map(x => ({ label: f(...x) }))]);
      } },
    { min: 2, w: 3,
      make() {
        const d = R(4, 12), v = pick(['cnt', 'max', 'min']);
        if (v === 'cnt') return { kind: '조건에 맞는 분수', key: 'cnt' + d, type: 'num', unit: '개', answer: d - 1,
          text: `분모가 <b>${d}</b>인 <b>진분수</b>는 모두 몇 개인가요? (분자는 1부터 시작하는 자연수예요.)`,
          explain: `분자가 1부터 ${d - 1}까지이므로 모두 ${d - 1}개예요.` };
        const n = v === 'max' ? d - 1 : d;
        return { kind: '조건에 맞는 분수', key: v + d, type: 'frac', answer: [n, d],
          text: v === 'max' ? `분모가 <b>${d}</b>인 진분수 중에서 <b>가장 큰</b> 수는?` : `분모가 <b>${d}</b>인 가분수 중에서 <b>가장 작은</b> 수는?`,
          explain: v === 'max' ? `진분수는 분자가 분모보다 작아야 하므로 분자는 ${n}${ye(n)}.` : `가분수는 분자가 분모와 같거나 커야 하므로 분자는 ${n}${ye(n)}.` };
      } },
    { min: 0, w: 2, make: ox('ox4', [
      [`${f(3, 4)}은 진분수예요.`, true, '분자가 분모보다 작으므로 진분수예요.'],
      [`${f(5, 5)}는 진분수예요.`, false, '분자와 분모가 같으면 가분수예요.'],
      [`${f(7, 7)}은 1과 같아요.`, true, '분자와 분모가 같은 분수는 1과 같아요.'],
      ['가분수는 분자가 분모와 같거나 분모보다 커요.', true, '분자가 분모와 같은 분수도 가분수예요.'],
      ['진분수는 1보다 커요.', false, '진분수는 분자가 분모보다 작아서 1보다 작아요.'],
      ['1, 2, 3과 같은 수를 자연수라고 해요.', true, '1, 2, 3, …과 같은 수를 자연수라고 해요.'],
      [`${f(8, 4)}은 자연수 2와 같아요.`, true, `${f(4, 4)}가 1이므로 ${f(8, 4)}은 2예요.`],
    ]) },
  ];

  // ================= 5차시: 대분수 =================
  const mixed = wMax => { const d = R(2, 8), n = R(1, d - 1), w = R(1, wMax); return { w, n, d, N: w * d + n }; };
  const L5 = [
    { min: 0, w: 3,
      make() {
        const { w, n, d, N } = mixed(2);
        return { kind: '그림을 대분수로', key: `b${N}/${d}`, type: 'frac', answer: [w, n, d],
          text: '막대 1개가 1이에요. 색칠한 부분을 <b>대분수</b>로 나타내세요.', figure: Fr.bars(N, d),
          explain: `모두 색칠한 막대 ${w}개와 ${f(n, d)}이므로 ${m(w, n, d)}${ye(n)}.` };
      } },
    { min: 0, w: 2,
      make() {
        const a = mixed(5);
        return mc({ kind: '대분수 찾기', key: `k${a.N}/${a.d}`, text: '<b>대분수</b>를 찾아 고르세요.',
          explain: `자연수와 진분수로 이루어진 분수가 대분수예요. → ${m(a.w, a.n, a.d)}` },
          [{ label: m(a.w, a.n, a.d), ok: true }, { label: f(...proper()) }, { label: f(...improper()) }, { label: String(R(2, 9)) }]);
      } },
    { min: 0, w: 3,
      make(level) {
        const { w, n, d, N } = mixed(level ? 5 : 2);
        return { kind: '가분수를 대분수로', key: `im${N}/${d}`, type: 'frac', answer: [w, n, d],
          text: `가분수 <b>${f(N, d)}</b>${eul(N)} <b>대분수</b>로 나타내세요.`, figure: level ? '' : Fr.bars(N, d),
          explain: `${f(w * d, d)}${iga(w * d)} ${w}${wa(w)} 같고 ${f(n, d)}${iga(n)} 남으므로 ${m(w, n, d)}${ye(n)}.` };
      } },
    { min: 0, w: 3,
      make(level) {
        const { w, n, d, N } = mixed(level ? 5 : 2);
        return { kind: '대분수를 가분수로', key: `mi${N}/${d}`, type: 'frac', answer: [N, d],
          text: `대분수 <b>${m(w, n, d)}</b>${eul(n)} <b>가분수</b>로 나타내세요.`, figure: level ? '' : Fr.bars(N, d),
          explain: `${w} = ${f(w * d, d)}이고, ${f(1, d)}이 ${w * d}개와 ${n}개로 모두 ${N}개이므로 ${f(N, d)}${ye(N)}.` };
      } },
    { min: 2, w: 2,
      make() {
        const c = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort((a, b) => a - b), big = Math.random() < 0.5;
        const ans = big ? [c[2], c[0], c[1]] : [c[0], c[1], c[2]];
        return { kind: '수 카드로 대분수 만들기', key: 'card' + c.join('') + big, type: 'frac', answer: ans,
          text: `수 카드 <b>${shuffle(c).join(', ')}</b> 세 장을 한 번씩 모두 써서 만들 수 있는 <b>가장 ${big ? '큰' : '작은'} 대분수</b>는?`,
          explain: `자연수 부분에 가장 ${big ? '큰' : '작은'} 수 ${ans[0]}${eul(ans[0])} 놓고, 남은 두 수로 진분수를 만들어요. → ${m(...ans)}` };
      } },
    { min: 2, w: 3,
      make() {
        const { w, n, d, N } = mixed(5);
        const t = pick([
          `우유를 하루에 ${f(1, d)}컵씩 <b>${N}일</b> 동안 마셨어요. 마신 우유는 모두 몇 컵인지`,
          `한 판을 똑같이 ${d}조각으로 나눈 피자를 여럿이 <b>${N}조각</b> 먹었어요. 먹은 피자는 모두 몇 판인지`,
        ]);
        return { kind: '대분수 문장제', key: `w${N}/${d}`, type: 'frac', answer: [w, n, d], text: `${t} <b>대분수</b>로 나타내세요.`,
          explain: `${f(1, d)}이 ${N}개이면 ${f(N, d)}${ye(N)}. 대분수로 나타내면 ${m(w, n, d)}${ye(n)}.` };
      } },
    { min: 0, w: 2, make: ox('ox5', [
      ['자연수와 진분수로 이루어진 분수를 대분수라고 해요.', true, `예를 들어 ${m(1, 2, 3)}는 대분수예요.`],
      [`${m(2, 5, 3)}는 대분수예요.`, false, `${f(5, 3)}는 가분수예요. 대분수는 자연수와 진분수로 이루어져야 해요.`],
      [`${m(1, 1, 4)}은 ${f(5, 4)}와 같아요.`, true, `1 = ${f(4, 4)}이므로 ${f(5, 4)}예요.`],
      [`${f(7, 3)}을 대분수로 나타내면 ${m(3, 1, 3)}이에요.`, false, `${f(6, 3)}이 2이므로 ${m(2, 1, 3)}이에요.`],
      [`${m(3, 1, 2)}은 3과 ${f(1, 2)}을 합한 수예요.`, true, `3과 ${f(1, 2)}을 ${m(3, 1, 2)}이라고 써요.`],
      ['대분수는 1보다 커요.', true, '자연수 부분이 있으므로 1보다 커요.'],
    ]) },
  ];

  // ================= 6차시: 분모가 같은 분수의 크기 비교 =================
  const show = (N, d, asMixed) => (asMixed ? m(Math.floor(N / d), N % d, d) : f(N, d));
  function cmp(p, a, b, sa, sb) {
    p.text = `○ 안에 알맞은 것은?<br><b>${sa} &nbsp;○&nbsp; ${sb}</b>`;
    return mc(p, [{ label: '&gt;', ok: a > b }, { label: '=', ok: a === b }, { label: '&lt;', ok: a < b }], true);
  }
  // 자연수가 아닌 가분수의 분자
  const imp = d => { let n; do n = R(d + 1, d * 4 - 1); while (n % d === 0); return n; };
  const L6 = [
    { min: 0, w: 3,
      make() {
        const d = R(3, 9); let a, b; do { a = R(1, d - 1); b = R(1, d - 1); } while (a === b);
        return cmp({ kind: '진분수의 크기 비교', key: `p${a},${b}/${d}`, figure: `<div class="two-bars">${Fr.bars(a, d)}${Fr.bars(b, d)}</div>`,
          explain: `분모가 같으면 분자가 클수록 커요. ${a} ${sign(a, b)} ${b}` }, a, b, f(a, d), f(b, d));
      } },
    { min: 0, w: 2,
      make() {
        const d = R(2, 9); let a, b; do { a = imp(d); b = imp(d); } while (a === b);
        return cmp({ kind: '가분수의 크기 비교', key: `i${a},${b}/${d}`, explain: `분모가 같으면 분자가 클수록 커요. ${a} ${sign(a, b)} ${b}` }, a, b, f(a, d), f(b, d));
      } },
    { min: 0, w: 3,
      make() {
        const d = R(3, 9); let a, b; do { a = imp(d); b = imp(d); } while (a === b);
        const x = Math.floor(a / d), y = Math.floor(b / d);
        return cmp({ kind: '대분수의 크기 비교', key: `m${a},${b}/${d}`,
          explain: x !== y ? `자연수 부분을 비교하면 ${x} ${sign(x, y)} ${y}이므로 자연수 부분이 큰 쪽이 더 커요.` : `자연수 부분이 같으므로 분자를 비교해요. ${a % d} ${sign(a, b)} ${b % d}` },
          a, b, show(a, d, true), show(b, d, true));
      } },
    { min: 1, w: 4,
      make() {
        const d = R(2, 8), a = imp(d), left = Math.random() < 0.5; let b; do b = a + R(-3, 3); while (b <= d || b % d === 0);
        const t = left ? a : b;
        return cmp({ kind: '가분수와 대분수 비교', key: `x${a},${b}/${d}${left}`,
          explain: `대분수를 가분수로 바꾸면 ${show(t, d, true)} = ${f(t, d)}${ye(t)}. 분자끼리 비교하면 ${a} ${sign(a, b)} ${b}` },
          a, b, show(a, d, left), show(b, d, !left));
      } },
    { min: 1, w: 3,
      make() {
        const d = R(3, 8), s = new Set(); while (s.size < 3) s.add(imp(d));
        const v = [...s], big = Math.random() < 0.5, t = big ? Math.max(...v) : Math.min(...v), gi = R(0, 2);
        return mc({ kind: '세 분수의 크기 비교', key: `t${v}/${d}${big}`, text: `<b>가장 ${big ? '큰' : '작은'}</b> 분수는?`,
          explain: `모두 가분수로 바꾸면 ${v.map(x => f(x, d)).join(', ')}이고, 가장 ${big ? '큰' : '작은'} 수는 ${f(t, d)}${ye(t)}.` },
          v.map((x, i) => ({ label: show(x, d, i !== gi), ok: x === t })));
      } },
    { min: 2, w: 3,
      make() {
        const d = R(5, 9), b = d + R(1, d - 1), a = R(1, d - 1);
        if (Math.random() < 0.5) return { kind: '□ 안에 들어갈 수', key: `q${b}/${d}`, type: 'num', answer: b - 1,
          text: `□ 안에 들어갈 수 있는 자연수 중에서 <b>가장 큰</b> 수는?<br><b>${f('□', d)} &lt; ${show(b, d, true)}</b>`,
          explain: `${show(b, d, true)} = ${f(b, d)}이므로 □는 ${b}보다 작아야 해요. 가장 큰 수는 ${b - 1}${ye(b - 1)}.` };
        return { kind: '□ 안에 들어갈 수', key: `q${a},${b}/${d}`, type: 'num', unit: '개', answer: b - a - 1,
          text: `□ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요?<br><b>${f(a, d)} &lt; ${f('□', d)} &lt; ${show(b, d, true)}</b>`,
          explain: `${show(b, d, true)} = ${f(b, d)}이므로 □는 ${a}보다 크고 ${b}보다 작은 수예요. 모두 ${b - a - 1}개예요.` };
      } },
    { min: 2, w: 3,
      make() {
        const d = R(3, 8), a = imp(d); let b; do b = imp(d); while (a === b);
        const [t, unit, verb, q] = pick([['책을', '시간', '읽었어요', '더 오래 읽은'], ['물을', '컵', '마셨어요', '더 많이 마신'], ['공원에서', 'km', '걸었어요', '더 멀리 걸은']]);
        return mc({ kind: '크기 비교 문장제', key: `w${a},${b}/${d}${unit}`,
          text: `서아는 ${t} <b>${show(a, d, true)}</b>&nbsp;${unit}, 민준이는 <b>${f(b, d)}</b>&nbsp;${unit} ${verb}. <b>${q}</b> 사람은?`,
          explain: `${show(a, d, true)} = ${f(a, d)}이고 ${a} ${sign(a, b)} ${b}이므로 ${a > b ? '서아예요' : '민준이에요'}.` },
          [{ label: '서아', ok: a > b }, { label: '민준', ok: b > a }], true);
      } },
    { min: 0, w: 2, make: ox('ox6', [
      ['분모가 같은 진분수는 분자가 클수록 커요.', true, '나눈 한 칸의 크기가 같으므로 칸 수가 많을수록 커요.'],
      [`${f(5, 7)}는 ${f(6, 7)}보다 커요.`, false, `분자를 비교하면 5 &lt; 6이므로 ${f(6, 7)}이 더 커요.`],
      [`${m(2, 1, 5)}은 ${m(1, 4, 5)}보다 커요.`, true, '자연수 부분이 큰 대분수가 더 커요.'],
      [`${m(1, 3, 4)}과 ${f(7, 4)}은 크기가 같아요.`, true, `${m(1, 3, 4)} = ${f(7, 4)}이에요.`],
      ['분모와 자연수 부분이 같은 대분수는 분자의 크기를 비교해요.', true, '자연수 부분이 같으면 진분수 부분을 비교해요.'],
      [`${f(9, 4)}는 ${m(2, 3, 4)}보다 커요.`, false, `${m(2, 3, 4)} = ${f(11, 4)}이므로 ${f(9, 4)}가 더 작아요.`],
    ]) },
  ];

  const BANK = { '1': L1, '2': L2, '3': L3, '4': L4, '5': L5, '6': L6 };

  // level: 0(기본) 1(적용) 2(심화). recent: 최근 문제 key 목록
  // 단원 평가('final'): pool(열린 차시 목록) 중에서 차시를 먼저 고르게 뽑고, 그 차시의 문제를 냄
  function next(lessonId, level, recent, pool) {
    let from = lessonId;
    if (lessonId === 'final') {
      const ids = (pool && pool.length ? pool : Object.keys(BANK)).filter(id => BANK[id]);
      const fresh = ids.filter(id => !recent.slice(-4).includes('L' + id));
      from = pick(fresh.length ? fresh : ids);
    }
    const avail = (BANK[from] || L1).filter(g => g.min <= level);
    for (let tries = 0; tries < 25; tries++) {
      const weights = avail.map(g => g.w * (g.min === level && level > 0 ? 1.6 : 1));
      let r = Math.random() * weights.reduce((x, y) => x + y, 0), gi = 0;
      while (r > weights[gi]) { r -= weights[gi]; gi++; }
      const p = avail[gi].make(level);
      p.lesson = from;
      if (!recent.includes(p.key) || tries === 24) return p;
    }
  }
  return { next, hasLesson: id => id === 'final' || !!BANK[id], BANK };
})();
