/* Beginner lesson copy. Load after race-results-i18n.js and before i18n.js. */
(() => {
  'use strict';
  const packs = window.MJP_I18N_PACKS;
  if (!packs || typeof packs.translateText !== 'function') return;
  const fallback = packs.translateText;
  const languageIndex = { en: 0, ja: 1, ko: 2, es: 3 };
  const copy = {
    '今課重點': ['Lesson takeaway', '今回のポイント', '이번 레슨의 핵심', 'Lo que has aprendido'],
    '先記住這個規則': ['Remember this rule', 'まずはこのルール', '이 규칙을 기억하세요', 'Recuerda esta regla'],
    '符合這課的條件': ['Your picks meet the rule', 'このレッスンの条件を満たしました', '이번 레슨의 조건을 충족했어요', 'Tu selección cumple la condición'],
    '再對照一次就明白': ['Compare the results to see why', '結果と見比べてみよう', '결과와 비교하면 이해할 수 있어요', 'Compara el resultado para entenderlo'],
    '看懂今場賽果': ['Reading this result', '今回の結果を読み解く', '이번 경주 결과 읽기', 'Cómo leer este resultado'],
    '左邊是名次，小方格是馬號；黃色標記是你選的馬。': [
      'The left column shows places; the small squares show horse numbers. Yellow marks your picks.',
      '左側は着順、小さな枠内は馬番です。黄色は選んだ馬を示します。',
      '왼쪽은 순위, 작은 네모는 말 번호예요. 노란색은 선택한 말을 표시해요.',
      'La izquierda indica el puesto; los recuadros, el número del caballo. El amarillo señala tus elecciones.'
    ],
    '虛擬籌碼記錄': ['Virtual chip record', '仮想チップの記録', '가상 칩 기록', 'Registro de fichas virtuales'],
    '完成一課不需要猜中；看懂規則就可以繼續。': [
      'You do not need a correct prediction to finish a lesson. Once you understand the rule, you can continue.',
      '予想が外れてもレッスンは完了です。ルールが分かれば次に進めます。',
      '예측을 맞히지 않아도 레슨을 마칠 수 있어요. 규칙을 이해했다면 계속 진행하세요.',
      'No hace falta acertar para completar una lección. Cuando entiendas la regla, puedes continuar.'
    ],
    '接下來會學': ['Up next', '次に学ぶこと', '다음에 배울 내용', 'Lo siguiente'],
    '你已完成五課，可以自由切換玩法再練習。': [
      'You have finished all five lessons. Switch between race types and keep practising.',
      '5つのレッスンをすべて完了しました。遊び方を切り替えて練習できます。',
      '다섯 레슨을 모두 마쳤어요. 방식을 자유롭게 바꾸며 더 연습해 보세요.',
      'Has completado las cinco lecciones. Cambia de modalidad y sigue practicando.'
    ],
    '對照名次': ['Compare finishing places', '着順を確認', '순위 비교하기', 'Compara los puestos'],
    '這場只看第一名；馬號是馬匹的編號，不是預測名次。': [
      'Only first place counts here. A horse number identifies the horse, not its predicted place.',
      'ここでは1着だけが対象です。馬番は馬を識別する番号で、予想着順ではありません。',
      '여기서는 1위만 봐요. 말 번호는 말을 구분하는 번호이지 예상 순위가 아니에요.',
      'Aquí solo cuenta el primer puesto. El número identifica al caballo, no el puesto que has previsto.'
    ],
    '這場有八匹馬，本課以頭三名為準。': [
      'With eight horses in this race, this lesson counts the top three.',
      '今回は8頭立て。このレッスンでは3着以内が対象です。',
      '이번 경주에는 말 8마리가 출전하며, 이 레슨에서는 상위 3위까지 봐요.',
      'Hay ocho caballos en esta carrera. En esta lección cuentan los tres primeros.'
    ],
    '兩匹都要在頭兩名；交換先後仍算同一組。': [
      'Both horses must finish in the top two. Either order counts.',
      '2頭とも2着以内に入る必要があります。着順が逆でも同じ組み合わせです。',
      '두 마리 모두 상위 2위 안에 들어야 해요. 순서가 바뀌어도 같은 조합이에요.',
      'Ambos deben acabar entre los dos primeros. El orden no importa.'
    ],
    '在頭三名裡找你選的兩匹；其中一匹第四就不符合。': [
      'Look for both your picks in the top three. If either finishes fourth, the condition is not met.',
      '上位3頭の中に選んだ2頭がいるか確認しましょう。どちらかが4着なら条件を満たしません。',
      '상위 3위 안에 선택한 두 마리가 있는지 보세요. 한 마리라도 4위면 조건에 맞지 않아요.',
      'Busca tus dos caballos entre los tres primeros. Si uno queda cuarto, no se cumple la condición.'
    ],
    '三匹都在頭三名就符合，先後次序不影響結果。': [
      'All three must finish in the top three; their order does not matter.',
      '3頭とも3着以内なら条件を満たします。着順は問いません。',
      '세 마리 모두 상위 3위 안에 들면 돼요. 도착 순서는 상관없어요.',
      'Los tres deben acabar entre los tres primeros. El orden no importa.'
    ],
    '第一、第二、第三名要逐一對上；馬匹相同但次序不同仍不符合。': [
      'First, second and third must match your picks in order. The same horses in a different order do not count.',
      '1着、2着、3着が予想どおりに並ぶ必要があります。同じ3頭でも着順が違えば条件を満たしません。',
      '1위, 2위, 3위가 선택한 순서와 모두 일치해야 해요. 말이 같아도 순서가 다르면 조건에 맞지 않아요.',
      'Debes acertar el primero, el segundo y el tercero en ese orden. Los mismos caballos en otro orden no cumplen la condición.'
    ]
  };

  packs.translateText = (raw, lang) => {
    if (typeof raw === 'string' && (lang === 'zh-TW' || lang === 'zh-CN')) {
      const written = { '今課重點': '本課重點', '看懂今場賽果': '看懂本場賽果' };
      if (written[raw.trim()]) return raw.replace(raw.trim(), () => fallback(written[raw.trim()], lang));
    }
    if (typeof raw !== 'string' || !Object.prototype.hasOwnProperty.call(languageIndex, lang)) return fallback(raw, lang);
    const key = raw.trim();
    if (!Object.prototype.hasOwnProperty.call(copy, key)) return fallback(raw, lang);
    const translated = copy[key][languageIndex[lang]];
    const start = raw.indexOf(key);
    return raw.slice(0, start) + translated + raw.slice(start + key.length);
  };
})();
