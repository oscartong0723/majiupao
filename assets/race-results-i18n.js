/* Result-board copy. Load after the shared/race packs and before i18n.js. */
(() => {
  'use strict';
  const packs = window.MJP_I18N_PACKS;
  if (!packs || typeof packs.translateText !== 'function') return;
  const fallback = packs.translateText;
  const languageIndex = { en: 0, ja: 1, ko: 2, es: 3 };
  const copy = {
    '教學賽＋虛擬籌碼': ['Tutorial race + virtual chips', '体験レース＋仮想チップ', '체험 경주 + 가상 칩', 'Carrera guiada + fichas virtuales'],
    '賽果': ['Race result', 'レース結果', '경주 결과', 'Resultado'],
    '自由體驗賽': ['Free race', '自由レース', '자유 경주', 'Carrera libre'],
    '頭四名': ['First four finishers', '上位4頭', '상위 4마리', 'Los cuatro primeros'],
    '頭馬時間': ['Winning time', '勝ち時計', '우승 기록', 'Tiempo ganador'],
    '勝出距離': ['Winning margin', '着差', '우승 착차', 'Margen de victoria'],
    '心水命中': ['Your selection won', '予想的中', '선택 적중', 'Selección acertada'],
    '今場未中': ['No win this race', '今回は不的中', '이번 경주 미적중', 'Sin acierto esta vez'],
    '你嘅心水結果': ['Your horses', '選んだ馬の結果', '선택한 말의 결과', 'Tus caballos'],
    '你揀咗': ['Your pick', '選択した馬', '선택한 말', 'Tu selección'],
    '投入籌碼': ['Chips used', '使用チップ', '사용한 칩', 'Fichas utilizadas'],
    '今場增減': ['Net change', '今回の増減', '이번 증감', 'Cambio neto'],
    '籌碼餘額': ['Chip balance', 'チップ残高', '남은 칩', 'Saldo de fichas'],
    '睇穿個局': ['How the pool works', '控除の仕組み', '공제 방식 알아보기', 'Cómo funciona el fondo'],
    '睇穿個局：': ['How the pool works:', '控除の仕組み：', '공제 방식 알아보기:', 'Cómo funciona el fondo:'],
    '抽水率待核實': ['Takeout rate awaiting verification', '控除率は確認待ち', '공제율 확인 예정', 'Tasa de deducción pendiente de verificar'],
    '如果用真錢，每投注 100 元，扣除抽水之後長遠平均只會攞返 ＿＿ 元。': ['With real money, the long-run average return from every $100 wagered would be __ after takeout.', '実際のお金なら、100ドルの投票に対する控除後の長期平均払戻額は＿＿ドルです。', '실제 돈이라면 100달러를 걸 때 공제 후 장기 평균 환급액은 ＿＿달러입니다.', 'Con dinero real, el retorno medio a largo plazo por cada 100 dólares apostados sería de __ tras la deducción.'],
    '進入自由賽 →': ['Enter free race →', '自由レースへ →', '자유 경주 시작 →', 'Ir a la carrera libre →'],
    '均衡': ['Balanced', 'バランス型', '균형형', 'Equilibrado'],
    '鼻位險勝 · PHOTO FINISH': ['Won by a nose · PHOTO FINISH', 'ハナ差の勝利 · PHOTO FINISH', '코 차 승리 · PHOTO FINISH', 'Victoria por nariz · PHOTO FINISH'],
    '頸位勝出': ['Won by a neck', 'クビ差の勝利', '목 차 승리', 'Victoria por un cuello'],
    '半個馬位勝出': ['Won by half a length', '半馬身差の勝利', '반 마신 차 승리', 'Victoria por medio cuerpo'],
    '三隻都係頭三名，單 T 唔理次序，中！': ['All three finished in the top three. Trio pays in any order: a win!', '3頭すべてが3着以内。3連複は順不同なので的中です！', '3마리 모두 상위 3위 안에 들었습니다. 삼복승식은 순서와 무관하므로 적중!', 'Los tres acabaron entre los tres primeros. El Trío acepta cualquier orden: ¡acierto!']
  };

  const ordinal = (value) => {
    const n = Number(value), lastTwo = n % 100;
    return `${n}${lastTwo >= 11 && lastTwo <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th')}`;
  };
  const finishList = (source, idx) => {
    const rows = [...source.matchAll(/(\d+) 號跑第 (\d+)/g)].map((m) => [
      `No. ${m[1]} finished ${ordinal(m[2])}`,
      `${m[1]}番は${m[2]}着`,
      `${m[1]}번은 ${m[2]}위`,
      `el n.º ${m[1]} terminó ${m[2]}.º`
    ][idx]);
    return rows.join(['; ', '、', ', ', '; '][idx]);
  };
  const patterns = [
    [/^(第 (\d+) 課|自由賽)・(.+)：(中|唔中)$/, (m) => [
      `${m[2] ? `Lesson ${m[2]}` : 'Free race'} · ${fallback(m[3], 'en')}: ${m[4] === '中' ? 'Win' : 'No win'}`,
      `${m[2] ? `第${m[2]}レッスン` : '自由レース'}・${fallback(m[3], 'ja')}：${m[4] === '中' ? '的中' : '不的中'}`,
      `${m[2] ? `레슨 ${m[2]}` : '자유 경주'} · ${fallback(m[3], 'ko')}: ${m[4] === '中' ? '적중' : '미적중'}`,
      `${m[2] ? `Lección ${m[2]}` : 'Carrera libre'} · ${fallback(m[3], 'es')}: ${m[4] === '中' ? 'Acierto' : 'Sin acierto'}`
    ]],
    [/^第 (\d+) 課$/, (m) => [`Lesson ${m[1]}`, `第${m[1]}レッスン`, `${m[1]}강`, `Lección ${m[1]}`]],
    [/^第 (\d+) 名$/, (m) => [ordinal(m[1]), `${m[1]}着`, `${m[1]}위`, `${m[1]}.º`]],
    [/^免費補回 (\d+) 籌碼$/, (m) => [`Refill ${m[1]} free chips`, `${m[1]}チップを無料補充`, `무료 칩 ${m[1]}개 충전`, `Recargar ${m[1]} fichas gratis`]],
    [/^已補回 (\d+) 虛擬籌碼$/, (m) => [`${m[1]} virtual chips restored`, `仮想チップを${m[1]}補充しました`, `가상 칩 ${m[1]}개를 충전했습니다`, `${m[1]} fichas virtuales recargadas`]],
    [/^(?:大勝|勝出) (\d+) 個馬位$/, (m) => [`Won by ${m[1]} ${m[1] === '1' ? 'length' : 'lengths'}`, `${m[1]}馬身差の勝利`, `${m[1]}마신 차 승리`, `Victoria por ${m[1]} ${m[1] === '1' ? 'cuerpo' : 'cuerpos'}`]],
    [/^睇穿個局（(.+)）$/, (m) => [
      `How the pool works (${fallback(m[1], 'en')})`,
      `控除の仕組み（${fallback(m[1], 'ja')}）`,
      `공제 방식 (${fallback(m[1], 'ko')})`,
      `Cómo funciona el fondo (${fallback(m[1], 'es')})`
    ]],
    [/^每 \$100 → 派彩 \$([\d.]+) ｜ 抽水 \$([\d.]+)$/, (m) => [
      `Each $100 → payouts $${m[1]} | takeout $${m[2]}`,
      `100ドル → 払戻し${m[1]}ドル ｜ 控除${m[2]}ドル`,
      `100달러당 → 환급 ${m[1]}달러 | 공제 ${m[2]}달러`,
      `Por cada 100 $ → premios ${m[1]} $ | deducción ${m[2]} $`
    ]],
    [/^籌碼係假嘅，抽水係真嘅：長期落注總額越高，平均回報越趨近 ([\d.]+)%[。.]$/, (m) => [
      `The chips are virtual; takeout is real. Over many wagers, the average return tends towards ${m[1]}%.`,
      `チップは仮想でも、控除は実在します。長期にわたる投票では、平均回収率は${m[1]}%に近づきます。`,
      `칩은 가상이지만 공제는 실제입니다. 장기간 반복해서 베팅하면 평균 환급률은 ${m[1]}%에 가까워집니다.`,
      `Las fichas son virtuales; la deducción es real. A lo largo de muchas apuestas, el retorno medio tiende al ${m[1]}%.`
    ]],
    [/^(\d+) 號跑第一，獨贏中！$/, (m) => [
      `No. ${m[1]} finished first: your Win selection pays!`,
      `${m[1]}番が1着。単勝的中です！`,
      `${m[1]}번이 1위로 들어왔습니다. 단승식 적중!`,
      `El n.º ${m[1]} terminó primero: ¡acierto a Ganador!`
    ]],
    [/^(\d+) 號跑第 (\d+)。獨贏只計第一，想第二、第三都有着數？下一課學位置。$/, (m) => [
      `No. ${m[1]} finished ${ordinal(m[2])}. Win pays only for first place. To include second and third, try Place in the next lesson.`,
      `${m[1]}番は${m[2]}着。単勝は1着のみが対象です。2・3着も対象にする複勝を、次のレッスンで学びましょう。`,
      `${m[1]}번은 ${m[2]}위입니다. 단승식은 1위만 적중합니다. 2·3위도 포함하는 연승식을 다음 레슨에서 알아보세요.`,
      `El n.º ${m[1]} terminó ${m[2]}.º. Ganador solo paga por el primer puesto. Para incluir el segundo y tercero, prueba Posición en la siguiente lección.`
    ]],
    [/^(\d+) 號跑第 (\d+)，入咗頭三，位置中！$/, (m) => [
      `No. ${m[1]} finished ${ordinal(m[2])}, inside the top three: your Place selection pays!`,
      `${m[1]}番は${m[2]}着で3着以内。複勝的中です！`,
      `${m[1]}번은 ${m[2]}위로 상위 3위 안에 들었습니다. 연승식 적중!`,
      `El n.º ${m[1]} terminó ${m[2]}.º, entre los tres primeros: ¡acierto a Posición!`
    ]],
    [/^(\d+) 號跑第 (\d+)，唔入頭三，所以唔中。$/, (m) => [
      `No. ${m[1]} finished ${ordinal(m[2])}, outside the top three, so this selection did not win.`,
      `${m[1]}番は${m[2]}着。3着以内ではないため不的中です。`,
      `${m[1]}번은 ${m[2]}위입니다. 상위 3위 안에 들지 못해 미적중입니다.`,
      `El n.º ${m[1]} terminó ${m[2]}.º, fuera de los tres primeros, así que no hubo acierto.`
    ]],
    [/^頭兩名係 (\d+) 同 (\d+) 號，連贏唔理次序，中！$/, (m) => [
      `Nos. ${m[1]} and ${m[2]} finished first and second. Quinella accepts either order: a win!`,
      `1・2着は${m[1]}番と${m[2]}番。馬連は順不同なので的中です！`,
      `1·2위는 ${m[1]}번과 ${m[2]}번입니다. 복승식은 순서와 무관하므로 적중!`,
      `Los dos primeros fueron los n.º ${m[1]} y ${m[2]}. La Quiniela acepta cualquier orden: ¡acierto!`
    ]],
    [/^頭兩名係 (\d+) 同 (\d+) 號。(.+)。$/, (m) => [
      `The first two were Nos. ${m[1]} and ${m[2]}. ${finishList(m[3], 0)}.`,
      `1・2着は${m[1]}番と${m[2]}番。${finishList(m[3], 1)}。`,
      `1·2위는 ${m[1]}번과 ${m[2]}번입니다. ${finishList(m[3], 2)}입니다.`,
      `Los dos primeros fueron los n.º ${m[1]} y ${m[2]}; ${finishList(m[3], 3)}.`
    ]],
    [/^(.+)，兩隻都要入頭三先計。$/, (m) => [
      `${finishList(m[1], 0)}. Both selected horses must finish in the top three.`,
      `${finishList(m[1], 1)}。選んだ2頭とも3着以内に入る必要があります。`,
      `${finishList(m[1], 2)}입니다. 선택한 2마리 모두 상위 3위 안에 들어야 합니다.`,
      `${finishList(m[1], 3)}. Ambos caballos deben terminar entre los tres primeros.`
    ]],
    [/^(\d+) 同 (\d+) 號都入咗頭三，位置 Q 中！$/, (m) => [
      `Nos. ${m[1]} and ${m[2]} both finished in the top three: your Quinella Place selection pays!`,
      `${m[1]}番と${m[2]}番がともに3着以内。ワイド的中です！`,
      `${m[1]}번과 ${m[2]}번 모두 상위 3위 안에 들었습니다. 복연승식 적중!`,
      `Los n.º ${m[1]} y ${m[2]} acabaron entre los tres primeros: ¡acierto a Quiniela Posición!`
    ]],
    [/^頭三名係 (\d+)、(\d+)、(\d+) 號。(.+)。$/, (m) => [
      `The first three were Nos. ${m[1]}, ${m[2]} and ${m[3]}. ${finishList(m[4], 0)}.`,
      `上位3頭は${m[1]}番、${m[2]}番、${m[3]}番。${finishList(m[4], 1)}。`,
      `상위 3마리는 ${m[1]}번, ${m[2]}번, ${m[3]}번입니다. ${finishList(m[4], 2)}입니다.`,
      `Los tres primeros fueron los n.º ${m[1]}, ${m[2]} y ${m[3]}; ${finishList(m[4], 3)}.`
    ]],
    [/^(\d+)-(\d+)-(\d+)，次序全中，三重彩中！$/, (m) => [
      `${m[1]}–${m[2]}–${m[3]}, in exactly that order: your Tierce selection pays!`,
      `${m[1]}–${m[2]}–${m[3]}、着順まで一致。3連単的中です！`,
      `${m[1]}–${m[2]}–${m[3]}, 순서까지 정확합니다. 삼쌍승식 적중!`,
      `${m[1]}–${m[2]}–${m[3]}, en ese orden exacto: ¡acierto a Trifecta!`
    ]],
    [/^三隻都啱，但次序錯咗（正確係 (\d+)-(\d+)-(\d+)），三重彩唔中；買單 T 就中。$/, (m) => [
      `You picked the right three horses, but the order was ${m[1]}–${m[2]}–${m[3]}. Tierce needs the exact order; Trio would have won.`,
      `3頭は合っていますが、着順は${m[1]}–${m[2]}–${m[3]}でした。3連単は不的中ですが、3連複なら的中です。`,
      `3마리는 맞았지만 순서는 ${m[1]}–${m[2]}–${m[3]}입니다. 삼쌍승식은 미적중이며, 삼복승식이었다면 적중입니다.`,
      `Elegiste los tres caballos correctos, pero el orden fue ${m[1]}–${m[2]}–${m[3]}. La Trifecta exige el orden exacto; el Trío habría acertado.`
    ]],
    [/^正確次序係 (\d+)-(\d+)-(\d+)，三重彩要三隻同次序都啱。$/, (m) => [
      `The correct order was ${m[1]}–${m[2]}–${m[3]}. Tierce needs all three horses in the exact order.`,
      `正しい着順は${m[1]}–${m[2]}–${m[3]}。3連単は3頭とその着順を当てる必要があります。`,
      `정확한 순서는 ${m[1]}–${m[2]}–${m[3]}입니다. 삼쌍승식은 3마리와 순서를 모두 맞혀야 합니다.`,
      `El orden correcto fue ${m[1]}–${m[2]}–${m[3]}. La Trifecta exige acertar los tres caballos y su orden.`
    ]]
  ];

  const written = {
    '你嘅心水結果': '你所選馬匹的結果',
    '你揀咗': '你選的馬',
    '睇穿個局': '了解彩池與抽水',
    '睇穿個局：': '了解彩池與抽水：',
    '如果用真錢，每投注 100 元，扣除抽水之後長遠平均只會攞返 ＿＿ 元。': '如果使用真錢，每投注 100 元，扣除抽水後，長期平均只能取回＿＿元。',
    '三隻都係頭三名，單 T 唔理次序，中！': '三匹馬都在前三名；單 T 不分先後次序，命中！'
  };
  const writtenFinishList = source => source.replace(/(\d+) 號跑第 (\d+)/g, '$1 號獲得第 $2 名');
  const writtenPatterns = [
    [/^(第 (\d+) 課|自由賽)・(.+)：(中|唔中)$/, m => `${m[1]}・${m[3]}：${m[4] === '中' ? '命中' : '未命中'}`],
    [/^睇穿個局（(.+)）$/, m => `了解彩池與抽水（${m[1]}）`],
    [/^籌碼係假嘅，抽水係真嘅：長期落注總額越高，平均回報越趨近 ([\d.]+)%[。.]$/, m => `籌碼是虛擬的，抽水是真實的：長期反覆投注，平均回報率會趨近 ${m[1]}%。`],
    [/^(\d+) 號跑第一，獨贏中！$/, m => `${m[1]} 號獲得第一名，獨贏命中！`],
    [/^(\d+) 號跑第 (\d+)。獨贏只計第一，想第二、第三都有着數？下一課學位置。$/, m => `${m[1]} 號獲得第 ${m[2]} 名。獨贏只計第一名；下一課將學習位置，第二、第三名也算命中。`],
    [/^(\d+) 號跑第 (\d+)，入咗頭三，位置中！$/, m => `${m[1]} 號獲得第 ${m[2]} 名，進入前三名，位置命中！`],
    [/^(\d+) 號跑第 (\d+)，唔入頭三，所以唔中。$/, m => `${m[1]} 號獲得第 ${m[2]} 名，未進入前三名，因此未命中。`],
    [/^頭兩名係 (\d+) 同 (\d+) 號，連贏唔理次序，中！$/, m => `前兩名是 ${m[1]} 號及 ${m[2]} 號；連贏不分先後次序，命中！`],
    [/^頭兩名係 (\d+) 同 (\d+) 號。(.+)。$/, m => `前兩名是 ${m[1]} 號及 ${m[2]} 號。${writtenFinishList(m[3])}。`],
    [/^(.+)，兩隻都要入頭三先計。$/, m => `${writtenFinishList(m[1])}；所選的兩匹馬都必須進入前三名才算命中。`],
    [/^(\d+) 同 (\d+) 號都入咗頭三，位置 Q 中！$/, m => `${m[1]} 號及 ${m[2]} 號都進入前三名，位置 Q 命中！`],
    [/^頭三名係 (\d+)、(\d+)、(\d+) 號。(.+)。$/, m => `前三名是 ${m[1]}、${m[2]}、${m[3]} 號。${writtenFinishList(m[4])}。`],
    [/^(\d+)-(\d+)-(\d+)，次序全中，三重彩中！$/, m => `${m[1]}-${m[2]}-${m[3]}，名次順序完全正確，三重彩命中！`],
    [/^三隻都啱，但次序錯咗（正確係 (\d+)-(\d+)-(\d+)），三重彩唔中；買單 T 就中。$/, m => `三匹馬都選對了，但名次順序不符（正確順序是 ${m[1]}-${m[2]}-${m[3]}），三重彩未命中；若選擇單 T 就會命中。`],
    [/^正確次序係 (\d+)-(\d+)-(\d+)，三重彩要三隻同次序都啱。$/, m => `正確順序是 ${m[1]}-${m[2]}-${m[3]}；三重彩必須選對三匹馬及其名次順序。`]
  ];

  packs.translateText = (raw, lang) => {
    if (typeof raw === 'string' && (lang === 'zh-TW' || lang === 'zh-CN')) {
      const key = raw.trim();
      let translated = written[key];
      if (!translated) for (const [pattern, render] of writtenPatterns) {
        const match = key.match(pattern);
        if (match) { translated = render(match); break; }
      }
      if (translated) return raw.replace(key, () => fallback(translated, lang));
    }
    if (typeof raw !== 'string' || !Object.prototype.hasOwnProperty.call(languageIndex, lang)) return fallback(raw, lang);
    const key = raw.trim();
    if (!key) return fallback(raw, lang);
    const idx = languageIndex[lang];
    let translated = Object.prototype.hasOwnProperty.call(copy, key) ? copy[key][idx] : null;
    if (translated === null) {
      for (const [pattern, translate] of patterns) {
        const match = key.match(pattern);
        if (match) { translated = translate(match)[idx]; break; }
      }
    }
    if (translated === null) return fallback(raw, lang);
    const start = raw.indexOf(key);
    return raw.slice(0, start) + translated + raw.slice(start + key.length);
  };
})();
