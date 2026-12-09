/* Homepage copy. Loaded after the shared language pack, before the UI translator. */
(() => {
  'use strict';
  const packs = window.MJP_I18N_PACKS;
  if (!packs || typeof packs.translateText !== 'function') return;
  const fallback = packs.translateText;
  const languageIndex = { en: 0, ja: 1, ko: 2, es: 3 };
  // Exact source text → English, Japanese, Korean, Spanish. Brand marks stay unchanged.
  const copy = {
    '沙田馬場 · 小組實拍': ['Sha Tin · On location', '沙田競馬場 · 現地撮影', '샤틴 경마장 · 현장 촬영', 'Sha Tin · Rodaje propio'],
    '現場片段': ['Racecourse footage', '現地映像', '현장 영상', 'Vídeos del hipódromo'],
    '黃昏入場': ['Dusk', '夕暮れ', '해 질 녘', 'Atardecer'],
    '沙圈亮相': ['Paddock', 'パドック', '예시장', 'Pádoc'],
    '最後直路': ['Home straight', '最終直線', '결승 직선', 'Recta final'],
    '訪談示範': ['Sample interviews', 'インタビュー例', '인터뷰 예시', 'Entrevistas de muestra'],
    '人物與名駒關係圖': ['People and horses on one map', '名馬と人の相関図', '인물과 명마 관계도', 'Mapa de personas y caballos'],
    '自製入場卡': ['Make a race-day card', '自分だけの入場カード', '나만의 입장권 만들기', 'Crea tu tarjeta de entrada'],
    '跑馬冷知識日曆': ['A calendar of racing trivia', '競馬の豆知識カレンダー', '경마 상식 달력', 'Calendario de curiosidades'],
    '綵衣概念設計': ['Designs inspired by racing silks', '勝負服をもとにしたデザイン', '경주복에서 영감을 받은 디자인', 'Diseños inspirados en las sedas'],
    '騎師穿上綵衣，策馬繞過沙圈。': ['Jockeys in racing silks ride around the paddock.', '勝負服の騎手がパドックを巡る。', '기수들이 경주복을 입고 예시장을 돈다.', 'Los jinetes recorren el pádoc con sus colores.'],
    '觀眾在沙田馬場看馬匹衝線。': ['Spectators watch the finish at Sha Tin.', '沙田競馬場でゴールを見守る観客。', '샤틴 경마장에서 결승선을 바라보는 관중.', 'El público observa la llegada en Sha Tin.'],
    '馬照跑｜香港跑馬文化': ['Ma Jiu Pao | Hong Kong Racing Culture', '馬照跑｜香港の競馬文化', '마조포 | 홍콩 경마 문화', 'Ma Jiu Pao | Cultura hípica de Hong Kong'],
    '香港跑馬文化・小組專題': ['Hong Kong racing culture · A student project', '香港の競馬文化・グループ制作', '홍콩 경마 문화 · 팀 프로젝트', 'Cultura hípica de Hong Kong · Proyecto de estudiantes'],
    '由看台到賽道，': ['From the stands to the track,', 'スタンドからコースまで、', '관중석에서 경주로까지,', 'De las gradas a la pista,'],
    '走近香港嘅跑馬日常。': ['a closer look at racing life in Hong Kong.', '香港の競馬の日常にふれる。', '홍콩 경마의 일상을 가까이에서.', 'descubre el día a día de las carreras en Hong Kong.'],
    '探索馬場內外': ['Explore the racecourse', '競馬場の内と外へ', '경마장 안팎 둘러보기', 'Explora el hipódromo'],
    '一座城市，': ['One city.', 'この街と、', '하나의 도시,', 'Una ciudad.'],
    '未完的一場馬。': ['An ongoing race.', 'まだ終わらないレース。', '아직 끝나지 않은 경주.', 'Una carrera que continúa.'],
    '沙田馬場，黃昏時分。': ['Sha Tin Racecourse at dusk.', '夕暮れの沙田競馬場。', '해 질 무렵의 샤틴 경마장.', 'Hipódromo de Sha Tin al atardecer.'],
    '小組實拍 · 2026 年 12 月': ['Filmed by our group · December 2026', 'グループによる現地撮影・2026年12月', '팀 현장 촬영 · 2026년 12월', 'Imágenes de nuestro grupo · Diciembre de 2026'],
    '播放現場片段': ['Play field footage', '現地映像を再生', '현장 영상 재생', 'Reproducir imágenes'],
    '暫停現場片段': ['Pause field footage', '現地映像を一時停止', '현장 영상 일시 정지', 'Pausar imágenes'],
    '繼續播放片段': ['Resume footage', '映像を再開', '영상 계속 재생', 'Continuar reproducción'],
    '落場玩一局': ['Try a race', 'レースを体験する', '경주 체험하기', 'Prueba una carrera'],
    '馬場內外': ['Around the racecourse', '競馬場の内と外', '경마장 안팎', 'Dentro y fuera del hipódromo'],
    '睇馬，': ['Watch the races.', '競馬を見る。', '경마를 보고,', 'Mira las carreras.'],
    '亦睇香港。': ['See Hong Kong.', '香港が見える。', '홍콩을 만나다.', 'Descubre Hong Kong.'],
    '一場賽馬，有馬匹、騎師，亦有看台上嘅人。由一局教學賽開始，再慢慢認識馬場內外嘅故事。': [
      'A race brings together horses, jockeys and the people in the stands. Start with a tutorial race, then explore the stories around the racecourse.',
      '競馬をつくるのは、馬や騎手、そしてスタンドの人たち。体験レースから始めて、競馬場の内と外の物語をたどってみませんか。',
      '경주에는 말과 기수, 그리고 관중석의 사람들이 함께합니다. 체험 경주로 시작해 경마장 안팎의 이야기를 천천히 알아보세요.',
      'Una carrera reúne a caballos, jinetes y al público de las gradas. Empieza con una carrera guiada y descubre después las historias de dentro y fuera del hipódromo.'
    ],
    '兩個馬場，': ['Two racecourses.', '2つの競馬場、', '두 경마장,', 'Dos hipódromos.'],
    '一段香港故事。': ['One Hong Kong story.', 'ひとつの香港の物語。', '하나의 홍콩 이야기.', 'Una historia de Hong Kong.'],
    '由歷史影像，讀到今日看台。': ['From archive images to the stands today.', '歴史を写した写真から、今日のスタンドへ。', '역사 속 사진에서 오늘의 관중석까지.', 'De las imágenes de archivo a las gradas de hoy.'],
    '同一個看台，': ['The same stands.', '同じスタンド、', '같은 관중석,', 'Las mismas gradas.'],
    '不同的聲音。': ['Different voices.', 'それぞれの声。', '서로 다른 목소리.', 'Voces distintas.'],
    '走近馬場裡面嘅人。': ['Meet the people around the racecourse.', '競馬場に集う人たちに近づく。', '경마장 사람들의 이야기를 가까이에서.', 'Acércate a las personas del hipódromo.'],
    '互動教學賽': ['An interactive tutorial race', 'インタラクティブな体験レース', '인터랙티브 체험 경주', 'Una carrera guiada e interactiva'],
    '未識睇？': ['New to racing?', '競馬は初めて？', '경마가 처음인가요?', '¿Tu primera carrera?'],
    '先落場。': ['Try a race.', 'まずは体験。', '먼저 체험해 보세요.', 'Pruébala.'],
    '揀一匹馬，跟住一場賽事。': ['Pick a horse. Follow a race.', '馬を選んで、レースを追ってみよう。', '말을 고르고 경주를 따라가 보세요.', 'Elige un caballo y sigue una carrera.'],
    '由起步、衝線，到讀懂賽果。': ['From the starting gate to understanding the result.', 'スタートからゴール、結果の見方まで。', '출발부터 결승선, 경주 결과 이해까지.', 'Desde la salida hasta entender el resultado.'],
    '像素教學賽・只用虛擬籌碼': ['A pixel-art tutorial race · Virtual chips only', 'ドット絵の体験レース・仮想チップのみ使用', '픽셀 아트 체험 경주 · 가상 칩만 사용', 'Carrera guiada en pixel art · Solo fichas virtuales'],
    '教學賽的概念賽道模型，展示橢圓跑道與終點。': ['A conceptual model for the tutorial race, showing an oval track and finish line.', '体験レースのための概念模型。楕円形のコースとゴールを示しています。', '타원형 경주로와 결승선을 보여주는 체험 경주의 개념 모형입니다.', 'Modelo conceptual de la carrera guiada, con una pista ovalada y la meta.'],
    '概念賽道示意': ['Conceptual track illustration', 'コースの概念イメージ', '경주로 개념도', 'Ilustración conceptual de la pista'],
    '繼續行入馬場': ['Explore a little further', 'もう少し、競馬場の奥へ', '경마장 더 둘러보기', 'Sigue explorando'],
    '人物與名駒': ['People & racehorses', '人物と名馬', '인물과 명마', 'Personas y caballos'],
    '馬場星空': ['Racing connections', '競馬のつながり', '경마 관계도', 'Conexiones hípicas'],
    '名駒、騎師與練馬師，連成一幅關係圖。': ['Explore the connections between horses, jockeys and trainers.', '名馬、騎手、調教師をつなぐ関係図。', '명마, 기수, 조교사의 연결 관계를 살펴보세요.', 'Explora las conexiones entre caballos, jinetes y entrenadores.'],
    '第一次入場': ['Your first visit', '初めての競馬場', '첫 경마장 방문', 'Tu primera visita'],
    '入場指南': ['Plan your visit', '来場ガイド', '방문 안내', 'Prepara tu visita'],
    '整一張屬於你嘅入場卡。': ['Make a race-day card of your own.', '自分だけの来場カードをつくる。', '나만의 경마장 방문 카드를 만들어 보세요.', 'Crea tu propia tarjeta para el día de carreras.'],
    '撕開一頁': ['Tear off a page', '一枚めくる', '한 장씩 뜯어보기', 'Arranca una hoja'],
    '每日一貼': ['The daily almanac', '日めくり競馬暦', '하루 한 장', 'El almanaque diario'],
    '每日一張，認識跑馬文化。': ['One page a day, a little more racing culture.', '一日一枚、競馬文化を知る。', '하루 한 장으로 알아보는 경마 문화.', 'Una página al día para conocer la cultura hípica.'],
    '帶走一點馬場': ['Take a little racing home', '競馬場のひとかけらを', '경마장의 추억을 담아', 'Llévate un poco del hipódromo'],
    '馬場小舖': ['The track shop', '競馬場の小さなお店', '경마장 작은 가게', 'La tienda del hipódromo'],
    '由騎師綵衣出發嘅設計概念。': ['Design concepts inspired by racing silks.', '騎手の勝負服から生まれたデザインコンセプト。', '기수의 경주복에서 영감을 받은 디자인 콘셉트.', 'Conceptos de diseño inspirados en los colores de los jinetes.'],
    '教學賽紀錄': ['Your tutorial race results', '体験レースの記録', '체험 경주 기록', 'Resultados de tus carreras guiadas'],
    '完成一局教學賽後，你嘅紀錄會顯示喺呢度。': ['Complete a tutorial race to see your results here.', '体験レースを終えると、ここに記録が表示されます。', '체험 경주를 마치면 여기에 기록이 표시됩니다.', 'Completa una carrera guiada para ver aquí tus resultados.'],
    '黃昏時分的沙田馬場，草地、看台與遠山。': ['Sha Tin Racecourse at dusk, with turf, grandstands and distant hills.', '夕暮れの沙田競馬場。芝コース、スタンド、遠くの山々が見える。', '해 질 무렵 샤틴 경마장의 잔디와 관중석, 멀리 보이는 산.', 'El césped, las gradas y las montañas de Sha Tin al atardecer.'],
    '高樓包圍下的跑馬地夜馬賽道。': ['Happy Valley Racecourse at night, surrounded by tall buildings.', '高層ビルに囲まれたハッピーバレー競馬場のナイターコース。', '고층 건물에 둘러싸인 해피밸리 경마장의 야간 경주로.', 'La pista nocturna de Happy Valley, rodeada de rascacielos.'],
    '沙田馬場看台上的觀眾與大屏幕。': ['Spectators and the large screen at Sha Tin Racecourse.', '沙田競馬場のスタンドにいる観客と大型スクリーン。', '샤틴 경마장 관중석의 관객과 대형 화면.', 'El público y la gran pantalla del hipódromo de Sha Tin.'],
    '由看台到賽道，走近香港嘅跑馬日常。馬場故事、人物與一場只用虛擬籌碼的教學賽。': [
      'Explore racing life in Hong Kong, from the stands to the track. Discover the stories, the people and a tutorial race using virtual chips only.',
      'スタンドからコースまで、香港の競馬の日常にふれる。競馬場の物語や人物、仮想チップだけで楽しむ体験レースを紹介。',
      '관중석에서 경주로까지 홍콩 경마의 일상을 만나보세요. 경마장의 이야기와 사람들, 가상 칩만 사용하는 체험 경주를 소개합니다.',
      'Descubre la vida de las carreras en Hong Kong, de las gradas a la pista: historias, personas y una carrera guiada que solo utiliza fichas virtuales.'
    ]
  };

  packs.translateText = (raw, lang) => {
    if (typeof raw !== 'string' || !Object.prototype.hasOwnProperty.call(languageIndex, lang)) {
      return fallback(raw, lang);
    }
    const key = raw.trim();
    if (!Object.prototype.hasOwnProperty.call(copy, key)) return fallback(raw, lang);
    const start = raw.indexOf(key);
    return raw.slice(0, start) + copy[key][languageIndex[lang]] + raw.slice(start + key.length);
  };

  // The shared i18n engine owns alt and metadata source tracking on every page.
})();
