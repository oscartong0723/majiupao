/* Canonical race-engine messages. Canvas and the owned game UI use this same translator. */
(() => {
  'use strict';
  const packs = window.MJP_I18N_PACKS;
  if (!packs || typeof packs.translateText !== 'function') return;
  const original = packs.translateText;
  const languages = ['zh-TW', 'en', 'ja', 'ko', 'es'];
  const copy = {
    '馬照跑｜像素賽馬引擎': ['馬照跑｜像素賽馬', 'Ma Jiu Pao | Pixel racing', '馬照跑｜ドット絵の競馬', '마조포 | 픽셀 경마', 'Ma Jiu Pao | Carreras en píxeles'],
    '遊戲語言': ['遊戲語言', 'Game language', 'ゲームの言語', '게임 언어', 'Idioma del juego'],
    '等距像素賽馬畫面': ['等距像素賽馬畫面', 'Isometric pixel horse race', '等角投影のドット絵競馬画面', '등각 픽셀 경마 화면', 'Carrera de caballos en píxeles isométricos'],
    '切換賽事音效': ['切換賽事音效', 'Toggle race sound effects', 'レース効果音の切替', '경주 효과음 전환', 'Activar o desactivar los efectos de la carrera'],
    '音效 開': ['音效開啟', 'Sound on', '効果音オン', '효과음 켜짐', 'Sonido activado'],
    '靜音': ['靜音', 'Muted', '消音', '음소거', 'Silenciado'],
    '準備入閘': ['準備進入閘廂', 'Preparing to load', 'ゲート入りの準備', '출발대 진입 준비', 'Preparándose para entrar en los cajones'],
    '即時走位': ['即時走位', 'Live running order', '現在の順位', '실시간 순위', 'Orden en carrera'],
    '即時名次；點按馬號追蹤鏡頭': ['即時名次；點選馬號以跟隨該馬', 'Live positions; select a horse number to follow it', '現在の順位。馬番を選ぶとカメラで追跡します', '실시간 순위. 말 번호를 선택하면 카메라가 따라갑니다', 'Posiciones en directo; elige un número para seguir al caballo'],
    '鏡頭：領放群': ['鏡頭：領放馬群', 'Camera: leaders', 'カメラ：先頭集団', '카메라: 선두 그룹', 'Cámara: líderes'],
    '切換沙田日馬': ['切換至沙田日間賽事', 'Switch to Sha Tin', '沙田の昼間レースへ', '샤틴 주간 경주로 전환', 'Cambiar a Sha Tin'],
    '切換跑馬地夜馬': ['切換至跑馬地夜間賽事', 'Switch to Happy Valley', 'ハッピーバレーのナイターへ', '해피밸리 야간 경주로 전환', 'Cambiar a Happy Valley'],
    '開閘試跑': ['開始試跑', 'Start a practice race', '体験レースを開始', '연습 경주 시작', 'Iniciar carrera de prueba'],
    '馬匹陸續入閘…': ['馬匹陸續進入閘廂…', 'The horses are entering the stalls…', '各馬がゲートに入ります…', '말들이 출발대에 들어갑니다…', 'Los caballos entran en los cajones…'],
    '八駒入閘完畢・預備開閘！': ['八匹馬已全部入閘，準備起跑！', 'All eight are loaded. Ready to start!', '8頭すべてがゲート入り。まもなく発走！', '말 8마리가 모두 출발대에 들어갔습니다. 출발 준비!', 'Los ocho caballos están dentro. ¡Listos para salir!'],
    '開閘!': ['起跑！', 'GO!', 'スタート！', '출발!', '¡SALIDA!'],
    '衝線！': ['衝線！', 'FINISH!', 'ゴール！', '결승선!', '¡META!'],
    'PHOTO FINISH · 衝線': ['終點攝影 · 衝線', 'PHOTO FINISH', '写真判定', '결승선 사진 판정', 'FOTO DE LLEGADA'],
    'FINISH · 終點': ['終點', 'FINISH', 'ゴール', '결승선', 'META'],
    'HAPPY VALLEY LIVE': ['跑馬地現場', 'HAPPY VALLEY LIVE', 'ハッピーバレー中継', '해피밸리 생중계', 'HAPPY VALLEY EN DIRECTO'],
    'SHA TIN RACEDAY': ['沙田賽馬日', 'SHA TIN RACEDAY', '沙田レース開催', '샤틴 경마일', 'CARRERAS EN SHA TIN'],
    '開閘出閘！八駒齊齊彈出': ['開閘起跑！八匹馬同時衝出', 'They’re off! All eight break from the stalls', 'スタート！8頭が一斉に飛び出しました', '출발! 말 8마리가 출발대를 박차고 나옵니다', '¡Salida! Los ocho caballos salen de los cajones'],
    '轉入最後直路！全場衝刺': ['進入最後直路！全場衝刺', 'Into the home straight! The final sprint', '最後の直線へ！各馬がラストスパート', '마지막 직선 주로! 전력 질주합니다', '¡Entran en la recta final! Comienza el esprint'],
    '等待開閘': ['等待起跑', 'Waiting for the start', '発走を待っています', '출발 대기 중', 'Esperando la salida'],
    '揀好馬就可以按「開閘」': ['選好馬匹後即可開始', 'Pick your horses, then start the race', '馬を選んでレースを開始してください', '말을 고른 뒤 경주를 시작하세요', 'Elige tus caballos y empieza la carrera'],
    '按「開閘試跑」或點一下畫面即刻起跑': ['按「開始試跑」或點選畫面即可起跑', 'Press “Start a practice race” or tap the track', '「体験レースを開始」かコースを押してください', '“연습 경주 시작” 또는 경주로를 누르세요', 'Pulsa “Iniciar carrera de prueba” o toca la pista'],
    '遊戲接駁示範': ['遊戲連接示範', 'Game integration demo', 'ゲーム連携デモ', '게임 연동 데모', 'Demostración de integración del juego'],
    '遊戲接駁示範：等網站送出「開閘」訊息…': ['遊戲連接示範：等待網站傳送起跑訊息…', 'Integration demo: waiting for the site to start a race…', '連携デモ：サイトからの発走メッセージを待っています…', '연동 데모: 사이트의 경주 시작 메시지를 기다립니다…', 'Demostración: esperando el mensaje de inicio del sitio…'],
    '收到：': ['收到：', 'Received: ', '受信：', '수신: ', 'Recibido: '],
    '送出名次：': ['送出名次：', 'Finishing order sent: ', '着順を送信：', '도착 순위 전송: ', 'Orden de llegada enviado: ']
  };
  const row = (values, lang) => lang === 'zh-CN' ? original(values[0], 'zh-CN') : values[languages.indexOf(lang)];
  const name = (value, lang) => original(value, lang);
  const patterns = [
    [/^像素賽馬(預覽|比賽畫面)(?:，已揀 (.+) 號馬)?$/, (m, l) => {
      const preview = m[1] === '預覽', picks = m[2] || '';
      return [
        `像素賽馬${preview ? '預覽' : '比賽畫面'}${picks ? `；已選馬號：${picks}` : ''}`,
        `Pixel race ${preview ? 'preview' : 'in progress'}${picks ? `; selected horse numbers: ${picks.replaceAll('、', ', ')}` : ''}`,
        `ドット絵競馬${preview ? 'のプレビュー' : 'のレース画面'}${picks ? `。選択した馬番：${picks}` : ''}`,
        `픽셀 경마 ${preview ? '미리보기' : '진행 화면'}${picks ? `; 선택한 말 번호: ${picks.replaceAll('、', ', ')}` : ''}`,
        `${preview ? 'Vista previa de la carrera' : 'Carrera en curso'} en píxeles${picks ? `; números elegidos: ${picks.replaceAll('、', ', ')}` : ''}`
      ];
    }],
    [/^(跑馬地夜馬|沙田日馬) · (\d+)m$/, (m, l) => {
      const track = name(m[1], l);
      return [`${m[1] === '沙田日馬' ? '沙田日間賽事' : '跑馬地夜間賽事'} · ${m[2]} 米`, `${track} · ${m[2]} m`, `${track} · ${m[2]}m`, `${track} · ${m[2]}m`, `${track} · ${m[2]} m`];
    }],
    [/^剩 (\d+)m$/, m => [`剩餘 ${m[1]} 米`, `${m[1]} m to go`, `残り${m[1]}m`, `${m[1]}m 남음`, `Quedan ${m[1]} m`]],
    [/^(\d+)號$/, m => [`${m[1]}號`, `#${m[1]}`, `${m[1]}番`, `${m[1]}번`, `N.º ${m[1]}`]],
    [/^追蹤 (\d+)號(（已揀）)? · 返回領放$/, m => [`跟隨 ${m[1]} 號${m[2] ? '（已選）' : ''} · 返回領放馬群`, `Following #${m[1]}${m[2] ? ' (picked)' : ''} · Back to leaders`, `${m[1]}番を追跡${m[2] ? '（選択馬）' : ''} · 先頭へ戻る`, `${m[1]}번 추적${m[2] ? ' (선택)' : ''} · 선두로 돌아가기`, `Siguiendo al n.º ${m[1]}${m[2] ? ' (elegido)' : ''} · Volver a los líderes`]],
    [/^(?:第(\d+)位，)?(\d+)號 (.+?)(，你嘅選擇)?，點按追蹤$/, (m, l) => {
      const horse = name(m[3], l), rank = m[1];
      return [`${rank ? `第 ${rank} 名，` : ''}${m[2]} 號 ${horse}${m[4] ? '，你的選擇' : ''}；點選以跟隨`, `${rank ? `Position ${rank}, ` : ''}No. ${m[2]} ${horse}${m[4] ? ', your pick' : ''}; select to follow`, `${rank ? `${rank}着、` : ''}${m[2]}番 ${horse}${m[4] ? '、選択した馬' : ''}。押して追跡`, `${rank ? `${rank}위, ` : ''}${m[2]}번 ${horse}${m[4] ? ', 선택한 말' : ''}; 누르면 추적`, `${rank ? `Puesto ${rank}, ` : ''}n.º ${m[2]} ${horse}${m[4] ? ', tu elección' : ''}; pulsa para seguirlo`];
    }],
    [/^點一下切換鏡頭追蹤 (\d+)號 (.+)$/, (m, l) => [`點選以跟隨 ${m[1]} 號 ${name(m[2], l)}`, `Follow No. ${m[1]} ${name(m[2], l)}`, `${m[1]}番 ${name(m[2], l)}をカメラで追跡`, `${m[1]}번 ${name(m[2], l)} 카메라 추적`, `Seguir al n.º ${m[1]} ${name(m[2], l)}`]],
    [/^已揀 (.+) 號・按「開閘」即刻起跑$/, m => [`已選馬號 ${m[1]}；按起跑按鈕即可開始`, `Picked ${m[1].replaceAll('、', ', ')}; press start to race`, `${m[1]}番を選択。スタートを押してください`, `${m[1].replaceAll('、', ', ')}번 선택. 시작 버튼을 누르세요`, `Elegidos ${m[1].replaceAll('、', ', ')}; pulsa iniciar`]],
    [/^(\d+)號 (.+) 體力見底$/, (m, l) => [`${m[1]} 號 ${name(m[2], l)} 體力即將耗盡`, `No. ${m[1]} ${name(m[2], l)} is tiring`, `${m[1]}番 ${name(m[2], l)}のスタミナが低下`, `${m[1]}번 ${name(m[2], l)}의 체력이 떨어집니다`, `El n.º ${m[1]} ${name(m[2], l)} pierde fuerzas`]],
    [/^轉入彎位，(\d+)號 (.+) 領放$/, (m, l) => [`進入彎道，${m[1]} 號 ${name(m[2], l)} 領先`, `Into the turn; No. ${m[1]} ${name(m[2], l)} leads`, `コーナーへ。${m[1]}番 ${name(m[2], l)}が先頭`, `커브 진입, ${m[1]}번 ${name(m[2], l)}가 선두입니다`, `Entran en la curva; lidera el n.º ${m[1]} ${name(m[2], l)}`]],
    [/^中段步速加快，(\d+)號帶頭$/, m => [`中段步速加快，${m[1]} 號領先`, `The pace quickens; No. ${m[1]} leads`, `中盤でペースアップ。${m[1]}番が先頭`, `중반 속도가 빨라집니다. ${m[1]}번이 선두`, `Se acelera el ritmo; lidera el n.º ${m[1]}`]],
    [/^衝線！(\d+)號 (.+) 率先過終點$/, (m, l) => [`衝線！${m[1]} 號 ${name(m[2], l)} 首先抵達終點`, `Finish! No. ${m[1]} ${name(m[2], l)} crosses first`, `ゴール！${m[1]}番 ${name(m[2], l)}が先着`, `결승선! ${m[1]}번 ${name(m[2], l)}가 가장 먼저 통과`, `¡Meta! El n.º ${m[1]} ${name(m[2], l)} llega primero`]]
  ];
  packs.translateText = (raw, lang) => {
    if (typeof raw !== 'string' || lang === 'zh-HK' || (!languages.includes(lang) && lang !== 'zh-CN')) return original(raw, lang);
    const key = raw.trim();
    let values = copy[key];
    if (!values) {
      for (const [pattern, render] of patterns) {
        const match = key.match(pattern);
        if (match) { values = render(match, lang); break; }
      }
    }
    return values ? raw.replace(key, () => row(values, lang)) : original(raw, lang);
  };
})();
