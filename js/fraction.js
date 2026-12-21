// ===== 분수 표기와 그림 =====
const Fr = (() => {
  const INK = '#22304d', ON = '#ffb347', OFF = '#ffffff', FONT = 'HakgyoSan, HakgyoDung, sans-serif';
  // 분수 / 대분수 표기 (HTML)
  const f = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const m = (w, n, d) => `<span class="mx">${w}${f(n, d)}</span>`;
  const svg = (w, h, inner, maxW) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${maxW || w}px">${inner}</svg>`;

  // 묶음 그림: k묶음, 한 묶음에 size개, 앞에서부터 on묶음 색칠
  function groups(k, size, on, icon) {
    const perRow = size > 3 ? Math.min(8, Math.ceil(size / 2)) : size;
    return `<div class="grp-wrap">` + Array.from({ length: k }, (_, i) =>
      `<span class="grp${i < on ? ' on' : ''}" style="max-width:${perRow * 27 + 18}px">${`<i>${icon}</i>`.repeat(size)}</span>`).join('') + `</div>`;
  }

  // 막대 그림: 1을 d칸으로 나눈 막대들에 모두 n칸 색칠
  function bars(n, d) {
    const W = 260, H = 36, cnt = Math.max(1, Math.ceil(n / d));
    let s = '';
    for (let b = 0; b < cnt; b++) {
      const y = 3 + b * (H + 10);
      for (let i = 0; i < d; i++) s += `<rect x="${3 + i * W / d}" y="${y}" width="${W / d}" height="${H}" fill="${b * d + i < n ? ON : OFF}" stroke="${INK}" stroke-width="1.5"/>`;
      s += `<rect x="3" y="${y}" width="${W}" height="${H}" fill="none" stroke="${INK}" stroke-width="3"/>`;
    }
    return svg(W + 6, cnt * (H + 10), s, 266);
  }

  // 종이띠: 전체 len cm 를 d부분으로 나누고 on부분 색칠. 아래에 1 cm 눈금
  function ribbon(len, d, on) {
    const W = 300, x = v => 12 + v / len * W;
    let s = '';
    for (let i = 0; i < d; i++) s += `<rect x="${x(i * len / d)}" y="6" width="${W / d}" height="36" fill="${i < on ? ON : OFF}" stroke="${INK}" stroke-width="2.5"/>`;
    s += `<line x1="${x(0)}" y1="56" x2="${x(len)}" y2="56" stroke="${INK}" stroke-width="2"/>`;
    const step = len > 12 ? 2 : 1;
    for (let v = 0; v <= len; v++) {
      s += `<line x1="${x(v)}" y1="56" x2="${x(v)}" y2="${v % step ? 61 : 65}" stroke="${INK}" stroke-width="1.5"/>`;
      if (v % step === 0) s += `<text x="${x(v)}" y="80" font-size="14" text-anchor="middle" fill="${INK}" font-family="${FONT}">${v}</text>`;
    }
    s += `<text x="${x(len) + 8}" y="97" font-size="13" text-anchor="end" fill="#5a6b85" font-family="${FONT}">(cm)</text>`;
    return svg(W + 24, 102, s, 340);
  }

  // 수직선: 0부터 max까지, 1을 d칸으로 나눔. n번째 눈금에 ㉠
  function line(n, d, max) {
    const W = 300, x = v => 14 + v / (max * d) * W;
    let s = `<line x1="${x(0)}" y1="44" x2="${x(max * d)}" y2="44" stroke="${INK}" stroke-width="2.5"/>`;
    for (let v = 0; v <= max * d; v++) {
      const big = v % d === 0;
      s += `<line x1="${x(v)}" y1="${big ? 34 : 38}" x2="${x(v)}" y2="${big ? 54 : 50}" stroke="${INK}" stroke-width="${big ? 2.5 : 1.5}"/>`;
      if (big) s += `<text x="${x(v)}" y="74" font-size="18" text-anchor="middle" fill="${INK}" font-family="${FONT}">${v / d}</text>`;
    }
    s += `<path d="M${x(n)} 34 l-6 -10 h12 Z" fill="#e5484d"/><text x="${x(n)}" y="20" font-size="18" font-weight="bold" text-anchor="middle" fill="#e5484d" font-family="${FONT}">㉠</text>`;
    return svg(W + 28, 80, s, 340);
  }
  return { f, m, groups, bars, ribbon, line };
})();
